import React, { useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sun, Moon, Sparkles, Type, ArrowLeft } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { SidebarNav } from './SidebarNav';
import { BottomNav } from './BottomNav';
import { ConnectivityBanner } from './ConnectivityBanner';
import { PWAInstallBanner } from './PWAInstallBanner';
import { useTheme } from '../../context/ThemeContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { useTranslation, LanguageSelector } from '../../i18n';
import { ToastProvider } from '../ui/Toast';
import { useSupabaseRealtime } from '../../hooks/useSupabaseRealtime';
import { syncEngine } from '../../services/syncEngine';
import { aiToolExecutor } from '../../services/aiToolExecutor';
import { AIChatDrawer } from '../../features/ai/AIChatDrawer';
import { EASE_OUT_QUINT } from '../motion/motionTokens';

export const AppShell: React.FC = () => {
  const { theme, toggleTheme, isSimpleMode, toggleSimpleMode } = useTheme();
  const { increaseFontScale, resetFontScale } = useAccessibility();
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const location = useLocation();
  const navigate = useNavigate();

  const isSubRoute = location.pathname !== '/app' && location.pathname !== '/app/';

  // Enable selective Supabase Realtime updates
  useSupabaseRealtime();

  useEffect(() => {
    syncEngine.setQueryClient(queryClient);
    aiToolExecutor.setQueryClient(queryClient);

    // Initial sync trigger on shell mount if online
    if (navigator.onLine) {
      syncEngine.syncPendingMutations();
    }
  }, [queryClient]);

  const getBreadcrumbTitle = () => {
    const path = location.pathname.replace('/app/', '').replace('/app', '');
    if (!path) return t('nav.dashboard');
    if (path.includes('calendar')) return t('nav.calendar');
    if (path.includes('learning')) return t('nav.learning');
    if (path.includes('students')) return t('nav.students');
    if (path.includes('family')) return t('nav.family');
    if (path.includes('goals')) return t('nav.goals');
    if (path.includes('lists')) return t('nav.lists');
    if (path.includes('tasks')) return t('nav.tasks');
    if (path.includes('settings')) return t('nav.settings');
    if (path.includes('help')) return t('nav.help');
    if (path.includes('manual')) return t('nav.manual');
    if (path.includes('admin')) return t('nav.admin');
    return path;
  };

  return (
    <ToastProvider>
      <ConnectivityBanner />
      <PWAInstallBanner />
      <div className="min-h-screen flex bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 selection:bg-indigo-500 selection:text-white transition-colors duration-200">
        {/* Desktop Sidebar Navigation */}
        <SidebarNav />

        {/* Main Content & Top Control Bar */}
        <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">
          {/* Top Control Bar (Quick Accessibility & Controls) */}
          <header className="sticky top-0 z-30 w-full backdrop-blur-xl bg-white/80 dark:bg-zinc-950/80 border-b border-zinc-200/80 dark:border-white/[0.08] px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            {/* Mobile Brand Title / Voltar */}
            <div className="flex items-center gap-2.5">
              {isSubRoute && (
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100/90 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200/70 dark:hover:bg-white/[0.1] font-semibold text-xs press-tactile border border-zinc-200/80 dark:border-white/[0.08] cursor-pointer"
                  title={t('common.back')}
                  aria-label={t('common.back')}
                >
                  <ArrowLeft size={15} />
                  <span>{t('common.back')}</span>
                </button>
              )}

              <div className="lg:hidden flex items-center gap-2">
                <Link to="/" className="flex items-center gap-2" title={t('nav.home')}>
                  <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-base flex items-center justify-center shadow-xs">
                    N
                  </div>
                  <span className="font-display font-extrabold text-lg tracking-tight text-zinc-900 dark:text-white">
                    NEXO
                  </span>
                </Link>
              </div>
            </div>

            {/* Desktop Breadcrumb */}
            <div className="hidden lg:flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <Link to="/app" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                {t('nav.hub')}
              </Link>
              <span className="text-zinc-300 dark:text-zinc-700">/</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold capitalize">
                {getBreadcrumbTitle()}
              </span>
            </div>

            {/* Accessibility, Theme & Language Controls */}
            <div className="flex items-center gap-2">
              <LanguageSelector variant="compact" />

              <div className="flex items-center gap-0.5 bg-zinc-100/90 dark:bg-white/[0.05] p-1 rounded-xl border border-zinc-200/80 dark:border-white/[0.08]">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="p-2 rounded-lg text-zinc-700 dark:text-zinc-200 hover:bg-white dark:hover:bg-white/[0.08] press-tactile cursor-pointer"
                  title={theme === 'dark' ? t('common.lightMode') : t('common.darkMode')}
                  aria-label={t('common.darkMode')}
                >
                  {theme === 'dark' ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-zinc-700" />}
                </button>

                <button
                  type="button"
                  onClick={toggleSimpleMode}
                  className={`p-2 rounded-lg press-tactile flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
                    isSimpleMode
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-zinc-700 dark:text-zinc-200 hover:bg-white dark:hover:bg-white/[0.08]'
                  }`}
                  title={t('common.simpleMode')}
                  aria-label={t('common.simpleMode')}
                >
                  <Sparkles size={15} />
                  <span className="hidden sm:inline">{t('common.simpleMode')}</span>
                </button>

                <button
                  type="button"
                  onClick={increaseFontScale}
                  onDoubleClick={resetFontScale}
                  className="p-2 rounded-lg text-zinc-700 dark:text-zinc-200 hover:bg-white dark:hover:bg-white/[0.08] press-tactile cursor-pointer"
                  title={t('common.increaseFont')}
                  aria-label={t('common.increaseFont')}
                >
                  <Type size={16} />
                </button>
              </div>
            </div>
          </header>

          {/* Dynamic Page Content with subtle non-blocking route entrance */}
          <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
            >
              <Outlet />
            </motion.div>
          </main>
        </div>

        {/* Mobile Fixed Bottom Navigation */}
        <BottomNav />

        {/* AI Chat Drawer & Floating Assistant */}
        <AIChatDrawer />
      </div>
    </ToastProvider>
  );
};

export default AppShell;
