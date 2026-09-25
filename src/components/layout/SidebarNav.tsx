import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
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

export const SidebarNav: React.FC = () => {
  const { profile, user, isGuest, isAdmin, signOut } = useAuth();
  const { theme, toggleTheme, isSimpleMode, toggleSimpleMode } = useTheme();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const userName = profile?.full_name || user?.user_metadata?.full_name || (user?.email ? user.email.split('@')[0] : t('common.guest'));

  const mainNavItems = [
    { to: '/app', label: t('nav.home'), icon: <LayoutDashboard size={20} />, end: true },
    { to: '/app/calendar', label: t('nav.calendar'), icon: <Calendar size={20} /> },
    { to: '/app/learning', label: t('nav.learning'), icon: <GraduationCap size={20} /> },
    { to: '/app/students', label: t('nav.students'), icon: <BookOpen size={20} /> },
    { to: '/app/family', label: t('nav.family'), icon: <Users size={20} /> },
    { to: '/app/goals', label: t('nav.goals'), icon: <Target size={20} /> },
    { to: '/app/lists', label: t('nav.lists'), icon: <ListChecks size={20} /> },
  ];

  const secondaryNavItems = [
    { to: '/app/manual', label: t('nav.manual'), icon: <BookOpen size={20} /> },
    { to: '/app/help', label: t('nav.help'), icon: <HelpCircle size={20} /> },
    { to: '/app/settings', label: t('nav.settings'), icon: <Settings size={20} /> },
    ...(isAdmin ? [{ to: '/app/admin', label: t('nav.admin'), icon: <ShieldCheck size={20} /> }] : []),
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
    <aside className="hidden lg:flex flex-col w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-screen sticky top-0 shrink-0 select-none">
      
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <Link to="/" className="group flex items-center" title={t('nav.home')}>
          <NexoLogo variant="full" size="md" />
        </Link>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        
        {/* Main Menu */}
        <div className="space-y-1">
          <span className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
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
                  `flex items-center gap-3 px-3 py-3 rounded-xl font-semibold text-sm transition-all duration-300 relative ${
                    isPulsing
                      ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 font-extrabold border-2 border-emerald-500 shadow-xl animate-pulse ring-4 ring-emerald-500/40 scale-105'
                      : isActive
                      ? 'bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 font-bold border border-indigo-200 dark:border-indigo-800'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`
                }
              >
                <span className="shrink-0">{item.icon}</span>
                <span className="flex-1">{item.label}</span>
                {isPulsing && (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase bg-emerald-500 text-white animate-bounce">
                    !
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Secondary Menu */}
        <div className="space-y-1">
          <span className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {t('nav.settings')}
          </span>
          {secondaryNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl font-semibold text-sm transition-all duration-150 ${
                  isActive
                    ? 'bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 font-bold border border-indigo-200 dark:border-indigo-800'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              <span className="shrink-0">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}

          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl font-semibold text-sm transition-all duration-150 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            title={theme === 'dark' ? t('common.lightMode') : t('common.darkMode')}
            aria-label={t('common.darkMode')}
          >
            {theme === 'dark' ? (
              <Sun size={20} className="text-amber-400 shrink-0" />
            ) : (
              <Moon size={20} className="text-slate-600 dark:text-slate-400 shrink-0" />
            )}
            <span>{theme === 'dark' ? t('common.lightMode') : t('common.darkMode')}</span>
          </button>

          <button
            onClick={toggleSimpleMode}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl font-semibold text-sm transition-all duration-150 cursor-pointer ${
              isSimpleMode
                ? 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 font-bold border border-amber-300 dark:border-amber-800'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Sparkles size={20} className="text-amber-500 shrink-0" />
            <span>{isSimpleMode ? `${t('common.simpleMode')} (On)` : t('common.simpleMode')}</span>
          </button>
        </div>

      </div>

      {/* User Profile Card at Bottom of Sidebar */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-hidden">
            <Avatar name={userName} src={profile?.avatar_url} size="md" />
            <div className="truncate">
              <span className="block font-bold text-sm text-slate-900 dark:text-white truncate">
                {userName}
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400 truncate">
                {isGuest ? t('common.guest') : user?.email}
              </span>
            </div>
          </div>

          <button
            onClick={async () => {
              await signOut();
              navigate('/');
            }}
            className="p-2 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
            title={t('common.logout')}
            aria-label={t('common.logout')}
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>

    </aside>
  );
};

