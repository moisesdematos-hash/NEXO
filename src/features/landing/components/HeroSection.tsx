import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight, Sparkles, ShieldCheck, CheckCircle2, UserCheck,
  Users, GraduationCap, BookOpen, Check, Clock, Flame, Brain,
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { useTranslation } from '../../../i18n';
import { EASE_OUT_QUINT, SPRING_TAB } from '../../../components/motion/motionTokens';

type PreviewTab = 'family' | 'students' | 'learning' | 'tasks';

export const HeroSection: React.FC = () => {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<PreviewTab>('family');

  const previewTabs: { id: PreviewTab; label: string; icon: React.ReactNode }[] = [
    { id: 'family', label: t('nav.family'), icon: <Users size={13} /> },
    { id: 'students', label: t('nav.students'), icon: <GraduationCap size={13} /> },
    { id: 'learning', label: t('nav.learning'), icon: <BookOpen size={13} /> },
    { id: 'tasks', label: t('nav.tasks'), icon: <Check size={13} /> },
  ];

  return (
    <section className="relative pt-14 pb-20 md:pt-24 md:pb-32 overflow-hidden bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100">
      {/* Subtle architectural radial glow — calm in both Light & Dark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full opacity-60 dark:opacity-40 blur-[120px] bg-gradient-to-b from-indigo-500/20 via-violet-500/10 to-transparent"
      />

      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 70% 50% at 50% 0%, black 40%, transparent 100%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Refined Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_QUINT }}
          className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-zinc-200/90 dark:border-white/[0.1] text-zinc-700 dark:text-zinc-300 font-medium text-xs mb-8 shadow-[0_1px_2px_rgba(0,0,0,0.04)] backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
          <span>{t('landing.featureFamilyTitle')}</span>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <span>{t('landing.featureStudyTitle')}</span>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <span>{t('landing.featureAiTitle')}</span>
        </motion.div>

        {/* Editorial Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_QUINT }}
          className="font-display text-4xl sm:text-6xl lg:text-[68px] font-extrabold tracking-[-0.035em] leading-[1.06] max-w-4xl mx-auto text-zinc-950 dark:text-white"
        >
          {t('landing.heroTitlePrefix')}{' '}
          <br className="hidden sm:inline" />
          <span className="font-editorial italic font-normal text-indigo-600 dark:text-indigo-400 tracking-[-0.01em]">
            {t('landing.heroTitleHighlight')}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_QUINT }}
          className="mt-6 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed font-normal"
        >
          {t('landing.heroSubtitle')}
        </motion.p>

        {/* Primary CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_QUINT }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-lg mx-auto"
        >
          {user ? (
            <Link
              to="/app"
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm sm:text-base shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_24px_-6px_rgba(79,70,229,0.5)] border border-indigo-500/40 press-tactile flex items-center justify-center gap-2.5 group"
            >
              <UserCheck size={18} />
              <span>{t('landing.navDashboard')}</span>
              <ArrowRight size={17} className="group-hover:translate-x-0.5 transition-transform duration-150" />
            </Link>
          ) : (
            <>
              <Link
                to="/register"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm sm:text-base shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_24px_-6px_rgba(79,70,229,0.5)] border border-indigo-500/40 press-tactile flex items-center justify-center gap-2.5 group"
              >
                <span>{t('landing.heroCtaStart')}</span>
                <ArrowRight size={17} className="group-hover:translate-x-0.5 transition-transform duration-150" />
              </Link>

              <Link
                to="/login"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl border border-zinc-300/90 dark:border-white/[0.12] bg-white/90 dark:bg-white/[0.04] hover:bg-zinc-100/90 dark:hover:bg-white/[0.08] text-zinc-800 dark:text-zinc-100 font-semibold text-sm sm:text-base press-tactile backdrop-blur-md shadow-[0_1px_2px_rgba(0,0,0,0.04)] flex items-center justify-center gap-2.5"
              >
                <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.15C3.26 21.3 7.31 24 12 24z" />
                  <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.29C.47 8.2.0 10.04.0 12s.47 3.8 1.29 5.42l3.99-3.15z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.58l3.99 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
                </svg>
                <span>{t('landing.navLogin')}</span>
              </Link>
            </>
          )}
        </motion.div>

        {/* Minimalist Trust Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT_QUINT }}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium"
        >
          <span className="flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-emerald-500" />
            {t('common.free')}
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-indigo-500" />
            {t('landing.featureSecurityTitle')}
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles size={14} className="text-amber-500" />
            46 Cursos &amp; 26 Mentores IA
          </span>
        </motion.div>

        {/* Live Interactive Application Preview Window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.26, ease: EASE_OUT_QUINT }}
          className="mt-14 max-w-5xl mx-auto rounded-[28px] p-2 sm:p-2.5 bg-zinc-200/70 dark:bg-white/[0.04] border border-zinc-300/70 dark:border-white/[0.09] shadow-[0_24px_64px_-16px_rgba(9,9,11,0.14)] dark:shadow-[0_32px_80px_-16px_rgba(0,0,0,0.8)]"
        >
          <div className="rounded-[20px] overflow-hidden bg-white dark:bg-[#111114] border border-zinc-200/80 dark:border-white/[0.08] text-left">
            {/* Window Topbar */}
            <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-3 bg-zinc-50/90 dark:bg-zinc-950/80 border-b border-zinc-200/70 dark:border-white/[0.07] gap-3">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="ml-2 text-[11px] text-zinc-500 dark:text-zinc-400 font-mono hidden sm:inline">
                  nexo.app / workspace
                </span>
              </div>

              {/* Sliding Pill Interactive Tabs (layoutId) */}
              <div className="flex flex-wrap items-center gap-1 bg-zinc-200/70 dark:bg-white/[0.04] p-1 rounded-xl border border-zinc-200/80 dark:border-white/[0.06] text-xs font-semibold">
                {previewTabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative px-3 py-1.5 rounded-lg transition-colors duration-150 flex items-center gap-1.5 cursor-pointer ${
                        isActive
                          ? 'text-zinc-950 dark:text-white'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="hero-preview-tab"
                          transition={SPRING_TAB}
                          className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200/70 dark:border-white/[0.1] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        {tab.icon}
                        <span>{tab.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Animated Tab Content */}
            <div className="p-6 sm:p-8 min-h-[260px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                {activeTab === 'family' && (
                  <motion.div
                    key="family"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
                    className="w-full grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-white/[0.07] space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                          <Users size={15} className="text-amber-500" /> Orçamento Familiar
                        </span>
                        <span className="font-mono-tabular font-semibold text-zinc-600 dark:text-zinc-300">
                          540€ / 1.100€
                        </span>
                      </div>
                      <div className="w-full bg-zinc-200/80 dark:bg-white/[0.08] rounded-full h-2 overflow-hidden">
                        <div className="bg-indigo-600 dark:bg-indigo-400 h-2 rounded-full w-[49%]" />
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 pt-1 tabular-nums">
                        <span>Supermercado: 210€</span>
                        <span>Casa: 330€</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">560€ livre</span>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-white/[0.07] space-y-2.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                          <Sparkles size={14} /> Assistente IA da Casa
                        </span>
                        <span className="text-[10px] text-zinc-400">Agora</span>
                      </div>
                      <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        &ldquo;Planeamento semanal pronto: 5 refeições equilibradas e 6 ingredientes adicionados automaticamente à lista partilhada.&rdquo;
                      </p>
                      <div className="flex items-center gap-2 pt-1 text-[10px] font-semibold">
                        <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                          Lista Sincronizada
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                          Ementa Ativa
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'students' && (
                  <motion.div
                    key="students"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
                    className="w-full grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-white/[0.07] space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                          <GraduationCap size={15} className="text-cyan-500" /> Mentor IA • Matemática &amp; Física
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold">
                          Online
                        </span>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        &ldquo;Demonstração passo a passo das derivadas compostas com 3 exercícios práticos calibrados para o teu nível académico.&rdquo;
                      </p>
                      <span className="inline-block px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-950 text-emerald-600 dark:text-emerald-400 border border-zinc-200 dark:border-white/[0.08] text-[11px] font-semibold tabular-nums">
                        Simulador de Exame: 17.5 / 20
                      </span>
                    </div>

                    <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-white/[0.07] space-y-3 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                          <Clock size={14} className="text-rose-500" /> Pomodoro de Foco
                        </span>
                        <span className="font-mono-tabular text-rose-600 dark:text-rose-400 font-semibold">
                          25:00 · Som Binaural
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-between text-[11px]">
                        <span className="text-zinc-600 dark:text-zinc-400">Nota necessária no exame:</span>
                        <span className="text-indigo-600 dark:text-indigo-400 font-semibold tabular-nums">14.0 valores</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'learning' && (
                  <motion.div
                    key="learning"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
                    className="w-full grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-white/[0.07] space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                          <Brain size={15} className="text-violet-500" /> Curso: Finanças &amp; Investimentos
                        </span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400 text-[11px] tabular-nums">
                          Módulo 5 / 10
                        </span>
                      </div>
                      <div className="w-full bg-zinc-200/80 dark:bg-white/[0.08] rounded-full h-2 overflow-hidden">
                        <div className="bg-violet-600 dark:bg-violet-400 h-2 rounded-full w-[50%]" />
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400">
                        46 cursos completos de 10 módulos prontos a iniciar sem gastar tokens.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-white/[0.07] space-y-2.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                          <BookOpen size={14} className="text-amber-500" /> Meta Anual de Leitura
                        </span>
                        <span className="font-semibold text-zinc-600 dark:text-zinc-300 tabular-nums">8 / 12 Livros</span>
                      </div>
                      <div className="p-3 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-between text-[11px]">
                        <span className="text-zinc-700 dark:text-zinc-300">Hábitos Atómicos</span>
                        <span className="text-amber-600 dark:text-amber-400 font-semibold tabular-nums">Pág. 142 / 280</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'tasks' && (
                  <motion.div
                    key="tasks"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
                    className="w-full p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-white/[0.07] flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs gap-4"
                  >
                    <div className="space-y-1">
                      <span className="font-semibold text-zinc-900 dark:text-white text-sm block">
                        Briefing Matinal &amp; Tarefas do Dia
                      </span>
                      <span className="text-zinc-500 dark:text-zinc-400">
                        Dite tarefas por voz natural, organize blocos de foco e sincronize com o calendário.
                      </span>
                    </div>

                    <span className="px-3 py-1.5 rounded-xl bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 flex items-center gap-1.5 font-semibold shrink-0 tabular-nums">
                      <Flame size={14} className="text-amber-500" /> 5 Concluídas · +120 XP
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
