import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck, Bot, Globe, Activity, Users, Sliders, ArrowLeft,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { AiManagementTab } from './components/AiManagementTab';
import { ApiIntegrationsTab } from './components/ApiIntegrationsTab';
import { SystemMetricsTab } from './components/SystemMetricsTab';
import { UserManagementTab } from './components/UserManagementTab';
import { FeatureFlagsTab } from './components/FeatureFlagsTab';
import { useTranslation } from '../../i18n';
import { SPRING_TAB, EASE_OUT_QUINT } from '../../components/motion';

type AdminTab = 'ai' | 'apis' | 'metrics' | 'users' | 'flags';

export const AdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('ai');
  const navigate = useNavigate();
  const { isAdmin, loading } = useAuth();
  const { t } = useTranslation();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/app" replace />;
  }

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'ai', label: 'Gestão de IAs & LLMs', icon: <Bot size={16} /> },
    { id: 'apis', label: 'APIs & Integrações', icon: <Globe size={16} /> },
    { id: 'metrics', label: 'Métricas & Saúde', icon: <Activity size={16} /> },
    { id: 'users', label: 'Utilizadores', icon: <Users size={16} /> },
    { id: 'flags', label: 'Feature Flags', icon: <Sliders size={16} /> },
  ];

  return (
    <div className="space-y-7 max-w-7xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-white/[0.08] pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/app')}
              className="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.06] press-tactile cursor-pointer"
              title={t('common.back')}
            >
              <ArrowLeft size={18} />
            </button>
            <div className="p-2 rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-400 border border-violet-500/25">
              <ShieldCheck size={22} />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
              {t('admin.title')}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 pl-12">
            {t('admin.subtitle')}
          </p>
        </div>

        <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold text-xs border border-emerald-500/25 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          NEXO Admin
        </span>
      </div>

      {/* Sliding Pill Admin Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-zinc-200/70 dark:border-white/[0.07]">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-3.5 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-colors duration-150 flex items-center gap-2 shrink-0 cursor-pointer ${
                isActive
                  ? 'text-white'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100/80 dark:hover:bg-white/[0.05]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="admin-tab-pill"
                  transition={SPRING_TAB}
                  className="absolute inset-0 rounded-xl bg-indigo-600 shadow-xs"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                {tab.icon}
                <span>{tab.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: EASE_OUT_QUINT }}
          className="pt-1"
        >
          {activeTab === 'ai' && <AiManagementTab />}
          {activeTab === 'apis' && <ApiIntegrationsTab />}
          {activeTab === 'metrics' && <SystemMetricsTab />}
          {activeTab === 'users' && <UserManagementTab />}
          {activeTab === 'flags' && <FeatureFlagsTab />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default AdminPage;
