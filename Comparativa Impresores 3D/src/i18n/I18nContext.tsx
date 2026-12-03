import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Locale } from '../types/printer';
import { TRANSLATIONS } from './translations';
import type { TranslationKey } from './translations';

const LANG_KEY = 'fdm2026_lang_v1';

function isLocale(value: string | null): value is Locale {
  return value === 'es' || value === 'ca' || value === 'en';
}

function getInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return 'es';
}

export interface I18nContextValue {
  lang: Locale;
  setLang: (lang: Locale) => void;
  t: (key: TranslationKey) => string;
  loc: <T>(obj: Record<Locale, T>) => T;
  fmtEur: (n: number) => string;
  fmtDec: (val: number) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>(getInitialLocale);

  const setLang = useCallback((next: Locale) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].pageTitle;
  }, [lang]);

  const t = useCallback((key: TranslationKey): string => TRANSLATIONS[lang][key], [lang]);

  const loc = useCallback(<T,>(obj: Record<Locale, T>): T => obj[lang], [lang]);

  const fmtEur = useCallback(
    (n: number): string =>
      lang === 'en' ? `€${n.toLocaleString('en-US')}` : `${n.toLocaleString('es-ES')} €`,
    [lang],
  );

  const fmtDec = useCallback(
    (val: number): string => (lang === 'en' ? val.toFixed(1) : val.toFixed(1).replace('.', ',')),
    [lang],
  );

  const value = useMemo<I18nContextValue>(
    () => ({ lang, setLang, t, loc, fmtEur, fmtDec }),
    [lang, setLang, t, loc, fmtEur, fmtDec],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
