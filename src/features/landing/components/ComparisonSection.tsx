import React from 'react';
import { Check, Minus, Sparkles } from 'lucide-react';
import { NexoLogo } from '../../../components/ui/NexoLogo';
import { MotionReveal } from '../../../components/motion';

export const ComparisonSection: React.FC = () => {
  const comparisonItems = [
    {
      feature: 'Orçamento Familiar & Divisão de Despesas',
      nexo: true,
      others: false,
      note: 'Partilha em tempo real na casa sem subscrições pagas',
    },
    {
      feature: '26 Mentores IA por Disciplina & Simulador de Exames',
      nexo: true,
      others: false,
      note: 'Explicadores especializados integrados para estudantes',
    },
    {
      feature: '46 Cursos de 10 Módulos + Geração Dinâmica por IA',
      nexo: true,
      others: false,
      note: 'Trilhas estruturadas com aulas profundas e flashcards',
    },
    {
      feature: 'Tudo num Único Hub Integrado',
      nexo: true,
      others: false,
      note: 'Substitui 4 a 5 aplicações dispersas por uma experiência coesa',
    },
    {
      feature: 'Autenticação 1-Clique com Google & 100% Gratuito',
      nexo: true,
      others: false,
      note: 'Sem pedidos de cartão de crédito nem surpresas',
    },
    {
      feature: 'Arquitetura Offline-First (PWA Instalável)',
      nexo: true,
      others: false,
      note: 'Funciona no telemóvel e computador mesmo sem rede',
    },
    {
      feature: 'Privacidade Rigorosa (RLS) & Zero Anúncios',
      nexo: true,
      others: false,
      note: 'Isolamento de dados no PostgreSQL, sem venda a terceiros',
    },
  ];

  return (
    <section
      id="como-funciona"
      className="py-20 md:py-28 bg-white dark:bg-[#0c0c0f] text-zinc-900 dark:text-zinc-100 border-t border-zinc-200/80 dark:border-white/[0.07]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-xs font-semibold">
            <Sparkles size={13} />
            <span>Porquê o NEXO</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-white">
            NEXO vs Ferramentas Tradicionais
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base">
            A diferença entre uma plataforma unificada pensada para o teu foco e apps fragmentadas.
          </p>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <div className="surface-card rounded-3xl overflow-hidden">
            <div className="grid grid-cols-12 bg-zinc-50/90 dark:bg-white/[0.03] px-5 py-4 sm:px-6 border-b border-zinc-200/80 dark:border-white/[0.08] text-xs font-semibold uppercase tracking-wider items-center">
              <div className="col-span-6 text-zinc-500 dark:text-zinc-400">Capacidade</div>
              <div className="col-span-3 flex items-center justify-center">
                <NexoLogo variant="compact" size="sm" showBadge={false} />
              </div>
              <div className="col-span-3 text-center text-zinc-500 dark:text-zinc-400">Outras Apps</div>
            </div>

            <div className="divide-y divide-zinc-200/70 dark:divide-white/[0.06]">
              {comparisonItems.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-12 px-5 py-4 sm:px-6 items-center hover:bg-zinc-50/80 dark:hover:bg-white/[0.02] transition-colors duration-150"
                >
                  <div className="col-span-6 pr-3">
                    <div className="font-semibold text-zinc-900 dark:text-zinc-100 text-xs sm:text-sm">
                      {item.feature}
                    </div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">{item.note}</div>
                  </div>
                  <div className="col-span-3 flex justify-center">
                    <div className="w-7 h-7 rounded-full bg-emerald-500/12 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <Check size={15} strokeWidth={2.5} />
                    </div>
                  </div>
                  <div className="col-span-3 flex justify-center">
                    <div className="w-7 h-7 rounded-full bg-zinc-100 dark:bg-white/[0.05] text-zinc-400 dark:text-zinc-600 flex items-center justify-center">
                      <Minus size={14} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
};
