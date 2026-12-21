import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icon-app";
import { cn } from "@/lib/cn";

/*
 * Componentes-ponte: as mesmas classes de luan-app/src/components/ui.tsx,
 * para o site e o app parecerem um produto só. Regras em luan-app/DESIGN.md (seção "Web" no fim).
 */

/** Botão/link no padrão do app: pílula lima (primário) ou contorno que acende no hover. */
export const btnClass = (variant: "primary" | "ghost" = "primary", size: "md" | "lg" = "lg") =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[color,background-color,border-color,transform] duration-200 active:translate-y-px",
    size === "lg" ? "min-h-[56px] px-8 text-base" : "min-h-[48px] px-6 text-body",
    variant === "primary" ? "bg-lime text-onlime hover:bg-lime-soft" : "border border-fg/25 text-fg hover:border-fg",
  );

/** Ênfase do título: só a cor lima, sem itálico. Uma por título. */
export const Em = ({ children }: { children: ReactNode }) => <span className="bg-lime box-decoration-clone px-1 text-onlime">{children}</span>;

/** Título de seção do app (H2 com traço lima curto). */
export const H2 = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h2 className={cn("flex items-center gap-3 font-display text-title font-medium text-fg", className)}>
    <span className="h-px w-6 bg-lime-ink" />
    {children}
  </h2>
);

/** Lista com divisórias, no lugar de uma pilha de cartões. */
export const List = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("divide-y divide-fg/10 border-y border-fg/10", className)}>{children}</div>
);

/** Linha de lista: ícone de traço (sem caixa), título, descrição, seta opcional. */
export function ListRow({
  icon,
  title,
  desc,
  right,
  chevron = false,
}: {
  icon?: IconName;
  title: ReactNode;
  desc?: ReactNode;
  right?: ReactNode;
  chevron?: boolean;
}) {
  return (
    <div className="group flex min-h-[60px] items-center gap-3.5 py-3">
      {icon && <Icon name={icon} className="h-5 w-5 flex-none text-subtle transition-colors group-hover:text-lime-ink" />}
      <div className="min-w-0 flex-1">
        <div className="text-body font-semibold leading-snug text-fg">{title}</div>
        {desc && <div className="mt-0.5 text-small leading-snug text-subtle">{desc}</div>}
      </div>
      {right}
      {chevron && <Icon name="chevron" className="h-4 w-4 flex-none text-faint transition-colors group-hover:text-lime-ink" />}
    </div>
  );
}

/** Cartão do app: ink-card, borda sutil; destaque = borda lima/40. Sem sombra. */
export function Card({ children, className, featured = false }: { children: ReactNode; className?: string; featured?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-card border bg-ink-card p-4 transition-colors duration-300 sm:p-6",
        featured ? "border-lime-ink/50" : "border-fg/10 hover:border-fg/25",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Número como herói (Caderno de treino): rótulo mono pequeno + número grande. */
export function Numero({ label, value, unit }: { label: string; value: ReactNode; unit?: string }) {
  return (
    <div>
      <div className="text-small text-subtle">{label}</div>
      <div className="mt-1 font-mono text-h3 leading-none text-fg [font-variant-numeric:tabular-nums]">
        {value}
        {unit && <span className="ml-0.5 text-body text-subtle">{unit}</span>}
      </div>
    </div>
  );
}

/** Etiqueta curta (ex.: "Foco principal"): mono 12px, fundo lima, caixa de frase. */
export const Selo = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex rounded-full bg-lime px-2.5 py-1 font-mono text-meta text-onlime">{children}</span>
);
