import { siteEn } from "./site";
import { sectionsEn } from "./sections";

export const en = {
  ...siteEn,
  ...sectionsEn,
} as const;
