import type { CSSProperties, ReactNode } from "react";

export type Parte = { texto: string; destaque?: boolean };

/** Divide o texto em palavras, cada uma dentro de uma máscara (span .lt-pal). */
export function palavras(partes: Parte[], inicio = 0) {
  let i = inicio;
  const out: ReactNode[] = [];
  partes.forEach((p, pi) => {
    const ws = p.texto.split(" ").filter(Boolean);
    ws.forEach((w, wi) => {
      const ultima = wi === ws.length - 1;
      out.push(
        <span key={`${pi}-${wi}`} className="lt-pal" style={{ "--i": i++ } as CSSProperties}>
          <span className={p.destaque ? "bg-lime px-1 text-onlime" : undefined}>
            {w}
            {p.destaque && !ultima ? "\u00a0" : ""}
          </span>
        </span>
      );
      if (!(p.destaque && !ultima)) out.push(" ");
    });
  });
  return out;
}

