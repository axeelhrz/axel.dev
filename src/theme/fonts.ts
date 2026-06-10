import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

export const geistSans = GeistSans;
export const geistMono = GeistMono;

export const fontClassNames = `${GeistSans.variable} ${GeistMono.variable}`;

export const fontFamilies = {
  sans: "var(--font-geist-sans), system-ui, -apple-system, sans-serif",
  mono: "var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace",
} as const;
