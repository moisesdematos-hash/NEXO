import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { LayoutDashboard, Calendar, Users, Settings, BookOpen } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { SPRING_TAB } from '../motion/motionTokens';

export const BottomNav: React.FC = () => {
  const { t } = useTranslation();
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

  const navItems = [
    { to: '/app', label: t('nav.home'), icon: <LayoutDashboard size={19} />, end: true },
    { to: '/app/students', label: t('nav.students'), icon: <BookOpen size={19} /> },
    { to: '/app/calendar', label: t('nav.calendar'), icon: <Calendar size={19} /> },
    { to: '/app/family', label: t('nav.family'), icon: <Users size={19} /> },
    { to: '/app/settings', label: t('nav.profile'), icon: <Settings size={19} /> },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl border-t border-zinc-200/80 dark:border-white/[0.08] h-18 px-2 flex items-center justify-around shadow-[0_-8px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_-8px_24px_rgba(0,0,0,0.4)] select-none">
      {navItems.map((item) => {
        const isPulsing = pulsingTabs[item.to];
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center w-15 h-13 rounded-2xl transition-colors duration-150 press-tactile ${
                isPulsing
                  ? 'text-emerald-600 dark:text-emerald-300 font-bold'
                  : isActive
                  ? 'text-indigo-600 dark:text-white font-semibold'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && !isPulsing && (
                  <motion.div
                    layoutId="bottomnav-active-pill"
                    transition={SPRING_TAB}
                    className="absolute inset-0 rounded-2xl bg-indigo-50 dark:bg-white/[0.09] border border-indigo-200/60 dark:border-white/[0.1]"
                  />
                )}
                {isPulsing && (
                  <div className="absolute inset-0 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 animate-pulse" />
                )}
                <span className="relative z-10 shrink-0">{item.icon}</span>
                <span className="relative z-10 text-[10px] font-semibold mt-0.5 tracking-tight">
                  {item.label}
                </span>
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
};
