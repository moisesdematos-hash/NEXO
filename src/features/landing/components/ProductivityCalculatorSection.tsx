import React, { useState } from 'react';
import { Calculator, Clock, DollarSign, Sparkles, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MotionReveal, AnimatedNumber } from '../../../components/motion';

export const ProductivityCalculatorSection: React.FC = () => {
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(6);
  const [familyMembers, setFamilyMembers] = useState<number>(2);

  const hoursSavedPerYear = Math.round(hoursPerWeek * 52 * 0.65);
  const moneySavedPerYear = Math.round(familyMembers * 15 * 12);
  const tasksAutomated = Math.round(hoursPerWeek * 18);

  return (
    <section
      id="calculadora"
      className="py-20 md:py-28 bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 border-t border-zinc-200/80 dark:border-white/[0.07]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
            <Calculator size={13} />
            <span>Simulador de Impacto Real</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-white">
            Quanto tempo e dinheiro poupas com o NEXO?
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base">
            Ajusta os valores abaixo para ver o impacto anual da centralização no teu dia a dia.
          </p>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <div className="surface-card rounded-3xl p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Controls */}
              <div className="lg:col-span-6 space-y-7">
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center gap-2">
                    <label className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      Horas semanais a organizar rotinas e contas
                    </label>
                    <span className="text-sm font-mono-tabular font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-500/20 shrink-0">
                      {hoursPerWeek}h / sem
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={20}
                    value={hoursPerWeek}
                    onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full appearance-none cursor-pointer accent-indigo-600 dark:accent-indigo-500"
                  />
                  <div className="flex justify-between text-[11px] text-zinc-400 font-medium tabular-nums">
                    <span>1h</span>
                    <span>10h</span>
                    <span>20h+</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex justify-between items-center gap-2">
                    <label className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      Pessoas na casa ou equipa
                    </label>
                    <span className="text-sm font-mono-tabular font-bold text-violet-600 dark:text-violet-400 bg-violet-500/10 px-2.5 py-1 rounded-lg border border-violet-500/20 shrink-0">
                      {familyMembers} {familyMembers === 1 ? 'Pessoa' : 'Pessoas'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    value={familyMembers}
                    onChange={(e) => setFamilyMembers(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full appearance-none cursor-pointer accent-violet-600 dark:accent-violet-500"
                  />
                  <div className="flex justify-between text-[11px] text-zinc-400 font-medium tabular-nums">
                    <span>1 Pessoa</span>
                    <span>3 Pessoas</span>
                    <span>6+ Pessoas</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.07] text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed flex items-start gap-2.5">
                  <Sparkles size={15} className="text-amber-500 shrink-0 mt-0.5" />
                  <span>
                    Ao reunir tarefas, agenda, estudo e orçamento familiar num só lugar, eliminas apps pagas duplicadas e reduzes a fricção diária.
                  </span>
                </div>
              </div>

              {/* Animated Readouts */}
              <div className="lg:col-span-6 space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-white/[0.07] space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      <Clock size={14} className="text-indigo-500" />
                      <span>Tempo Recuperado / Ano</span>
                    </div>
                    <div className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
                      <AnimatedNumber value={hoursSavedPerYear} format={(v) => `${Math.round(v)}h`} />
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-white/[0.07] space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      <DollarSign size={14} className="text-emerald-500" />
                      <span>Poupança em Apps / Ano</span>
                    </div>
                    <div className="font-display text-3xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400 tracking-tight">
                      <AnimatedNumber value={moneySavedPerYear} format={(v) => `${Math.round(v)}€`} />
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-white/[0.07] flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      <TrendingUp size={14} className="text-violet-500" />
                      <span>Ações Organizadas com IA / Mês</span>
                    </div>
                    <div className="font-display text-2xl font-extrabold text-zinc-950 dark:text-white">
                      +<AnimatedNumber value={tasksAutomated} /> tarefas
                    </div>
                  </div>

                  <Link
                    to="/register"
                    className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold press-tactile flex items-center gap-1.5 shrink-0"
                  >
                    <span>Começar</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
};
