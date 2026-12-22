import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight, ShieldCheck, Lock, FileText, BookOpen } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { NexoLogo } from '../../../components/ui/NexoLogo';
import { useTranslation } from '../../../i18n';
import { MotionReveal } from '../../../components/motion';

export const FooterSection: React.FC = () => {
  const { user } = useAuth();
  const { t } = useTranslation();

  return (
    <footer className="bg-white dark:bg-[#0c0c0f] text-zinc-500 dark:text-zinc-400 border-t border-zinc-200/80 dark:border-white/[0.07]">
      {/* Final Editorial CTA Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <MotionReveal>
          <div className="relative overflow-hidden rounded-3xl p-8 sm:p-14 bg-zinc-950 dark:bg-[#111116] text-white border border-zinc-800 dark:border-white/[0.09] shadow-[0_24px_64px_-16px_rgba(9,9,11,0.3)] text-center space-y-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[260px] bg-indigo-500/20 rounded-full blur-[100px]"
            />

            <h2 className="relative z-10 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] max-w-2xl mx-auto text-white leading-tight">
              Pronto para organizar tudo{' '}
              <span className="font-editorial italic font-normal text-indigo-400">num só lugar?</span>
            </h2>

            <p className="relative z-10 text-sm sm:text-base text-zinc-400 max-w-xl mx-auto">
              {t('landing.heroSubtitle')}
            </p>

            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 max-w-md mx-auto">
              {user ? (
                <Link
                  to="/app"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-zinc-100 text-zinc-950 font-semibold text-sm press-tactile flex items-center justify-center gap-2"
                >
                  <span>{t('landing.navDashboard')}</span>
                  <ArrowRight size={16} />
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] press-tactile flex items-center justify-center gap-2 group"
                  >
                    <span>{t('landing.heroCtaStart')}</span>
                    <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform duration-150" />
                  </Link>

                  <Link
                    to="/login"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/[0.12] font-semibold text-sm press-tactile flex items-center justify-center gap-2"
                  >
                    <span>{t('landing.navLogin')}</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </MotionReveal>
      </div>

      {/* Footer Links & Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-8 border-t border-zinc-200/70 dark:border-white/[0.06] pt-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3 press-tactile">
            <NexoLogo variant="full" size="md" />
          </Link>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            <a href="#recursos" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
              {t('landing.navResources')}
            </a>
            <a href="#como-funciona" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
              {t('landing.navHowItWorks')}
            </a>
            <a href="#precos" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
              {t('landing.navPlans')}
            </a>
            <Link
              to="/manual"
              className="text-zinc-900 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-semibold transition-colors flex items-center gap-1"
            >
              <BookOpen size={13} />
              <span>{t('nav.manual')}</span>
            </Link>
            <Link to="/app/family" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
              {t('nav.family')}
            </Link>
            <Link to="/app/help" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
              {t('nav.help')}
            </Link>
            <Link
              to="/privacy"
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"
            >
              <ShieldCheck size={13} />
              <span>{t('legal.privacyTitle')}</span>
            </Link>
            <Link
              to="/terms"
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"
            >
              <FileText size={13} />
              <span>{t('legal.termsTitle')}</span>
            </Link>
          </div>
        </div>

        <div className="border-t border-zinc-200/60 dark:border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>NEXO · {t('common.onlineMode')}</span>
            </div>
            <span className="text-zinc-300 dark:text-zinc-700">·</span>
            <span className="flex items-center gap-1">
              <Lock size={12} className="text-emerald-500" /> SSL / AES-256
            </span>
          </div>
          <p>© {new Date().getFullYear()} NEXO. {t('landing.footerAllRightsReserved')}</p>
          <div className="flex items-center gap-1">
            <span>NEXO Hub</span>
            <Heart size={13} className="text-rose-500 inline fill-rose-500" />
          </div>
        </div>
      </div>
    </footer>
  );
};
