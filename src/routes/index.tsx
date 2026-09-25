import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicOnlyRoute } from './PublicOnlyRoute';
import AppShell from '../components/layout/AppShell';

// Dynamic Code-Splitting via React.lazy
const LandingPage = lazy(() => import('../features/landing/LandingPage'));
const PrivacyPolicyPage = lazy(() => import('../features/legal/PrivacyPolicyPage'));
const TermsOfServicePage = lazy(() => import('../features/legal/TermsOfServicePage'));
const UserManualPage = lazy(() => import('../features/help/UserManualPage'));
const LoginPage = lazy(() => import('../features/auth/LoginPage'));
const RegisterPage = lazy(() => import('../features/auth/RegisterPage'));
const ResetPasswordPage = lazy(() => import('../features/auth/ResetPasswordPage'));
const UpdatePasswordPage = lazy(() => import('../features/auth/UpdatePasswordPage'));
const AuthCallbackPage = lazy(() => import('../features/auth/AuthCallbackPage'));

// App Modules
const DashboardPage = lazy(() => import('../features/dashboard/DashboardPage'));
const TasksPage = lazy(() => import('../features/tasks/TasksPage'));
const CalendarPage = lazy(() => import('../features/calendar/CalendarPage'));
const ListsPage = lazy(() => import('../features/lists/ListsPage'));
const GoalsPage = lazy(() => import('../features/goals/GoalsPage'));
const LearningPage = lazy(() => import('../features/learning/LearningPage'));
const FamilyPage = lazy(() => import('../features/family/FamilyPage'));
const SettingsPage = lazy(() => import('../features/settings/SettingsPage'));
const HelpPage = lazy(() => import('../features/help/HelpPage'));
const AdminPage = lazy(() => import('../features/admin/AdminPage'));
const StudentsPage = lazy(() => import('../features/students/StudentsPage'));

const RouteLoadingFallback: React.FC = () => (
  <div className="min-h-[50vh] flex items-center justify-center">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">A carregar...</span>
    </div>
  </div>
);

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <Routes>
        {/* Landing Page Institucional */}
        <Route path="/" element={<LandingPage />} />

        {/* Páginas Legais, Políticas & Manual */}
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsOfServicePage />} />
        <Route path="/manual" element={<UserManualPage />} />

        {/* Autenticação (Pública Apenas) */}
        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <LoginPage />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicOnlyRoute>
              <RegisterPage />
            </PublicOnlyRoute>
          }
        />

        {/* Recuperação de Password & Callbacks OAuth */}
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/update-password" element={<UpdatePasswordPage />} />
        <Route path="/auth/callback" element={<AuthCallbackPage />} />

        {/* Aplicação Privada / App Shell */}
        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="lists" element={<ListsPage />} />
          <Route path="goals" element={<GoalsPage />} />
          <Route path="learning" element={<LearningPage />} />
          <Route path="family" element={<FamilyPage />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="help" element={<HelpPage />} />
          <Route path="manual" element={<UserManualPage />} />
          <Route path="admin" element={<AdminPage />} />
        </Route>

        {/* Fallback 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};
