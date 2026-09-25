import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon, Sparkles, Type, Menu, X, LogIn, UserCheck, ArrowRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { useAuth } from '../../context/AuthContext';
import { useTranslation, LanguageSelector } from '../../i18n';
import { NexoLogo } from '../ui/NexoLogo';

export const HeaderNav: React.FC = () => {
  const { theme, toggleTheme, isSimpleMode, toggleSimpleMode } = useTheme();
  const { increaseFontScale, resetFontScale } = useAccessibility();
  const { user, signOut } = useAuth();
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-white/85 dark:bg-slate-900/85 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-2" aria-label="NEXO">
          <NexoLogo variant="full" size="md" />
        </Link>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <button
            onClick={() => scrollToSection('recursos')}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-1 cursor-pointer"
          >
            {t('landing.navResources')}
          </button>
          <button
            onClick={() => scrollToSection('como-funciona')}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-1 cursor-pointer"
          >
            {t('landing.navHowItWorks')}
          </button>
          <button
            onClick={() => scrollToSection('testemunhos')}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-1 cursor-pointer"
          >
            {t('landing.navTestimonials')}
          </button>
          <button
            onClick={() => scrollToSection('precos')}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-1 flex items-center gap-1 cursor-pointer"
          >
            <span>{t('landing.navPlans')}</span>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold px-1.5 py-0.5 rounded-full border border-emerald-500/20">
              {t('common.free')}
            </span>
          </button>
          <button
            onClick={() => scrollToSection('calculadora')}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-1 cursor-pointer"
          >
            {t('landing.navRoiCalculator')}
          </button>
          <button
            onClick={() => scrollToSection('faq')}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-1 cursor-pointer"
          >
            {t('landing.navFaq')}
          </button>
        </nav>

        {/* Desktop Controls & Actions */}
        <div className="hidden md:flex items-center gap-3">
          {/* Language Selector */}
          <LanguageSelector variant="compact" />

          {/* Accessibility & Theme Toggles */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/90 p-1 rounded-xl border border-slate-200 dark:border-slate-700/60">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title={theme === 'dark' ? t('common.lightMode') : t('common.darkMode')}
              aria-label={t('common.darkMode')}
            >
              {theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-700" />}
            </button>

            <button
              onClick={toggleSimpleMode}
              className={`p-2 rounded-lg transition-colors flex items-center gap-1 text-xs font-semibold cursor-pointer ${
                isSimpleMode
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700'
              }`}
              title={t('common.simpleMode')}
              aria-label={t('common.simpleMode')}
            >
              <Sparkles size={16} />
              <span className="hidden xl:inline">{t('common.simpleMode')}</span>
            </button>

            <button
              onClick={increaseFontScale}
              onDoubleClick={resetFontScale}
              className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title={t('common.increaseFont')}
              aria-label={t('common.increaseFont')}
            >
              <Type size={18} />
            </button>
          </div>

          {/* Auth Action Buttons */}
          {user ? (
            <div className="flex items-center gap-2">
              <Link
                to="/app"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium text-sm shadow-md shadow-blue-500/20 transition-all flex items-center gap-2"
              >
                <UserCheck size={18} />
                <span>{t('landing.navDashboard')}</span>
              </Link>
              <button
                onClick={() => signOut()}
                className="px-3 py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium transition-colors cursor-pointer"
              >
                {t('common.logout')}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-sm transition-colors flex items-center gap-1.5"
              >
                <LogIn size={16} />
                <span>{t('landing.navLogin')}</span>
              </Link>

              <Link
                to="/register"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-sm shadow-md shadow-indigo-500/25 transition-all flex items-center gap-1 group"
              >
                <span>{t('landing.navGetStarted')}</span>
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2">
          <LanguageSelector variant="compact" />
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-700 dark:text-slate-200"
            aria-label={t('common.darkMode')}
          >
            {theme === 'dark' ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-4 pb-6 space-y-4 shadow-xl">
          <nav className="flex flex-col gap-2 font-medium text-slate-700 dark:text-slate-200 text-sm">
            <button
              onClick={() => scrollToSection('recursos')}
              className="text-left py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {t('landing.navResources')}
            </button>
            <button
              onClick={() => scrollToSection('como-funciona')}
              className="text-left py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {t('landing.navHowItWorks')}
            </button>
            <button
              onClick={() => scrollToSection('testemunhos')}
              className="text-left py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {t('landing.navTestimonials')}
            </button>
            <button
              onClick={() => scrollToSection('precos')}
              className="text-left py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between"
            >
              <span>{t('landing.navPlans')}</span>
              <span className="text-xs bg-emerald-500/10 text-emerald-500 font-bold px-2 py-0.5 rounded-full">
                {t('common.free')}
              </span>
            </button>
            <button
              onClick={() => scrollToSection('calculadora')}
              className="text-left py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {t('landing.navRoiCalculator')}
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-left py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {t('landing.navFaq')}
            </button>
          </nav>

          <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-800 p-2.5 rounded-xl">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{t('common.simpleMode')}:</span>
            <div className="flex gap-2">
              <button
                onClick={toggleSimpleMode}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  isSimpleMode ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-700'
                }`}
              >
                {t('common.simpleMode')}
              </button>
              <button
                onClick={increaseFontScale}
                className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-200 dark:bg-slate-700"
              >
                +A
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            {user ? (
              <>
                <Link
                  to="/app"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium text-base shadow"
                >
                  {t('landing.navDashboard')}
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium cursor-pointer"
                >
                  {t('common.logout')}
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-medium text-base shadow"
                >
                  {t('landing.navGetStarted')}
                </Link>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium text-base hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  {t('landing.navLogin')}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

