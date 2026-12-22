import React, { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { MotionReveal, SmoothAccordion } from '../../../components/motion';

export const ConceptSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'O NEXO é verdadeiramente gratuito?',
      a: 'Sim! O NEXO é 100% gratuito. Pode aceder de forma simples e imediata com a sua conta Google ou com endereço de email e palavra-passe, sem cartões de crédito nem compromissos.',
    },
    {
      q: 'Como funciona a aba Família e o orçamento partilhado?',
      a: 'Pode criar um grupo familiar e convidar membros por código. Todos podem registar despesas da casa, acompanhar o teto orçamental do mês, partilhar a lista de supermercado e usar a IA para planear refeições semanais.',
    },
    {
      q: 'Como é que o NEXO ajuda os Estudantes nas disciplinas e exames?',
      a: 'O NEXO inclui 26 mentores especializados por Inteligência Artificial (Matemática, Física, Programação, Línguas, Biologia e mais), simulador de exames com correção na hora, flashcards de memorização e calculadora de média final.',
    },
    {
      q: 'Como funciona a criação de cursos na aba Aprender?',
      a: 'Pode começar instantaneamente qualquer um dos 46 cursos completos de 10 módulos (0 tokens) ou escrever qualquer tema novo para a IA estruturar um currículo completo com aulas profundas e exercícios.',
    },
    {
      q: 'Funciona sem ligação à Internet (Offline)?',
      a: 'Sim! Graças à tecnologia PWA (Progressive Web App) com IndexedDB local, o NEXO funciona mesmo sem rede. As alterações são guardadas no dispositivo e sincronizadas automaticamente ao recuperar ligação.',
    },
    {
      q: 'Os meus dados e informações familiares estão seguros?',
      a: 'Absolutamente. Os seus dados são protegidos com encriptação AES-256 e isolamento rigoroso por linha (RLS) no Supabase. Não vendemos dados a terceiros nem mostramos anúncios.',
    },
  ];

  return (
    <section
      id="faq"
      className="py-20 md:py-28 bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 border-t border-zinc-200/80 dark:border-white/[0.07]"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal className="text-center space-y-3 mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            <HelpCircle size={13} />
            <span>Perguntas Frequentes</span>
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-white">
            Tem dúvidas? Nós respondemos.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            Tudo o que precisa de saber antes de começar a usar o NEXO.
          </p>
        </MotionReveal>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-[border-color,background-color,box-shadow] duration-200 overflow-hidden ${
                  isOpen
                    ? 'surface-card border-indigo-500/35 dark:border-indigo-400/35'
                    : 'bg-white/70 dark:bg-white/[0.02] border-zinc-200/80 dark:border-white/[0.07] hover:border-zinc-300 dark:hover:border-white/[0.14]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-zinc-950 dark:text-white cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-zinc-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-indigo-500' : ''
                    }`}
                    style={{ transitionTimingFunction: 'var(--ease-out-quint)' }}
                  />
                </button>

                <SmoothAccordion isOpen={isOpen}>
                  <div className="px-5 pb-4 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-zinc-200/60 dark:border-white/[0.06] pt-3">
                    <p>{faq.a}</p>
                  </div>
                </SmoothAccordion>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
