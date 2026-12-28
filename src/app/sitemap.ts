import type { MetadataRoute } from "next";
import { paginas, siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...paginas.map((p) => p.href)].map((caminho) => ({
    url: `${siteConfig.url}${caminho}`,
    lastModified: siteConfig.atualizadoEm,
  }));
}
