"use client";

import type { ReactNode } from "react";
import { IconWhatsApp, IconArrow } from "@/components/icons";
import { trackWhatsAppClick } from "@/lib/analytics";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  /** Seção de origem do clique (analytics). */
  section: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "branco" | "preto";
  size?: "md" | "lg";
  icon?: boolean;
  arrow?: boolean;
  /** Círculo só com o ícone (o texto fica só para leitores de tela). */
  iconOnly?: boolean;
  className?: string;
};

const base =
  "group relative inline-flex items-center justify-center gap-2.5 cartaz-sm transition-[color,background-color,border-color,transform] duration-200 active:translate-y-px";

const variants = {
  solid:
    "bg-lime text-onlime hover:bg-lime-soft",
  outline: "border border-fg text-fg hover:bg-fg hover:text-ink",
  branco: "bg-ink text-fg hover:bg-white",
  preto: "bg-carbon text-ink hover:bg-carbon-alt",
};
const sizes = { md: "min-h-12 px-5 text-[13px]", lg: "min-h-14 px-6 text-small" };

export function WhatsAppButton({
  href,
  section,
  children,
  variant = "solid",
  size = "md",
  icon = true,
  arrow = false,
  iconOnly = false,
  className,
}: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      data-wa={section}
      onClick={() => trackWhatsAppClick(section)}
      className={cn(base, variants[variant], iconOnly ? "h-12 w-12 flex-none" : sizes[size], className)}
    >
      {iconOnly ? (
        <>
          <IconWhatsApp className="relative block h-6 w-6" />
          <span className="sr-only">{children}</span>
        </>
      ) : (
        <>
          {icon && <IconWhatsApp className="relative h-5 w-5 flex-none" />}
          <span className="relative">{children}</span>
        </>
      )}
      {arrow && (
        <IconArrow className="relative h-4 w-4 flex-none transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </a>
  );
}
