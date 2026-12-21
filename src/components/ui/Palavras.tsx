"use client";

import { useEffect, useRef } from "react";
import { palavras, type Parte } from "@/components/ui/palavras-partes";

/** Título que sobe palavra por palavra quando entra na tela (efeito da referência). */
export function Palavras({ partes, className, as: Tag = "h2" }: { partes: Parte[]; className?: string; as?: "h2" | "p" | "h3" }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        // também liga se a pessoa já passou dele rolando rápido
        if (e && (e.isIntersecting || e.boundingClientRect.bottom < 0)) {
          el.classList.add("on");
          io.disconnect();
        }
      },
      { threshold: [0, 0.2], rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`lt-revela ${className ?? ""}`}>
      {palavras(partes)}
    </Tag>
  );
}
