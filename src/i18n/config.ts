export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";
export const LOCALE_STORAGE_KEY = "axel-dev-locale";

export const localeLabels: Record<Locale, string> = {
  es: "ES",
  en: "EN",
};
