import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Rótulo de seção no estilo da referência: fio de 1px por cima, texto mono pequeno. */
export function SectionLabel({ children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn("mb-8 border-t border-current pt-3 font-mono text-meta uppercase md:mb-12", className)}>{children}</p>
  );
}
