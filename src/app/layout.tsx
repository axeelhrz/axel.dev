import type { Metadata } from "next";
import ThemeRegistry from "@/theme/ThemeRegistry";
import { fontClassNames, geistSans } from "@/theme/fonts";
import { siteConfig } from "@/data/site";
import { es } from "@/i18n/messages/es";
import { getJsonLd } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: es.meta.title,
    template: `%s | ${siteConfig.logo}`,
  },
  description: es.meta.description,
  keywords: [
    "Full Stack Developer",
    "SaaS",
    "Desarrollo web",
    "Uruguay",
    "Next.js",
    "TypeScript",
    "Firebase",
    "Automatización",
    "IA",
    "Sistemas empresariales",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "es_UY",
    url: siteConfig.url,
    siteName: siteConfig.logo,
    title: es.meta.ogTitle,
    description: es.meta.description,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.logo} — Portfolio de ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: es.meta.title,
    description: es.meta.description,
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getJsonLd();

  return (
    <html lang="es" className={fontClassNames}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={geistSans.className}>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
