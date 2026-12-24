import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MODULE_ROUTES } from './config/modules';
import { I18nProvider, useI18n } from './i18n/I18nContext';
import { MainLayout } from './layouts/MainLayout';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { SeoManager, SeoProvider } from './components/seo/SeoManager';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { LoadingState } from './components/ui/LoadingState';
import { NotificationProvider } from './components/ui/Notification';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const CategoriesPage = lazy(() => import('./pages/CategoriesPage'));
const CategoryDetailPage = lazy(() => import('./pages/CategoryDetailPage'));
const ArticlesPage = lazy(() => import('./pages/ArticlesPage'));
const ArticleDetailPage = lazy(() => import('./pages/ArticleDetailPage'));
const PostersPage = lazy(() => import('./pages/PostersPage'));
const PosterDetailPage = lazy(() => import('./pages/PosterDetailPage'));
const CampaignsPage = lazy(() => import('./pages/CampaignsPage'));
const CampaignDetailPage = lazy(() => import('./pages/CampaignDetailPage'));
const DonationDemoPage = lazy(() => import('./pages/DonationDemoPage'));
const ImpactDashboardPage = lazy(() => import('./pages/ImpactDashboardPage'));
const CampaignManagePage = lazy(() => import('./pages/CampaignManagePage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('./pages/ResetPasswordPage'));
const VerifyEmailPage = lazy(() => import('./pages/VerifyEmailPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const OrganizationPage = lazy(() => import('./pages/OrganizationPage'));
const AdminOverviewPage = lazy(() => import('./pages/admin/AdminOverviewPage'));
const AdminCmsPage = lazy(() => import('./pages/admin/AdminCmsPage'));
const AdminOrganizationsPage = lazy(() => import('./pages/admin/AdminOrganizationsPage'));
const AdminAuditLogsPage = lazy(() => import('./pages/admin/AdminAuditLogsPage'));
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage'));
const AdminReportsPage = lazy(() => import('./pages/AdminReportsPage'));
const AdminUsersPage = lazy(() => import('./pages/AdminUsersPage'));
const CommunityPage = lazy(() => import('./pages/CommunityPage'));
const DiscussionDetailPage = lazy(() => import('./pages/DiscussionDetailPage'));
const ModerationPage = lazy(() => import('./pages/ModerationPage'));
const ReportPage = lazy(() => import('./pages/ReportPage'));
const ReportConfirmationPage = lazy(() => import('./pages/ReportConfirmationPage'));
const InfoPage = lazy(() => import('./pages/InfoPage'));
const DesignSystemPage = lazy(() => import('./pages/DesignSystemPage'));
const EnvironmentPage = lazy(() => import('./pages/EnvironmentPage'));
const ModulePlaceholderPage = lazy(() => import('./pages/ModulePlaceholderPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

/** Defines code-split public routes while preserving every Phase 1 foundation route. */
function AppRoutes() {
  const { t } = useI18n();
  const placeholderModules = MODULE_ROUTES.filter(
    (mod) =>
      mod.id !== 'articles' &&
      mod.id !== 'posters' &&
      mod.id !== 'campaigns' &&
      mod.id !== 'discussions' &&
      mod.id !== 'report',
  );

  return (
    <MainLayout>
      <Suspense
        fallback={
          <div className="portal-container py-12">
            <LoadingState label={t.common.loading} />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:slug" element={<CategoryDetailPage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/articles/:slug" element={<ArticleDetailPage />} />
          <Route path="/posters" element={<PostersPage />} />
          <Route path="/posters/:slug" element={<PosterDetailPage />} />
          <Route path="/campaigns" element={<CampaignsPage />} />
          <Route path="/campaigns/:slug" element={<CampaignDetailPage />} />
          <Route path="/donate" element={<DonationDemoPage />} />
          <Route path="/impact" element={<ImpactDashboardPage />} />
          <Route
            path="/manage/campaigns"
            element={
              <ProtectedRoute
                allowedRoles={[
                  'super_admin',
                  'administrator',
                  'content_creator',
                  'verified_organization',
                ]}
              >
                <CampaignManagePage />
              </ProtectedRoute>
            }
          />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/community/:id" element={<DiscussionDetailPage />} />
          <Route path="/discussions" element={<CommunityPage />} />
          <Route path="/discussions/:id" element={<DiscussionDetailPage />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="/report/confirmation" element={<ReportConfirmationPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/organization"
            element={
              <ProtectedRoute
                allowedRoles={['registered_citizen', 'verified_organization']}
              >
                <OrganizationPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/creator"
            element={
              <ProtectedRoute
                allowedRoles={['content_creator', 'administrator', 'super_admin']}
              >
                <AdminCmsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/moderation"
            element={
              <ProtectedRoute
                allowedRoles={['moderator', 'administrator', 'super_admin']}
              >
                <ModerationPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['administrator', 'super_admin']}>
                <AdminOverviewPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/cms"
            element={
              <ProtectedRoute
                allowedRoles={['content_creator', 'administrator', 'super_admin']}
              >
                <AdminCmsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/organizations"
            element={
              <ProtectedRoute allowedRoles={['administrator', 'super_admin']}>
                <AdminOrganizationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/verifications"
            element={
              <ProtectedRoute allowedRoles={['administrator', 'super_admin']}>
                <AdminOrganizationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/moderation"
            element={
              <ProtectedRoute
                allowedRoles={['moderator', 'administrator', 'super_admin']}
              >
                <ModerationPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reports"
            element={
              <ProtectedRoute allowedRoles={['administrator', 'super_admin']}>
                <AdminReportsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={['administrator', 'super_admin']}>
                <AdminUsersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/audit-logs"
            element={
              <ProtectedRoute allowedRoles={['administrator', 'super_admin']}>
                <AdminAuditLogsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <ProtectedRoute allowedRoles={['super_admin']}>
                <AdminSettingsPage />
              </ProtectedRoute>
            }
          />
          <Route path="/contact" element={<InfoPage kind="contact" />} />
          <Route path="/privacy" element={<InfoPage kind="privacy" />} />
          <Route path="/terms" element={<InfoPage kind="terms" />} />
          <Route path="/accessibility" element={<InfoPage kind="accessibility" />} />
          <Route path="/design-system" element={<DesignSystemPage />} />
          <Route path="/status" element={<EnvironmentPage />} />
          {placeholderModules.map((mod) => (
            <Route
              key={mod.id}
              path={mod.path}
              element={<ModulePlaceholderPage moduleId={mod.id} />}
            />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
}

/** Root application component composing error, language, auth, notification, and routing providers. */
export default function App() {
  return (
    <ErrorBoundary>
      <I18nProvider>
        <AuthProvider>
          <NotificationProvider>
            <BrowserRouter>
              <SeoProvider>
                <SeoManager />
                <AppRoutes />
              </SeoProvider>
            </BrowserRouter>
          </NotificationProvider>
        </AuthProvider>
      </I18nProvider>
    </ErrorBoundary>
  );
}
