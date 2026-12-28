import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Título, descrição, endereço oficial e dados de compartilhamento de uma página interna. */
export function metaPagina(caminho: string, title: string, description: string): Metadata {
  const images = [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.brand }];
  return {
    title,
    description,
    alternates: { canonical: caminho },
    openGraph: { type: "website", url: caminho, siteName: siteConfig.brand, locale: "pt_BR", title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
