import React from 'react';
import { ShieldCheck, WifiOff, Sparkles, Star, Zap } from 'lucide-react';
import { MotionReveal } from '../../../components/motion';

export const SocialProofBar: React.FC = () => {
  const pillars = [
    { icon: <ShieldCheck size={15} className="text-emerald-500" />, label: 'Privacidade & RGPD' },
    { icon: <WifiOff size={15} className="text-indigo-500" />, label: 'Modo Offline PWA' },
    { icon: <Zap size={15} className="text-amber-500" />, label: '1-Clique com Google' },
    { icon: <Sparkles size={15} className="text-violet-500" />, label: 'Zero Anúncios' },
  ];

  return (
    <section className="py-8 bg-white/70 dark:bg-zinc-950/60 border-y border-zinc-200/80 dark:border-white/[0.07]">
      <MotionReveal y={10} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Rating & Credibility */}
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {['MS', 'TF', 'SM', 'PT'].map((initials, idx) => (
                <div
                  key={initials}
                  className={`w-9 h-9 rounded-full border-2 border-white dark:border-zinc-950 flex items-center justify-center text-[11px] font-bold ${
                    idx === 3
                      ? 'bg-indigo-600 text-white'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200'
                  }`}
                >
                  {initials}
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill="currentColor" />
                ))}
                <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 ml-1 tabular-nums">4.9/5</span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Usado diariamente por <strong className="text-zinc-900 dark:text-zinc-200 font-semibold">famílias e estudantes</strong>
              </p>
            </div>
          </div>

          {/* Hairline Feature Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full lg:w-auto">
            {pillars.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-center sm:justify-start gap-2 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.07] rounded-xl px-3.5 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                <span className="shrink-0">{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </MotionReveal>
    </section>
  );
};
