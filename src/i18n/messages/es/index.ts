import { siteEs } from "./site";
import { sectionsEs } from "./sections";

export const es = {
  ...siteEs,
  ...sectionsEs,
} as const;

export type Messages = typeof es;
