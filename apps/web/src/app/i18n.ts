import { createContext, createElement, useContext, useEffect, useState, type ReactNode } from 'react';
import en from '../locales/en.json';
import ru from '../locales/ru.json';

export type Locale = 'en' | 'ru';
export type MessageKey = keyof typeof en;
const messages: Record<Locale, Record<MessageKey, string>> = { en, ru };
const KEY = 'math-academy.locale';

function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'en' || saved === 'ru') return saved;
  } catch { /* storage unavailable: use device language */ }
  return globalThis.navigator?.language?.startsWith('ru') ? 'ru' : 'en';
}

const Context = createContext<{ locale: Locale; setLocale: (l: Locale) => void } | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setState] = useState<Locale>(initialLocale);
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  const setLocale = (next: Locale) => {
    setState(next);
    try { localStorage.setItem(KEY, next); } catch { /* choice lasts this session */ }
  };
  return createElement(Context.Provider, { value: { locale, setLocale } }, children);
}

export function useI18n() {
  const context = useContext(Context);
  if (!context) throw new Error('I18nProvider is missing');
  return { ...context, t: (key: MessageKey) => messages[context.locale][key] };
}
