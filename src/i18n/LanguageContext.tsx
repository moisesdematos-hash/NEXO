import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { SupportedLanguage, TranslationsSchema } from './types';
import { pt } from './locales/pt';
import { en } from './locales/en';
import { es } from './locales/es';
import { fr } from './locales/fr';

const translations: Record<SupportedLanguage, TranslationsSchema> = {
  pt,
  en,
  es,
  fr,
};

const localeMap: Record<SupportedLanguage, string> = {
  pt: 'pt-PT',
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
};

export interface LanguageContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (path: string, params?: Record<string, string | number>) => string;
  formatDate: (date: Date | string | number, options?: Intl.DateTimeFormatOptions) => string;
  formatNumber: (value: number, options?: Intl.NumberFormatOptions) => string;
  formatCurrency: (value: number, currency?: string) => string;
  formatRelativeTime: (date: Date | string | number) => string;
  currentLocale: string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'nexo_language';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<SupportedLanguage>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as SupportedLanguage;
      if (stored && ['pt', 'en', 'es', 'fr'].includes(stored)) {
        return stored;
      }
      if (typeof navigator !== 'undefined' && navigator.language) {
        const navLang = navigator.language.toLowerCase();
        if (navLang.startsWith('en')) return 'en';
        if (navLang.startsWith('es')) return 'es';
        if (navLang.startsWith('fr')) return 'fr';
        if (navLang.startsWith('pt')) return 'pt';
      }
    } catch {
      // ignore
    }
    return 'pt';
  });

  const setLanguage = useCallback((lang: SupportedLanguage) => {
    if (['pt', 'en', 'es', 'fr'].includes(lang)) {
      setLanguageState(lang);
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // ignore
      }
      if (typeof document !== 'undefined') {
        document.documentElement.lang = lang;
      }
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  const t = useCallback(
    (path: string, params?: Record<string, string | number>): string => {
      const keys = path.split('.');
      let currentVal: any = translations[language];
      let fallbackVal: any = translations.pt;

      for (const key of keys) {
        currentVal = currentVal?.[key];
        fallbackVal = fallbackVal?.[key];
      }

      let result = typeof currentVal === 'string' ? currentVal : typeof fallbackVal === 'string' ? fallbackVal : path;

      if (params && typeof result === 'string') {
        Object.entries(params).forEach(([paramKey, paramValue]) => {
          result = result.replace(new RegExp(`{{\\s*${paramKey}\\s*}}`, 'g'), String(paramValue));
          result = result.replace(new RegExp(`{\\s*${paramKey}\\s*}`, 'g'), String(paramValue));
        });
      }

      return result;
    },
    [language]
  );

  const currentLocale = useMemo(() => localeMap[language] || 'pt-PT', [language]);

  const formatDate = useCallback(
    (date: Date | string | number, options?: Intl.DateTimeFormatOptions): string => {
      try {
        const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
        if (isNaN(d.getTime())) return String(date);
        return new Intl.DateTimeFormat(currentLocale, options || { dateStyle: 'medium' }).format(d);
      } catch {
        return String(date);
      }
    },
    [currentLocale]
  );

  const formatNumber = useCallback(
    (value: number, options?: Intl.NumberFormatOptions): string => {
      try {
        return new Intl.NumberFormat(currentLocale, options).format(value);
      } catch {
        return String(value);
      }
    },
    [currentLocale]
  );

  const formatCurrency = useCallback(
    (value: number, currency: string = 'EUR'): string => {
      try {
        return new Intl.NumberFormat(currentLocale, {
          style: 'currency',
          currency: currency || 'EUR',
        }).format(value);
      } catch {
        return `${value.toFixed(2)} ${currency}`;
      }
    },
    [currentLocale]
  );

  const formatRelativeTime = useCallback(
    (date: Date | string | number): string => {
      try {
        const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
        const now = new Date();
        const diffInSeconds = Math.round((d.getTime() - now.getTime()) / 1000);
        const rtf = new Intl.RelativeTimeFormat(currentLocale, { numeric: 'auto' });

        if (Math.abs(diffInSeconds) < 60) return rtf.format(diffInSeconds, 'second');
        const diffInMinutes = Math.round(diffInSeconds / 60);
        if (Math.abs(diffInMinutes) < 60) return rtf.format(diffInMinutes, 'minute');
        const diffInHours = Math.round(diffInMinutes / 60);
        if (Math.abs(diffInHours) < 24) return rtf.format(diffInHours, 'hour');
        const diffInDays = Math.round(diffInHours / 24);
        if (Math.abs(diffInDays) < 30) return rtf.format(diffInDays, 'day');
        const diffInMonths = Math.round(diffInDays / 30);
        if (Math.abs(diffInMonths) < 12) return rtf.format(diffInMonths, 'month');
        const diffInYears = Math.round(diffInDays / 365);
        return rtf.format(diffInYears, 'year');
      } catch {
        return formatDate(date);
      }
    },
    [currentLocale, formatDate]
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t,
      formatDate,
      formatNumber,
      formatCurrency,
      formatRelativeTime,
      currentLocale,
    }),
    [language, setLanguage, t, formatDate, formatNumber, formatCurrency, formatRelativeTime, currentLocale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const useTranslation = useLanguage;
