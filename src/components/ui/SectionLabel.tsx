import type { ReactNode } from "react";

/** Rótulo de seção igual ao do app: traço lima de 1px (32px) + texto lima 14px, caixa de frase. */
export function SectionLabel({ children }: { index?: string; children: ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-small font-medium text-lime">
      <span className="h-px w-8 bg-lime" />
      {children}
    </p>
  );
}
