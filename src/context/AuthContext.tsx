import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import type { PlatformRole, UserProfileRecord } from '../types/auth';
import { getSupabaseClient, isSupabaseReady } from '../services/supabase/client';
import { fetchUserProfile, signOutSession } from '../services/authService';

/** Shared authentication and server-sourced RBAC context contract. */
interface AuthContextValue {
  user: User | null;
  session: Session | null;
  profile: UserProfileRecord | null;
  role: PlatformRole | null;
  isConfigured: boolean;
  isAuthenticated: boolean;
  isEmailVerified: boolean;
  isLoading: boolean;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/** Provides a single shared Supabase session listener with deduplicated profile queries. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const configured = isSupabaseReady();
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfileRecord | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(configured);
  const lastLoadedUserIdRef = useRef<string | null>(null);

  const loadProfileForUser = useCallback(async (activeUser: User | null, force = false) => {
    if (!activeUser) {
      lastLoadedUserIdRef.current = null;
      setProfile(null);
      return;
    }
    if (!force && lastLoadedUserIdRef.current === activeUser.id) {
      return;
    }
    lastLoadedUserIdRef.current = activeUser.id;
    const loaded = await fetchUserProfile(
      activeUser.id,
      activeUser.email ?? '',
      Boolean(activeUser.email_confirmed_at),
    );
    if (lastLoadedUserIdRef.current === activeUser.id) {
      setProfile(loaded);
    }
  }, []);

  useEffect(() => {
    const client = getSupabaseClient();
    if (!client) {
      setIsLoading(false);
      return;
    }

    let active = true;

    client.auth.getSession().then(async ({ data }) => {
      if (!active) {
        return;
      }
      setSession(data.session ?? null);
      await loadProfileForUser(data.session?.user ?? null, true);
      if (active) {
        setIsLoading(false);
      }
    });

    const { data: subscriptionData } = client.auth.onAuthStateChange(
      (_event, nextSession) => {
        if (!active) {
          return;
        }
        setSession(nextSession ?? null);
        if (!nextSession?.user) {
          lastLoadedUserIdRef.current = null;
          setProfile(null);
          return;
        }
        void loadProfileForUser(nextSession.user, false);
      },
    );

    return () => {
      active = false;
      subscriptionData.subscription.unsubscribe();
    };
  }, [loadProfileForUser]);

  const refreshProfile = useCallback(async () => {
    await loadProfileForUser(session?.user ?? null, true);
  }, [loadProfileForUser, session]);

  const signOut = useCallback(async () => {
    await signOutSession();
    lastLoadedUserIdRef.current = null;
    setSession(null);
    setProfile(null);
  }, []);

  const value = useMemo<AuthContextValue>(() => {
    const user = session?.user ?? null;
    const isAuthenticated = Boolean(user);
    // Trust only the server-fetched role assignment; fall back strictly to registered_citizen.
    const role: PlatformRole | null = user
      ? profile?.role ?? 'registered_citizen'
      : null;

    return {
      user,
      session,
      profile,
      role,
      isConfigured: configured,
      isAuthenticated,
      isEmailVerified: Boolean(user?.email_confirmed_at || profile?.emailVerified),
      isLoading,
      refreshProfile,
      signOut,
    };
  }, [configured, isLoading, profile, refreshProfile, session, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** Reads the shared authentication session and server-backed role state. */
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
