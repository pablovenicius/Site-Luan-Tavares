"use client";

import type { AnchorHTMLAttributes } from "react";
import { trackWhatsAppClick } from "@/lib/analytics";

/** Link para o WhatsApp com qualquer visual, que registra o clique como o WhatsAppButton. */
export function LinkWa({ section, ...p }: AnchorHTMLAttributes<HTMLAnchorElement> & { section: string }) {
  return <a target="_blank" rel="noopener" data-wa={section} {...p} onClick={() => trackWhatsAppClick(section)} />;
}
