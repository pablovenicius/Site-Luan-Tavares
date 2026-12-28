"use client";

import { useEffect, useRef, useState } from "react";

type Modo = "desktop" | "mobile";

const VIDEOS: Record<Modo, string> = {
  desktop: "/videos/abertura-computador.mp4",
  mobile: "/videos/abertura-celular.mp4",
};

/**
 * Vídeo de fundo da primeira tela: cortes rápidos do Luan treinando e com alunos, em loop e sem áudio.
 * Montado por docs/video/montar.py.
 * - Mostra primeiro a imagem de capa (carrega rápido e serve de reserva).
 * - Não carrega o vídeo com "reduzir movimento" ou economia de dados.
 * - Pausa quando a primeira tela sai da vista, para poupar bateria.
 * Arquivos em public/videos: abertura-computador.mp4/.webp e abertura-celular.mp4/.webp
 */
export function HeroVideo() {
  const [modo, setModo] = useState<Modo | null>(null);
  const [rodando, setRodando] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conexao = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reduzir || conexao?.saveData) return;
    // computador: vídeo deitado; celular e tablet (faixa estreita e alta): vídeo em pé
    const comecar = () => setModo(window.matchMedia("(min-width: 1024px)").matches ? "desktop" : "mobile");
    // o vídeo é pesado: espera a página terminar de carregar (a capa já está na tela)
    if (document.readyState === "complete") return comecar();
    window.addEventListener("load", comecar, { once: true });
    return () => window.removeEventListener("load", comecar);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !modo) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) void el.play().catch(() => undefined);
        else el.pause();
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [modo]);

  return (
    <div aria-hidden="true" className="lt-video pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden bg-carbon">
      {/* Imagem de capa (também é o que aparece sem vídeo) */}
      <div className="absolute inset-0 bg-[url('/videos/abertura-celular.webp')] bg-cover bg-top lg:hidden" />
      <div className="absolute inset-0 hidden bg-[url('/videos/abertura-computador.webp')] bg-cover bg-top lg:block" />

      {modo && (
        <video
          key={modo}
          ref={ref}
          src={VIDEOS[modo]}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
          onPlaying={() => setRodando(true)}
          onError={() => setRodando(false)}
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-1000 ${
            rodando ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
