import type { Locale } from "@/i18n/config";
import { es } from "./es";
import { en } from "./en";

export type Messages = typeof es;

export const messages: Record<Locale, Messages> = {
  es,
  en: en as unknown as Messages,
};
