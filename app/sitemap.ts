import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes = [
    "",
    "/solucoes",
    "/segmentos",
    "/como-trabalhamos",
    "/na-pratica",
    "/sobre",
    "/contato",
    "/politica-de-privacidade",
  ];

  const solutionRoutes = [
    "/solucoes/automacao-de-processos",
    "/solucoes/integracoes",
    "/solucoes/solucoes-sob-medida",
  ];

  // Only include a lastmod when we have a verified content-change date.
  return [...staticRoutes, ...solutionRoutes].map((path) => ({
    url: `${base}${path}`,
  }));
}
