"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Encolhe o conteúdo (por escala) para caber no espaço disponível, sem mudar o desenho dele.
 * Usado no celular do app: no smartphone o painel é estreito, igual ao do computador.
 */
export function Encaixe({ children }: { children: ReactNode }) {
  const fora = useRef<HTMLDivElement>(null);
  const dentro = useRef<HTMLDivElement>(null);
  const [m, setM] = useState({ s: 1, medido: false });

  useEffect(() => {
    const a = fora.current;
    const b = dentro.current;
    if (!a || !b) return;
    const medir = () => {
      const w = b.offsetWidth;
      const h = b.offsetHeight;
      if (!w || !h) return;
      const s = Math.min(1, a.clientWidth / w, a.clientHeight / h);
      setM({ s, medido: true });
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(a);
    ro.observe(b);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={fora} className="relative h-full w-full overflow-hidden">
      <div
        ref={dentro}
        style={{ transform: `translate(-50%, -50%) scale(${m.medido ? m.s : "var(--app-s, 1)"})` }}
        className="absolute left-1/2 top-1/2 w-[264px]"
      >
        {children}
      </div>
    </div>
  );
}
