"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { Icon } from "@/components/icon-app";
import { Palavras } from "@/components/ui/Palavras";

/** Tamanho real de cada foto: elas aparecem inteiras, sem cortar corpo nem rosto. */
const TAMANHO: Record<string, [number, number]> = {
  "/images/galeria/time-alunos.jpg": [960, 1200],
  "/images/galeria/alunos-academia.jpg": [720, 960],
  "/images/galeria/alunas-selfie.jpg": [720, 960],
  "/images/galeria/luan-aluna-cadeira.jpg": [589, 785],
  "/images/galeria/luan-supino-inclinado.jpg": [1000, 1333],
  "/images/galeria/luan-triceps-polia.jpg": [1000, 1333],
};

/** Carrossel de fotos que passa para o lado, com barra de progresso e setas. */
export function Galeria() {
  const trilho = useRef<HTMLUListElement>(null);
  const [p, setP] = useState({ pos: 0, parte: 0.3 });

  const medir = useCallback(() => {
    const el = trilho.current;
    if (!el) return;
    const resto = el.scrollWidth - el.clientWidth;
    setP({ pos: resto > 0 ? el.scrollLeft / resto : 0, parte: Math.min(1, el.clientWidth / el.scrollWidth) });
  }, []);

  useEffect(() => {
    medir();
    addEventListener("resize", medir);
    return () => removeEventListener("resize", medir);
  }, [medir]);

  const andar = (lado: 1 | -1) => {
    const el = trilho.current;
    const item = el?.querySelector("li");
    if (el && item) el.scrollBy({ left: lado * (item.clientWidth + 16), behavior: "smooth" });
  };

  const seta = "grid h-12 w-12 place-items-center border border-fg transition-colors enabled:hover:bg-fg enabled:hover:text-ink disabled:opacity-30";

  return (
    <section id="fotos" className="py-9 text-fg md:py-14 lg:py-20">
      <div className="flex items-end justify-between gap-4 px-5 lg:px-[max(32px,calc((100vw-1400px)/2))]">
        <Palavras partes={[{ texto: "Quem treina comigo" }]} className="cartaz text-[clamp(24px,6.9vw,30px)] md:text-[52px] lg:text-[clamp(36px,4.2vw,72px)]" />
        <div className="hidden flex-none gap-2 sm:flex">
          <button type="button" aria-label="Foto anterior" onClick={() => andar(-1)} disabled={p.pos <= 0.01} className={seta}>
            <Icon name="arrow" className="h-5 w-5 rotate-180" />
          </button>
          <button type="button" aria-label="Próxima foto" onClick={() => andar(1)} disabled={p.pos >= 0.99} className={seta}>
            <Icon name="arrow" className="h-5 w-5" />
          </button>
        </div>
      </div>
      <ul
        ref={trilho}
        onScroll={medir}
        tabIndex={0}
        aria-label="Fotos do Luan com alunos"
        className="mt-4 flex snap-x md:mt-7 snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] lg:scroll-px-[max(32px,calc((100vw-1400px)/2))] lg:px-[max(32px,calc((100vw-1400px)/2))] [&::-webkit-scrollbar]:hidden"
      >
        {siteConfig.photos.galeria.map((f) => {
          const [w, h] = TAMANHO[f.src] ?? [1000, 1250];
          return (
            <li key={f.src} className="w-max flex-none snap-start">
              <Image src={f.src} alt={f.alt} width={w} height={h} sizes="(min-width: 1024px) 420px, 78vw" className="h-[84vw] md:h-[440px] w-auto lg:h-[540px]" />
              {f.legenda && <p className="mt-2 text-small font-semibold">{f.legenda}</p>}
            </li>
          );
        })}
      </ul>
      <div className="mt-3 px-5 md:mt-5 lg:px-[max(32px,calc((100vw-1400px)/2))]">
        <div aria-hidden="true" className="h-[3px] w-full max-w-[280px] bg-fg/15">
          <div className="h-full bg-fg" style={{ width: `${p.parte * 100}%`, transform: `translateX(${(p.pos * (1 - p.parte) * 100) / p.parte}%)` }} />
        </div>
      </div>
    </section>
  );
}
