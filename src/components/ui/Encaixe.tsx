"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Encolhe o conteúdo (por escala) para caber no espaço disponível, sem mudar o desenho dele.
 * Usado no celular do app: no smartphone o painel é estreito, igual ao do computador.
 */
export function Encaixe({ children }: { children: ReactNode }) {
  const fora = useRef<HTMLDivElement>(null);
  const dentro = useRef<HTMLDivElement>(null);
  const [m, setM] = useState({ s: 1, topo: 0, medido: false });

  useEffect(() => {
    const a = fora.current;
    const b = dentro.current;
    if (!a || !b) return;
    const medir = () => {
      const w = b.offsetWidth;
      const h = b.offsetHeight;
      if (!w || !h) return;
      // encolhe para caber e também amplia (até 1,7x) para ocupar o painel sem sobrar verde
      const s = Math.min(1.7, (a.clientWidth - 8) / w, (a.clientHeight - 8) / h);
      setM({ s, topo: Math.max(4, (a.clientHeight - h * s) * 0.35), medido: true });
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
        style={{
          top: m.medido ? m.topo : undefined,
          transform: `translateX(-50%) scale(${m.medido ? m.s : "var(--app-s, 1)"})`,
          transformOrigin: "top center",
        }}
        className="absolute left-1/2 top-[3%] w-[264px]"
      >
        {children}
      </div>
    </div>
  );
}
