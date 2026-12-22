import React from 'react';
import { Check, Sparkles, Zap, Users, ArrowRight, Star, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MotionReveal, SpotlightCard } from '../../../components/motion';

export const PricingSection: React.FC = () => {
  return (
    <section
      id="precos"
      className="py-20 md:py-28 bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 border-t border-zinc-200/80 dark:border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <MotionReveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
            <Sparkles size={13} />
            <span>Preço Transparente &amp; Acesso Aberto</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-white">
            Comece grátis hoje.{' '}
            <span className="font-editorial italic font-normal text-indigo-600 dark:text-indigo-400">
              Sem surpresas.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            Organização pessoal, estudo e gestão familiar acessíveis a todos, sem cartões de crédito nem anúncios.
          </p>
        </MotionReveal>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Plan 1: Individual */}
          <MotionReveal delay={0.04}>
            <SpotlightCard className="p-7 sm:p-8 h-full hover:border-zinc-300 dark:hover:border-white/[0.15]">
              <div className="h-full flex flex-col justify-between space-y-8">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Pessoal &amp; Estudante
                    </span>
                    <span className="p-2 rounded-xl bg-zinc-100 dark:bg-white/[0.05] text-zinc-600 dark:text-zinc-300">
                      <Zap size={17} />
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white mb-2">
                    Starter Individual
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mb-6">
                    Ideal para organizar o dia a dia com tarefas, 46 cursos e assistente de voz.
                  </p>

                  <div className="flex items-baseline gap-1.5 mb-6">
                    <span className="font-display text-4xl font-extrabold text-zinc-950 dark:text-white tabular-nums">0€</span>
                    <span className="text-xs font-medium text-zinc-500">/ para sempre</span>
                  </div>

                  <ul className="space-y-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                    {[
                      'Tarefas, Agenda e Listas Ilimitadas',
                      '46 Cursos de 10 Módulos & 26 Mentores IA',
                      'Ditado por Voz & Leitor Falado (TTS)',
                      'Modo PWA Offline com IndexedDB',
                      'Partilha Rápida via WhatsApp',
                    ].map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <Check size={15} className="text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/register"
                  className="w-full py-3 px-4 rounded-xl bg-zinc-100 hover:bg-zinc-200/80 dark:bg-white/[0.07] dark:hover:bg-white/[0.12] text-zinc-900 dark:text-white font-semibold text-center text-sm press-tactile block"
                >
                  Criar Conta Grátis
                </Link>
              </div>
            </SpotlightCard>
          </MotionReveal>

          {/* Plan 2: Family Pro (Featured) */}
          <MotionReveal delay={0.1}>
            <div className="relative h-full rounded-2xl p-7 sm:p-8 bg-zinc-950 dark:bg-[#14141a] text-white border border-indigo-500/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_50px_-14px_rgba(79,70,229,0.35)] flex flex-col justify-between space-y-8">
              <div className="absolute -top-3 left-6 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                <Star size={11} className="fill-amber-300 text-amber-300" />
                <span>Mais Popular · Grátis no Beta</span>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4 mt-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                    Família &amp; Casal
                  </span>
                  <span className="p-2 rounded-xl bg-indigo-500/15 text-indigo-300 border border-indigo-400/25">
                    <Users size={17} />
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">NEXO Família Pro</h3>
                <p className="text-xs sm:text-sm text-zinc-400 mb-6">
                  Orçamento familiar unificado, chat da casa em tempo real e sincronização total de agenda.
                </p>

                <div className="flex items-baseline gap-2 mb-6">
                  <span className="font-display text-4xl font-extrabold text-white tabular-nums">0€</span>
                  <span className="text-xs text-zinc-500 line-through tabular-nums">14.99€/mês</span>
                  <span className="text-[10px] bg-emerald-500/15 text-emerald-400 font-semibold px-2 py-0.5 rounded-full border border-emerald-500/25">
                    Passe Grátis
                  </span>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm text-zinc-300">
                  {[
                    'Tudo do Plano Individual incluído',
                    'Grupos Familiares com Permissões RLS',
                    'Orçamento Mensal & Divisão de Despesas',
                    'Chat Familiar Realtime & Planeamento Semanal',
                    'Listas de Compras Partilhadas ao Vivo',
                  ].map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <Check size={15} className="text-indigo-400 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/register"
                className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-center text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] press-tactile flex items-center justify-center gap-2 group"
              >
                <span>Começar com a Família</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform duration-150" />
              </Link>
            </div>
          </MotionReveal>

          {/* Plan 3: Teams */}
          <MotionReveal delay={0.16}>
            <SpotlightCard className="p-7 sm:p-8 h-full opacity-90">
              <div className="h-full flex flex-col justify-between space-y-8">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Organizações
                    </span>
                    <span className="p-2 rounded-xl bg-zinc-100 dark:bg-white/[0.05] text-zinc-500">
                      <Building2 size={17} />
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white mb-2">
                    Equipas &amp; Projetos
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mb-6">
                    Workspaces dedicados para escolas, pequenos escritórios e equipas remotas.
                  </p>

                  <div className="mb-6">
                    <span className="font-display text-2xl font-bold text-zinc-400 dark:text-zinc-500">
                      Em Breve
                    </span>
                  </div>

                  <ul className="space-y-3 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                    {[
                      'Gestão de Múltiplos Workspaces',
                      'Permissões Granulares & Auditoria',
                      'Integrações API & Webhooks Dedicados',
                      'Suporte Prioritário',
                    ].map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <Check size={15} className="text-zinc-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="w-full py-3 px-4 rounded-xl border border-zinc-200 dark:border-white/[0.08] text-zinc-400 font-semibold text-center text-sm select-none">
                  Disponível em Breve
                </div>
              </div>
            </SpotlightCard>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
