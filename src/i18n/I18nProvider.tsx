"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  defaultLocale,
  LOCALE_STORAGE_KEY,
  type Locale,
  locales,
} from "@/i18n/config";
import { messages, type Messages } from "@/i18n/messages";
import {
  getBudgetOptions,
  getExperiences,
  getMetrics,
  getNavLinks,
  getProcessSteps,
  getProjects,
  getServices,
  getTechCategories,
} from "@/i18n/builders";

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Messages;
  navLinks: ReturnType<typeof getNavLinks>;
  projects: ReturnType<typeof getProjects>;
  experiences: ReturnType<typeof getExperiences>;
  metrics: ReturnType<typeof getMetrics>;
  services: ReturnType<typeof getServices>;
  techCategories: ReturnType<typeof getTechCategories>;
  processSteps: ReturnType<typeof getProcessSteps>;
  budgetOptions: ReturnType<typeof getBudgetOptions>;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored && isLocale(stored)) {
      setLocaleState(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = messages[locale].meta.title;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    localStorage.setItem(LOCALE_STORAGE_KEY, next);
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t: messages[locale],
      navLinks: getNavLinks(locale),
      projects: getProjects(locale),
      experiences: getExperiences(locale),
      metrics: getMetrics(locale),
      services: getServices(locale),
      techCategories: getTechCategories(locale),
      processSteps: getProcessSteps(locale),
      budgetOptions: getBudgetOptions(locale),
    }),
    [locale, setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return ctx;
}
