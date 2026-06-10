import type { Locale } from "@/i18n/config";
import { messages } from "@/i18n/messages";

export function getApiMessages(locale: Locale) {
  return messages[locale].api;
}
