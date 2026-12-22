import React from 'react';
import {
  Users, GraduationCap, BookOpen, Volume2, Calendar,
  Smartphone, CheckCircle2, Sparkles, ArrowUpRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../../../i18n';
import { MotionReveal, SpotlightCard } from '../../../components/motion';

export const FeaturesSection: React.FC = () => {
  const { t } = useTranslation();

  const primaryPillars = [
    {
      icon: <Users className="text-amber-500" size={22} />,
      eyebrow: '01 · Espaço Partilhado',
      title: t('landing.featureFamilyTitle'),
      description: t('landing.featureFamilyDesc'),
      highlights: [
        'Divisão de despesas e saldos em tempo real',
        'Chat familiar com sugestões inteligentes de IA',
        'Listas de supermercado sincronizadas no grupo',
      ],
      span: 'lg:col-span-2',
    },
    {
      icon: <GraduationCap className="text-cyan-500" size={22} />,
      eyebrow: '02 · Hub Académico',
      title: t('landing.featureStudyTitle'),
      description: t('landing.featureStudyDesc'),
      highlights: [
        '26 Mentores de IA calibrados por nível académico',
        'Simulador de exames com correção detalhada',
        'Pomodoro com síntese de áudio binaural nativa',
      ],
      span: 'lg:col-span-1',
    },
    {
      icon: <BookOpen className="text-violet-500" size={22} />,
      eyebrow: '03 · Aprendizagem Contínua',
      title: t('landing.featureAiTitle'),
      description: t('landing.featureAiDesc'),
      highlights: [
        '46 cursos completos de 10 módulos prontos a iniciar',
        'Aulas profundas com exercícios e flashcards',
        'Geração instantânea de novos currículos por IA',
      ],
      span: 'lg:col-span-3',
      horizontal: true,
    },
  ];

  const secondaryFeatures = [
    {
      icon: <Volume2 className="text-indigo-500" size={19} />,
      title: 'Voz Nativa & Ditado',
      description: 'Dite tarefas e listas com a sua voz ou ouça o resumo diário em áudio.',
    },
    {
      icon: <Calendar className="text-emerald-500" size={19} />,
      title: 'Agenda & Google Calendar',
      description: 'Planeamento visual com exportação instantânea para Google, Apple e Outlook (.ics).',
    },
    {
      icon: <Smartphone className="text-rose-500" size={19} />,
      title: t('landing.featureOfflineTitle'),
      description: t('landing.featureOfflineDesc'),
    },
  ];

  return (
    <section
      id="recursos"
      className="py-20 md:py-32 bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
        {/* Editorial Section Header */}
        <MotionReveal className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-semibold text-xs">
            <Sparkles size={13} />
            <span>Ecossistema Unificado</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-white">
            {t('landing.featuresTitle')}
          </h2>

          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {t('landing.featuresSubtitle')}
          </p>
        </MotionReveal>

        {/* Asymmetric Bento Grid with Subtle Cursor Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {primaryPillars.map((p, idx) => (
            <MotionReveal key={idx} delay={idx * 0.06} className={p.span}>
              <SpotlightCard className="p-7 sm:p-8 h-full hover:border-zinc-300 dark:hover:border-white/[0.16]">
                <div
                  className={`h-full flex ${
                    p.horizontal
                      ? 'flex-col lg:flex-row lg:items-center lg:justify-between gap-8'
                      : 'flex-col justify-between gap-6'
                  }`}
                >
                  <div className="space-y-4 max-w-xl">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-center">
                        {p.icon}
                      </div>
                      <span className="text-[11px] font-mono font-medium text-zinc-400 dark:text-zinc-500">
                        {p.eyebrow}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
                      {p.title}
                    </h3>

                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {p.description}
                    </p>
                  </div>

                  <div
                    className={`space-y-2.5 ${
                      p.horizontal
                        ? 'lg:min-w-[340px] lg:border-l lg:border-zinc-200/70 dark:lg:border-white/[0.07] lg:pl-8'
                        : 'pt-5 border-t border-zinc-200/70 dark:border-white/[0.07]'
                    }`}
                  >
                    {p.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                        <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </MotionReveal>
          ))}
        </div>

        {/* Secondary Capabilities Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {secondaryFeatures.map((feat, idx) => (
            <MotionReveal key={idx} delay={0.1 + idx * 0.05}>
              <SpotlightCard className="p-6 h-full hover:border-zinc-300 dark:hover:border-white/[0.15]">
                <div className="space-y-3">
                  <div className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-center">
                    {feat.icon}
                  </div>
                  <h4 className="font-display font-bold text-base text-zinc-950 dark:text-white">
                    {feat.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </SpotlightCard>
            </MotionReveal>
          ))}
        </div>

        <div className="text-center pt-2">
          <Link
            to="/register"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 transition-colors group"
          >
            <span>Explorar todas as ferramentas gratuitamente</span>
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
          </Link>
        </div>
      </div>
    </section>
  );
};
