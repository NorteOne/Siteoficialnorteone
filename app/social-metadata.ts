import { siteConfig } from "@/lib/site-config";

export const socialLocale = {
  locale: siteConfig.locale,
  siteName: siteConfig.name,
} as const;

// The same institutional artwork is used across the public pages.
export const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Norte One. Soluções para empresas funcionarem melhor. Menos gargalos. Mais fôlego para crescer.",
} as const;
