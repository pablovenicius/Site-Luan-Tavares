"use client";

import { useEffect, useRef, type ReactNode } from "react";

const limita = (v: number) => Math.min(1, Math.max(0, v));
const suave = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Efeito de encaixe da referência (computador): a foto fica presa na tela e, conforme a pessoa rola,
 * sai do centro para a esquerda enquanto os blocos entram pela direita e se encaixam ao lado dela.
 * A foto aparece inteira, no formato 4:5, sem corte.
 */
export function EncaixeRolagem({ foto, blocos }: { foto: ReactNode; blocos: ReactNode[] }) {
  const trilho = useRef<HTMLDivElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const fotoRef = useRef<HTMLDivElement>(null);
  const blocoRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const t = trilho.current;
    const pc = palco.current;
    const f = fotoRef.current;
    if (!t || !pc || !f) return;
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const desenha = () => {
      raf = 0;
      const r = t.getBoundingClientRect();
      const hdr = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hdr")) || 64;
      const curso = r.height - (innerHeight - hdr);
      const p = parado ? 1 : limita((hdr - r.top) / (curso * 0.8));
      const sobra = pc.clientWidth - f.offsetWidth;
      f.style.transform = `translate3d(${(1 - suave(limita(p / 0.75))) * (sobra / 2)}px,0,0)`;
      blocoRefs.current.forEach((b, i) => {
        if (!b) return;
        const e = suave(limita((p - 0.18 - i * 0.16) / 0.6));
        b.style.transform = `translate3d(${(1 - e) * 105}%,0,0)`;
      });
    };
    const pede = () => {
      if (!raf) raf = requestAnimationFrame(desenha);
    };
    desenha();
    addEventListener("scroll", pede, { passive: true });
    addEventListener("resize", pede);
    return () => {
      removeEventListener("scroll", pede);
      removeEventListener("resize", pede);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={trilho} className="relative h-[210vh]">
      <div className="sticky top-[var(--hdr)] h-[calc(100svh-var(--hdr))] py-6">
        <div ref={palco} className="relative h-full w-full overflow-hidden">
          <div ref={fotoRef} className="absolute left-0 top-0 z-10 aspect-[4/5] h-full will-change-transform">
            {foto}
          </div>
          <div className="absolute bottom-0 right-0 top-0 flex flex-col gap-1 left-[calc((100svh-var(--hdr)-48px)*0.8+4px)]">
            {blocos.map((b, i) => (
              <div
                key={i}
                ref={(el) => {
                  blocoRefs.current[i] = el;
                }}
                className="flex flex-1 will-change-transform"
              >
                {b}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
