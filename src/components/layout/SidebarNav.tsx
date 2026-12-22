import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  LayoutDashboard,
  Calendar,
  GraduationCap,
  Users,
  Target,
  ListChecks,
  Settings,
  HelpCircle,
  ShieldCheck,
  LogOut,
  Sparkles,
  BookOpen,
  Sun,
  Moon,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useTranslation } from '../../i18n';
import { Avatar } from '../ui/Avatar';
import { NexoLogo } from '../ui/NexoLogo';
import { SPRING_TAB } from '../motion/motionTokens';

export const SidebarNav: React.FC = () => {
  const { profile, user, isGuest, isAdmin, signOut } = useAuth();
  const { theme, toggleTheme, isSimpleMode, toggleSimpleMode } = useTheme();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const userName = profile?.full_name || user?.user_metadata?.full_name || (user?.email ? user.email.split('@')[0] : t('common.guest'));

  const mainNavItems = [
    { to: '/app', label: t('nav.home'), icon: <LayoutDashboard size={18} />, end: true },
    { to: '/app/calendar', label: t('nav.calendar'), icon: <Calendar size={18} /> },
    { to: '/app/learning', label: t('nav.learning'), icon: <GraduationCap size={18} /> },
    { to: '/app/students', label: t('nav.students'), icon: <BookOpen size={18} /> },
    { to: '/app/family', label: t('nav.family'), icon: <Users size={18} /> },
    { to: '/app/goals', label: t('nav.goals'), icon: <Target size={18} /> },
    { to: '/app/lists', label: t('nav.lists'), icon: <ListChecks size={18} /> },
  ];

  const secondaryNavItems = [
    { to: '/app/manual', label: t('nav.manual'), icon: <BookOpen size={18} /> },
    { to: '/app/help', label: t('nav.help'), icon: <HelpCircle size={18} /> },
    { to: '/app/settings', label: t('nav.settings'), icon: <Settings size={18} /> },
    ...(isAdmin ? [{ to: '/app/admin', label: t('nav.admin'), icon: <ShieldCheck size={18} /> }] : []),
  ];

  const [pulsingTabs, setPulsingTabs] = React.useState<Record<string, boolean>>({});

  React.useEffect(() => {
    const handlePulse = (e: any) => {
      const tabPath = e.detail?.tabPath;
      if (tabPath) {
        setPulsingTabs((prev) => ({ ...prev, [tabPath]: true }));
        setTimeout(() => {
          setPulsingTabs((prev) => ({ ...prev, [tabPath]: false }));
        }, 7000);
      }
    };
    window.addEventListener('nexo_pulse_tab', handlePulse);
    return () => window.removeEventListener('nexo_pulse_tab', handlePulse);
  }, []);

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-zinc-200/80 dark:border-white/[0.08] bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl h-screen sticky top-0 shrink-0 select-none">
      {/* Brand Header */}
      <div className="px-5 h-16 border-b border-zinc-200/70 dark:border-white/[0.07] flex items-center justify-between">
        <Link to="/" className="group flex items-center press-tactile" title={t('nav.home')}>
          <NexoLogo variant="full" size="md" />
        </Link>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-6 custom-scrollbar">
        {/* Main Menu */}
        <div className="space-y-1">
          <span className="px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500 block mb-2">
            {t('nav.organization')}
          </span>
          {mainNavItems.map((item) => {
            const isPulsing = pulsingTabs[item.to];
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-colors duration-150 ${
                    isPulsing
                      ? 'text-emerald-600 dark:text-emerald-300 font-semibold'
                      : isActive
                      ? 'text-indigo-700 dark:text-white font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100/80 dark:hover:bg-white/[0.05] hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && !isPulsing && (
                      <motion.div
                        layoutId="sidebar-active-pill"
                        transition={SPRING_TAB}
                        className="absolute inset-0 rounded-xl bg-indigo-50/90 dark:bg-white/[0.08] border border-indigo-200/70 dark:border-white/[0.1]"
                      />
                    )}
                    {isPulsing && (
                      <div className="absolute inset-0 rounded-xl bg-emerald-500/15 border border-emerald-500/40 animate-pulse" />
                    )}
                    <span className="relative z-10 shrink-0">{item.icon}</span>
                    <span className="relative z-10 flex-1 truncate">{item.label}</span>
                    {isPulsing && (
                      <span className="relative z-10 px-1.5 py-0.5 rounded-md text-[9px] font-bold uppercase bg-emerald-500 text-white">
                        Novo
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Secondary Menu */}
        <div className="space-y-1">
          <span className="px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500 block mb-2">
            {t('nav.settings')}
          </span>
          {secondaryNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-colors duration-150 ${
                  isActive
                    ? 'text-indigo-700 dark:text-white font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100/80 dark:hover:bg-white/[0.05] hover:text-zinc-900 dark:hover:text-zinc-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active-pill"
                      transition={SPRING_TAB}
                      className="absolute inset-0 rounded-xl bg-indigo-50/90 dark:bg-white/[0.08] border border-indigo-200/70 dark:border-white/[0.1]"
                    />
                  )}
                  <span className="relative z-10 shrink-0">{item.icon}</span>
                  <span className="relative z-10 truncate">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}

          <div className="pt-2 space-y-1">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm press-tactile text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100/80 dark:hover:bg-white/[0.05] hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
              title={theme === 'dark' ? t('common.lightMode') : t('common.darkMode')}
              aria-label={t('common.darkMode')}
            >
              {theme === 'dark' ? (
                <Sun size={18} className="text-amber-400 shrink-0" />
              ) : (
                <Moon size={18} className="text-zinc-600 shrink-0" />
              )}
              <span>{theme === 'dark' ? t('common.lightMode') : t('common.darkMode')}</span>
            </button>

            <button
              type="button"
              onClick={toggleSimpleMode}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm press-tactile cursor-pointer ${
                isSimpleMode
                  ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 font-semibold border border-amber-500/30'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100/80 dark:hover:bg-white/[0.05]'
              }`}
            >
              <Sparkles size={18} className="text-amber-500 shrink-0" />
              <span>{isSimpleMode ? `${t('common.simpleMode')} (On)` : t('common.simpleMode')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* User Profile Card at Bottom of Sidebar */}
      <div className="p-3.5 border-t border-zinc-200/70 dark:border-white/[0.07] bg-zinc-50/70 dark:bg-zinc-900/40">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <Avatar name={userName} src={profile?.avatar_url} size="md" />
            <div className="truncate">
              <span className="block font-semibold text-sm text-zinc-900 dark:text-white truncate">
                {userName}
              </span>
              <span className="block text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                {isGuest ? t('common.guest') : user?.email}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={async () => {
              await signOut();
              navigate('/');
            }}
            className="p-2 rounded-xl text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 press-tactile cursor-pointer"
            title={t('common.logout')}
            aria-label={t('common.logout')}
          >
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
};
