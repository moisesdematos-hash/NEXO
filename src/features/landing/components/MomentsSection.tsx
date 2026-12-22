import React from 'react';
import { Star } from 'lucide-react';
import { MotionReveal, SpotlightCard } from '../../../components/motion';

export const MomentsSection: React.FC = () => {
  const testimonials = [
    {
      name: 'Marta & André Silva',
      role: 'Gestão Familiar · Porto',
      content:
        'Começámos a usar o NEXO para controlar as despesas do mês e a lista de compras. O assistente IA a sugerir jantares equilibrados com o que temos em casa poupou-nos horas todas as semanas.',
      initials: 'MA',
      rating: 5,
    },
    {
      name: 'Tomás Ferreira',
      role: 'Engenharia · Coimbra',
      content:
        'Os mentores de IA para Matemática e o simulador de exames com explicação passo a passo elevaram a minha preparação. Estudar offline no telemóvel faz toda a diferença.',
      initials: 'TF',
      rating: 5,
    },
    {
      name: 'Sara Mendonça',
      role: 'Profissional & Autodidata · Lisboa',
      content:
        'Os cursos de 10 módulos na aba Aprender e as metas anuais num único ecrã substituíram três apps diferentes. É raro encontrar software tão rápido e verdadeiramente sem anúncios.',
      initials: 'SM',
      rating: 5,
    },
  ];

  const metrics = [
    { value: '0€', label: 'Acesso Total Grátis', accent: 'text-emerald-600 dark:text-emerald-400' },
    { value: '100%', label: 'Modo Offline PWA', accent: 'text-indigo-600 dark:text-indigo-400' },
    { value: '46+', label: 'Cursos de 10 Módulos', accent: 'text-violet-600 dark:text-violet-400' },
    { value: 'RGPD', label: 'Privacidade & RLS', accent: 'text-zinc-950 dark:text-white' },
  ];

  return (
    <section
      id="testemunhos"
      className="py-20 md:py-28 bg-white dark:bg-[#0c0c0f] text-zinc-900 dark:text-zinc-100 border-t border-zinc-200/80 dark:border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hairline Metric Strip */}
        <MotionReveal>
          <div className="surface-card rounded-3xl grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-zinc-200/80 dark:divide-white/[0.07]">
            {metrics.map((m) => (
              <div key={m.label} className="p-6 sm:p-8 text-center space-y-1">
                <div className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums ${m.accent}`}>
                  {m.value}
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 font-semibold uppercase tracking-wider">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </MotionReveal>

        {/* Testimonials Header */}
        <MotionReveal className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Experiências Reais
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-white">
            O que diz quem já usa o NEXO
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            Desenhado para a rotina diária de famílias, estudantes e autodidatas.
          </p>
        </MotionReveal>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((item, i) => (
            <MotionReveal key={i} delay={i * 0.06}>
              <SpotlightCard className="p-6 sm:p-7 h-full hover:border-zinc-300 dark:hover:border-white/[0.15]">
                <div className="h-full flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[...Array(item.rating)].map((_, r) => (
                        <Star key={r} size={13} fill="currentColor" />
                      ))}
                    </div>

                    <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      &ldquo;{item.content}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-200/70 dark:border-white/[0.07] flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-zinc-100 dark:bg-white/[0.07] border border-zinc-200/80 dark:border-white/[0.1] flex items-center justify-center text-xs font-bold text-zinc-700 dark:text-zinc-200 shrink-0">
                      {item.initials}
                    </div>
                    <div>
                      <span className="font-semibold text-zinc-950 dark:text-white block text-sm">
                        {item.name}
                      </span>
                      <span className="text-[11px] text-zinc-500 dark:text-zinc-400 block">
                        {item.role}
                      </span>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
