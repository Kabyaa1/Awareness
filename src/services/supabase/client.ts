import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { appEnv } from '../../config/env';

/** Shared client configuration enforcing secure browser session persistence and PKCE auth flow. */
const AUTH_CLIENT_OPTIONS = {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    flowType: 'pkce' as const,
  },
};

/** Lazily holds the initialized Supabase client when public credentials are valid. */
let cachedClient: SupabaseClient | null | undefined;

/** Returns the shared Supabase client or null when credentials have not been configured yet. */
export function getSupabaseClient(): SupabaseClient | null {
  if (cachedClient !== undefined) {
    return cachedClient;
  }
  if (!appEnv.isSupabaseConfigured || !appEnv.config.supabaseUrl || !appEnv.config.supabasePublishableKey) {
    cachedClient = null;
    return cachedClient;
  }
  cachedClient = createClient(
    appEnv.config.supabaseUrl,
    appEnv.config.supabasePublishableKey,
    AUTH_CLIENT_OPTIONS,
  );
  return cachedClient;
}

/** Exposes a strict availability flag so service modules can guard backend requests safely. */
export function isSupabaseReady(): boolean {
  return getSupabaseClient() !== null;
}
