"use client";

import { useEffect, useRef } from "react";

/** Vídeo curto em loop: só carrega e toca quando está perto da tela; parado com "reduzir movimento". */
export function VideoLoop({ src, poster, rotulo, className }: { src: string; poster: string; rotulo: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) void el.play().catch(() => undefined);
        else el.pause();
      },
      { rootMargin: "150px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-label={rotulo} className={className} />;
}
