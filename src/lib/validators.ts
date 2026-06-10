import { z } from "zod";
import type { Locale } from "@/i18n/config";
import { messages } from "@/i18n/messages";

export function getContactFormSchema(locale: Locale) {
  const v = messages[locale].validation;

  return z.object({
    name: z.string().min(2, v.nameMin).max(100),
    company: z.string().min(1, v.companyRequired).max(100),
    email: z.email(v.emailInvalid),
    budget: z.string().min(1, v.budgetRequired),
    message: z.string().min(10, v.messageMin).max(2000),
  });
}

export type ContactFormInput = z.infer<ReturnType<typeof getContactFormSchema>>;

/** @deprecated Use getContactFormSchema(locale) */
export const contactFormSchema = getContactFormSchema("es");
