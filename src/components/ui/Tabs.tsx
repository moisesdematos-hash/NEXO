import React, { useId } from 'react';
import { motion } from 'motion/react';
import { SPRING_TAB } from '../motion/motionTokens';

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange, className = '' }) => {
  const layoutGroupId = useId();

  return (
    <div
      className={`flex items-center gap-1 bg-zinc-100/90 dark:bg-zinc-900/90 p-1 rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] overflow-x-auto scrollbar-none ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`relative flex-1 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-150 flex items-center justify-center gap-2 select-none whitespace-nowrap cursor-pointer ${
              isActive
                ? 'text-zinc-950 dark:text-white'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId={`tab-pill-${layoutGroupId}`}
                transition={SPRING_TAB}
                className="absolute inset-0 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/70 dark:border-white/[0.1] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-2">
              {tab.icon && <span className="shrink-0">{tab.icon}</span>}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold tabular-nums ${
                    isActive
                      ? 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300'
                      : 'bg-zinc-200/80 dark:bg-white/[0.08] text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
};
