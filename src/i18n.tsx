import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { content, type Content, type SectionKey } from '@/content';

export type Lang = 'en' | 'ru' | 'kz';

export const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'kz', label: 'Қазақша', short: 'KZ' },
];

const STORAGE_KEY = 'portfolio-lang';

function isLang(value: string | null): value is Lang {
  return value === 'en' || value === 'ru' || value === 'kz';
}

function initialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(stored)) return stored;
  } catch {
    // storage unavailable — fall through to default
  }
  return 'en';
}

interface I18nValue {
  lang: Lang;
  t: Content;
  setLang: (lang: Lang) => void;
  sections: SectionKey[];
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.documentTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore write failures
    }
  }, [lang, t]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);

  const sections: SectionKey[] = ['home', 'about', 'projects', 'achievements', 'goals', 'contact'];

  return (
    <I18nContext.Provider value={{ lang, t, setLang, sections }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
