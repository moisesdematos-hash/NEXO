import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Sparkles, Type, Menu, X, LogIn, UserCheck, ArrowRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { useAuth } from '../../context/AuthContext';
import { useTranslation, LanguageSelector } from '../../i18n';
import { NexoLogo } from '../ui/NexoLogo';
import { EASE_OUT_QUINT } from '../motion/motionTokens';

export const HeaderNav: React.FC = () => {
  const { theme, toggleTheme, isSimpleMode, toggleSimpleMode } = useTheme();
  const { increaseFontScale, resetFontScale } = useAccessibility();
  const { user, signOut } = useAuth();
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? 'backdrop-blur-xl bg-white/85 dark:bg-[#09090b]/85 border-b border-zinc-200/80 dark:border-white/[0.08] shadow-[0_1px_12px_rgba(0,0,0,0.04)] dark:shadow-[0_1px_16px_rgba(0,0,0,0.45)]'
          : 'backdrop-blur-md bg-[#fafafa]/70 dark:bg-[#09090b]/70 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-2 press-tactile" aria-label="NEXO">
          <NexoLogo variant="full" size="md" />
        </Link>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 text-[13px] font-medium text-zinc-600 dark:text-zinc-400">
          {[
            { id: 'recursos', label: t('landing.navResources') },
            { id: 'como-funciona', label: t('landing.navHowItWorks') },
            { id: 'testemunhos', label: t('landing.navTestimonials') },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="px-3 py-1.5 rounded-lg hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-900/[0.04] dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollToSection('precos')}
            className="px-3 py-1.5 rounded-lg hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-900/[0.04] dark:hover:bg-white/[0.06] transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span>{t('landing.navPlans')}</span>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold px-1.5 py-0.5 rounded-full border border-emerald-500/20">
              {t('common.free')}
            </span>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('calculadora')}
            className="px-3 py-1.5 rounded-lg hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-900/[0.04] dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            {t('landing.navRoiCalculator')}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('faq')}
            className="px-3 py-1.5 rounded-lg hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-900/[0.04] dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            {t('landing.navFaq')}
          </button>
        </nav>

        {/* Desktop Controls & Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <LanguageSelector variant="compact" />

          {/* Accessibility & Theme Toggles */}
          <div className="flex items-center gap-0.5 bg-zinc-100/90 dark:bg-white/[0.05] p-1 rounded-xl border border-zinc-200/80 dark:border-white/[0.08]">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-1.5 rounded-lg text-zinc-700 dark:text-zinc-200 hover:bg-white dark:hover:bg-white/[0.08] press-tactile cursor-pointer"
              title={theme === 'dark' ? t('common.lightMode') : t('common.darkMode')}
              aria-label={t('common.darkMode')}
            >
              {theme === 'dark' ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-zinc-700" />}
            </button>

            <button
              type="button"
              onClick={toggleSimpleMode}
              className={`p-1.5 rounded-lg press-tactile flex items-center gap-1 text-xs font-semibold cursor-pointer ${
                isSimpleMode
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-zinc-700 dark:text-zinc-200 hover:bg-white dark:hover:bg-white/[0.08]'
              }`}
              title={t('common.simpleMode')}
              aria-label={t('common.simpleMode')}
            >
              <Sparkles size={15} />
              <span className="hidden xl:inline">{t('common.simpleMode')}</span>
            </button>

            <button
              type="button"
              onClick={increaseFontScale}
              onDoubleClick={resetFontScale}
              className="p-1.5 rounded-lg text-zinc-700 dark:text-zinc-200 hover:bg-white dark:hover:bg-white/[0.08] press-tactile cursor-pointer"
              title={t('common.increaseFont')}
              aria-label={t('common.increaseFont')}
            >
              <Type size={16} />
            </button>
          </div>

          {/* Auth Action Buttons */}
          {user ? (
            <div className="flex items-center gap-2">
              <Link
                to="/app"
                className="px-4 py-2 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-100 font-semibold text-xs sm:text-sm shadow-xs press-tactile flex items-center gap-2"
              >
                <UserCheck size={16} />
                <span>{t('landing.navDashboard')}</span>
              </Link>
              <button
                type="button"
                onClick={() => signOut()}
                className="px-3 py-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.06] text-xs sm:text-sm font-medium press-tactile cursor-pointer"
              >
                {t('common.logout')}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3.5 py-2 rounded-xl text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.06] font-semibold text-xs sm:text-sm press-tactile flex items-center gap-1.5"
              >
                <LogIn size={15} />
                <span>{t('landing.navLogin')}</span>
              </Link>

              <Link
                to="/register"
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_1px_2px_rgba(0,0,0,0.16)] border border-indigo-500/40 press-tactile flex items-center gap-1.5 group"
              >
                <span>{t('landing.navGetStarted')}</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform duration-150" />
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2">
          <LanguageSelector variant="compact" />
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-200 press-tactile"
            aria-label={t('common.darkMode')}
          >
            {theme === 'dark' ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-200 press-tactile"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
            className="md:hidden overflow-hidden border-t border-zinc-200/80 dark:border-white/[0.08] bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-2">
              {[
                { id: 'recursos', label: t('landing.navResources') },
                { id: 'como-funciona', label: t('landing.navHowItWorks') },
                { id: 'testemunhos', label: t('landing.navTestimonials') },
                { id: 'precos', label: t('landing.navPlans') },
                { id: 'calculadora', label: t('landing.navRoiCalculator') },
                { id: 'faq', label: t('landing.navFaq') },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.06]"
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-3 border-t border-zinc-200/70 dark:border-white/[0.08] flex flex-col gap-2">
                {user ? (
                  <Link
                    to="/app"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm text-center"
                  >
                    {t('landing.navDashboard')}
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full py-2.5 rounded-xl border border-zinc-200 dark:border-white/[0.1] text-zinc-800 dark:text-zinc-200 font-semibold text-sm text-center"
                    >
                      {t('landing.navLogin')}
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm text-center"
                    >
                      {t('landing.navGetStarted')}
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
