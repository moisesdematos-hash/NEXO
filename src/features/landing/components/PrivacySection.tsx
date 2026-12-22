import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, Database, ArrowRight, CheckCircle2 } from 'lucide-react';
import { MotionReveal, SpotlightCard } from '../../../components/motion';

export const PrivacySection: React.FC = () => {
  const pillars = [
    {
      icon: <Lock size={18} className="text-indigo-500" />,
      title: 'Isolamento Estrito RLS',
      desc: 'As tuas tarefas privadas e notas são isoladas diretamente no PostgreSQL, inacessíveis a terceiros.',
    },
    {
      icon: <Database size={18} className="text-emerald-500" />,
      title: 'Supabase Cloud Protegido',
      desc: 'Infraestrutura encriptada em trânsito (TLS/SSL) e em repouso (AES-256), com sincronização offline segura.',
    },
    {
      icon: <CheckCircle2 size={18} className="text-violet-500" />,
      title: 'Conformidade RGPD & Google OAuth',
      desc: 'Autenticação segura em 1 clique, controlo total da conta e direito à exportação ou eliminação definitiva.',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white dark:bg-[#0c0c0f] text-zinc-900 dark:text-zinc-100 border-t border-zinc-200/80 dark:border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Thesis */}
          <MotionReveal className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
              <ShieldCheck size={13} />
              <span>Segurança &amp; Privacidade Nativa</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-white leading-tight">
              Os teus dados pertencem-te a ti.{' '}
              <span className="font-editorial italic font-normal text-indigo-600 dark:text-indigo-400">
                Sem excepções.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              No NEXO, a privacidade não é uma promessa de marketing — é arquitetura de base de dados. Utilizamos Row Level Security (RLS) no PostgreSQL para garantir isolamento real.
            </p>

            <div className="pt-2">
              <Link
                to="/privacy"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 transition-colors group"
              >
                <span>Ler Política de Privacidade Completa</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform duration-150" />
              </Link>
            </div>
          </MotionReveal>

          {/* Right Security Architecture Stack */}
          <div className="lg:col-span-7 space-y-4">
            {pillars.map((item, idx) => (
              <MotionReveal key={item.title} delay={idx * 0.06}>
                <SpotlightCard className="p-5 sm:p-6 hover:border-zinc-300 dark:hover:border-white/[0.15]">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display font-bold text-base text-zinc-950 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
