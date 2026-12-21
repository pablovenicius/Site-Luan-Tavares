import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Palavras } from "@/components/ui/Palavras";
import { Icon } from "@/components/icon-app";
import { LinkWa } from "@/components/ui/LinkWa";
import { cn } from "@/lib/cn";

type Cor = "lima" | "carbono" | "papel" | "branco";

const TEMA: Record<Cor, { fundo: string; texto: string; corpo: string; fio: string; cta: string }> = {
  lima: { fundo: "bg-lime", texto: "text-onlime", corpo: "text-onlime/80", fio: "border-onlime/25", cta: "bg-carbon text-[#F4F6F7] hover:bg-carbon-alt" },
  carbono: { fundo: "bg-carbon", texto: "text-[#F4F6F7]", corpo: "text-[#B9BEC4]", fio: "border-white/15", cta: "bg-lime text-onlime hover:bg-lime-soft" },
  papel: { fundo: "bg-ink-alt", texto: "text-fg", corpo: "text-fg-muted", fio: "border-fg/15", cta: "bg-carbon text-[#F4F6F7] hover:bg-carbon-alt" },
  branco: { fundo: "bg-ink", texto: "text-fg", corpo: "text-fg-muted", fio: "border-fg/15", cta: "bg-carbon text-[#F4F6F7] hover:bg-carbon-alt" },
};

/**
 * Capítulo em faixa de cor cheia, como os capítulos da referência: número e nome grandes à esquerda,
 * título, texto, lista com fios e uma barra de ação larga à direita. A faixa entra de baixo para cima.
 */
export function Capitulo({
  id,
  n,
  nome,
  titulo,
  texto,
  rotuloLista,
  lista,
  cta,
  midia,
  cor,
  children,
}: {
  id: string;
  n: string;
  nome: string;
  titulo: ReactNode;
  texto?: ReactNode;
  rotuloLista?: string;
  lista?: ReactNode[];
  cta?: { label: string; href: string; section: string };
  midia?: ReactNode;
  cor: Cor;
  children?: ReactNode;
}) {
  const t = TEMA[cor];
  return (
    <section id={id} className={cn("scroll-mt-[var(--hdr)]", t.texto)}>
      <Reveal variant="wipe" className={cn(t.fundo)}>
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pb-16 pt-5 md:px-8 md:pb-24 lg:grid-cols-2 lg:gap-16">
          <div className={cn("border-t border-current pt-4")}>
            <Palavras
              as="p"
              partes={[{ texto: n }, { texto: nome }]}
              className="font-display text-[56px] font-medium leading-[.92] tracking-[-0.04em] md:text-[88px] [&>.lt-pal]:flex [&>.lt-pal]:w-max"
            />
            {midia && <div className="mt-10 hidden overflow-hidden lg:block">{midia}</div>}
          </div>

          <div className="border-t border-current pt-4 lg:max-w-[600px]">
            {typeof titulo === "string" ? (
              <Palavras partes={[{ texto: titulo }]} className="font-display text-h3 font-medium md:text-h2" />
            ) : (
              <h2 className="font-display text-h3 font-medium md:text-h2">{titulo}</h2>
            )}
            {texto && <div className={cn("mt-5 max-w-[56ch] text-lead", t.corpo)}>{texto}</div>}

            {lista && (
              <>
                <p className="mb-1 mt-10 font-mono text-meta uppercase">{rotuloLista}</p>
                <ul className={cn("border-t", t.fio)}>
                  {lista.map((item, i) => (
                    <li key={i} className={cn("border-b py-3.5 text-body", t.fio)}>
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {children}

            {midia && <div className="mt-10 overflow-hidden lg:hidden">{midia}</div>}

            {cta && (
              <LinkWa
                href={cta.href}
                section={cta.section}
                className={cn(
                  "group mt-10 flex min-h-[64px] items-center justify-between gap-4 px-5 text-body font-semibold transition-colors",
                  t.cta
                )}
              >
                {cta.label}
                <Icon name="arrow" className="h-5 w-5 flex-none transition-transform duration-300 group-hover:translate-x-1" />
              </LinkWa>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
