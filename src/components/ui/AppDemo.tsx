"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/icon-app";
import { cn } from "@/lib/cn";

/**
 * Celular tocável que reproduz as telas do app do aluno (mesmo layout, cores e ícones de luan-app).
 * Treino, Evolução e Chat funcionam ao toque; Team Luan e Mais mostram os prints reais do app.
 * Vídeos: gravações reais em public/videos/app-videos; luan-extensora.mp4 é o vídeo do Luan que o app usa (exemplo-exercicio.mp4).
 */

type Aba = "treino" | "team" | "evolucao" | "chat" | "mais";

const exercicios: { nome: string; series: number; reps: string; descanso: number; video: string; poster: string; foco?: string }[] = [
  { nome: "Afundo com kettlebell", series: 3, reps: "12", descanso: 60, video: "/videos/app-videos/app-1.mp4", poster: "/videos/app-videos/app-1.jpg" },
  { nome: "Treino funcional", series: 4, reps: "40s", descanso: 45, video: "/videos/app-videos/app-2.mp4", poster: "/videos/app-videos/app-2.jpg" },
  { nome: "Cadeira extensora", series: 3, reps: "15", descanso: 60, video: "/videos/app-videos/luan-extensora.mp4", poster: "/videos/app-videos/luan-extensora.jpg", foco: "50% 22%" },
  { nome: "Circuito de agilidade", series: 4, reps: "30s", descanso: 45, video: "/videos/app-videos/app-4.mp4", poster: "/videos/app-videos/app-4.jpg" },
];

// Dados de exemplo para a demonstração (não são de um aluno real).
const pesos = [84.0, 83.1, 82.4, 81.7, 80.6, 79.8];

const perguntas = ["Posso trocar o exercício?", "Senti dor no joelho", "Vou viajar essa semana"];

const abas: { id: Aba; rotulo: string; icon: IconName }[] = [
  { id: "treino", rotulo: "Treino", icon: "bolt" },
  { id: "team", rotulo: "Team Luan", icon: "trophy" },
  { id: "evolucao", rotulo: "Evolução", icon: "chart" },
  { id: "chat", rotulo: "Chat", icon: "chat" },
  { id: "mais", rotulo: "Mais", icon: "more" },
];

const fmt = (n: number) => n.toFixed(1).replace(".", ",");

function Treino() {
  const [ex, setEx] = useState(0);
  const [feitas, setFeitas] = useState<boolean[][]>(() => exercicios.map((e) => Array(e.series).fill(false)));
  const [descanso, setDescanso] = useState(0);
  const [video, setVideo] = useState(false);
  const atual = exercicios[ex]!;
  const marcadas = feitas[ex]!;

  useEffect(() => {
    if (descanso <= 0) return;
    const t = setTimeout(() => setDescanso((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [descanso]);

  const marcar = (i: number) => {
    const nova = feitas.map((l) => [...l]);
    nova[ex]![i] = !nova[ex]![i];
    setFeitas(nova);
    setDescanso(nova[ex]![i] ? atual.descanso : 0);
  };
  const ir = (d: number) => {
    setEx((ex + d + exercicios.length) % exercicios.length);
    setDescanso(0);
    setVideo(false);
  };
  const proximo = exercicios[(ex + 1) % exercicios.length]!;

  return (
    <div className="flex h-full flex-col px-3.5 pb-3">
      {descanso > 0 && (
        <div className="mb-2.5 flex items-center justify-between rounded-xl border border-white/10 border-t-lime bg-ink-card px-3 py-2">
          <span className="text-[11px] text-fg-subtle">Descanso</span>
          <span className="font-mono text-[22px] text-fg tabular-nums">0:{String(descanso).padStart(2, "0")}</span>
          <button type="button" onClick={() => setDescanso(0)} className="rounded-full border border-white/20 px-2.5 py-1 text-[10px] font-semibold text-fg">
            Pular
          </button>
        </div>
      )}

      <p className="font-mono text-[10px] text-fg-subtle">
        {String(ex + 1).padStart(2, "0")} / {String(exercicios.length).padStart(2, "0")}
      </p>
      <p className="font-display text-[19px] font-medium leading-tight text-fg">{atual.nome}</p>

      <button
        type="button"
        onClick={() => setVideo(true)}
        className="relative mt-2.5 aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-ink-deep"
        aria-label={`Ver vídeo: ${atual.nome}`}
      >
        {video ? (
          <video key={atual.video} src={atual.video} poster={atual.poster} autoPlay muted loop playsInline className="h-full w-full object-cover" style={{ objectPosition: atual.foco }} />
        ) : (
          <>
            <Image src={atual.poster} alt="" fill sizes="280px" className="object-cover opacity-70" style={{ objectPosition: atual.foco }} />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-lime text-onlime">
                <Icon name="play" className="h-5 w-5" fill="currentColor" />
              </span>
            </span>
          </>
        )}
      </button>

      <div className="mt-2.5 grid grid-cols-3 border-y border-white/[.07] py-2">
        {[
          ["Séries", String(atual.series), ""],
          ["Repetições", atual.reps, ""],
          ["Descanso", String(atual.descanso), "s"],
        ].map(([r, v, u]) => (
          <div key={r}>
            <p className="text-[9px] text-fg-subtle">{r}</p>
            <p className="font-mono text-[15px] text-fg">
              {v}
              <span className="text-[10px] text-fg-subtle">{u}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="mt-2 grid gap-1.5">
        {marcadas.slice(0, 3).map((ok, i) => (
          <div
            key={i}
            className={cn(
              "flex items-center gap-2 rounded-xl border px-2.5 py-1.5",
              ok ? "border-lime/60 bg-lime/[.06]" : "border-white/[.08] bg-ink-card",
            )}
          >
            <span className={cn("w-4 font-mono text-[12px]", ok ? "text-lime" : "text-fg")}>{i + 1}</span>
            <span className="flex-1 rounded-md bg-ink px-2 py-1 text-center font-mono text-[11px] text-fg-subtle">{atual.reps}</span>
            <button
              type="button"
              onClick={() => marcar(i)}
              aria-label={`Marcar série ${i + 1}`}
              aria-pressed={ok}
              className={cn(
                "grid h-7 w-7 place-items-center rounded-full border transition-colors",
                ok ? "border-lime bg-lime text-onlime" : "border-white/25 text-fg-muted",
              )}
            >
              <Icon name="check" className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
        <p className="text-right font-mono text-[9px] text-fg-subtle">
          {marcadas.filter(Boolean).length}/{atual.series} feitas
        </p>
      </div>

      <p className="mt-auto truncate text-[10px] text-fg-subtle">
        A seguir <span className="font-semibold text-fg">{proximo.nome}</span>
      </p>
      <div className="mt-2 grid grid-cols-[1fr_1.7fr] gap-2">
        <button type="button" onClick={() => ir(-1)} className="min-h-9 rounded-full border border-white/15 text-[11px] font-semibold text-fg-muted">
          Anterior
        </button>
        <button type="button" onClick={() => ir(1)} className="min-h-9 rounded-full bg-lime text-[11px] font-semibold text-onlime">
          Próximo exercício
        </button>
      </div>
    </div>
  );
}

function Evolucao() {
  const [sel, setSel] = useState(pesos.length - 1);
  const w = 252, h = 90, min = Math.min(...pesos) - 0.5, max = Math.max(...pesos) + 0.5;
  const pts = pesos.map((p, i) => [8 + (i * (w - 16)) / (pesos.length - 1), 6 + ((max - p) / (max - min)) * (h - 12)] as const);
  const valor = pesos[sel]!;

  return (
    <div className="px-3.5">
      <p className="font-display text-[19px] font-medium text-fg">
        Minha <span className="text-lime">evolução</span>
      </p>
      <p className="mt-3 text-[10px] text-fg-subtle">{sel === pesos.length - 1 ? "Peso atual" : `Semana ${sel + 1}`}</p>
      <p className="font-mono text-[40px] leading-none text-fg tabular-nums">
        {fmt(valor)}
        <span className="ml-1 text-[14px] text-fg-subtle">kg</span>
      </p>
      <p className="mt-1.5 font-mono text-[10px] text-fg-muted">
        {fmt(valor - pesos[0]!)} kg desde o início
      </p>

      <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 w-full" role="img" aria-label="Gráfico de peso por semana">
        <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="#A8FF1F" strokeWidth="1.5" />
        {pts.map(([x, y], i) => (
          <g key={i} onClick={() => setSel(i)} className="cursor-pointer">
            <circle cx={x} cy={y} r="12" fill="transparent" />
            <circle cx={x} cy={y} r={i === sel ? 4.5 : 3} fill={i === sel ? "#A8FF1F" : "#0E1013"} stroke="#A8FF1F" strokeWidth="1.5" />
          </g>
        ))}
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-subtle">
        {pesos.map((_, i) => (
          <button key={i} type="button" onClick={() => setSel(i)} className={cn("px-1", i === sel && "text-lime")}>
            S{i + 1}
          </button>
        ))}
      </div>
      <p className="mt-3 border-t border-white/[.07] pt-2 text-[10px] text-fg-subtle">Toque nos pontos. Dados de exemplo.</p>
    </div>
  );
}

function Chat() {
  const [msgs, setMsgs] = useState<string[]>([]);
  const lista = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = lista.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs]);
  const livres = perguntas.filter((p) => !msgs.includes(p));

  return (
    <div className="flex h-full flex-col px-3.5 pb-3">
      <p className="font-display text-[19px] font-medium text-fg">Falar com o Luan</p>
      <div ref={lista} className="mt-3 flex flex-1 flex-col gap-2 overflow-y-auto">
        {msgs.length === 0 && (
          <div className="m-auto max-w-[200px] text-center text-[11px] text-fg-muted">
            <Icon name="chat" className="mx-auto mb-2 h-4 w-4" />
            Dúvida sobre um exercício, dor ou mudança na rotina: é por aqui.
          </div>
        )}
        {msgs.map((m) => (
          <p key={m} className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-lime px-3 py-1.5 text-[11px] text-onlime">
            {m}
          </p>
        ))}
        {msgs.length > 0 && <p className="text-center text-[9px] text-fg-subtle">No app, o Luan responde aqui mesmo.</p>}
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {livres.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setMsgs([...msgs, p])}
            className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] text-fg-muted transition-colors hover:border-lime/60"
          >
            {p}
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        <span className="flex-1 rounded-xl border border-white/10 px-3 py-2 text-[10px] text-fg-faint">Escreva uma mensagem…</span>
        <span className="rounded-full bg-lime/70 px-3 py-2 text-[10px] font-semibold text-onlime">Enviar</span>
      </div>
    </div>
  );
}

function Print({ src, alt }: { src: string; alt: string }) {
  return <Image src={src} alt={alt} width={294} height={524} sizes="290px" className="h-auto w-full" />;
}

export function AppDemo() {
  const [aba, setAba] = useState<Aba>("treino");

  return (
    <figure className="mx-auto w-full max-w-[310px]">
      <div className="rounded-[44px] border border-white/10 bg-ink-deep p-2.5">
        <div className="flex aspect-[9/18.5] flex-col overflow-hidden rounded-[36px] border border-white/[.06] bg-ink">
          <div className="flex items-center justify-between px-3.5 pb-2 pt-4">
            <Image src="/images/logo-luan-tavares-hd.webp" alt="" width={72} height={36} className="h-7 w-auto" />
            <span className="grid h-7 w-7 place-items-center rounded-full border border-white/10 text-fg-muted">
              <Icon name="bell" className="h-3.5 w-3.5" />
            </span>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            {aba === "treino" && <Treino />}
            {aba === "evolucao" && <Evolucao />}
            {aba === "chat" && <Chat />}
            {aba === "team" && <Print src="/images/app/ranking.jpg" alt="Tela real do ranking Team Luan no app" />}
            {aba === "mais" && <Print src="/images/app/mais.jpg" alt="Tela real do menu Mais no app" />}
          </div>

          <nav aria-label="Telas do app" className="m-2 mt-1 grid grid-cols-5 rounded-2xl border border-white/[.08] bg-ink-alt py-1.5">
            {abas.map((a) => {
              const on = a.id === aba;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setAba(a.id)}
                  aria-current={on ? "page" : undefined}
                  className={cn("flex flex-col items-center gap-0.5 py-1 text-[9px]", on ? "font-semibold text-fg" : "text-fg-muted")}
                >
                  <Icon name={a.icon} className={cn("h-4 w-4", on && "text-lime")} />
                  {a.rotulo}
                  <span className={cn("h-px w-5", on ? "bg-lime" : "bg-transparent")} />
                </button>
              );
            })}
          </nav>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-small text-fg-subtle">
        Toque no celular: é uma demonstração do app do aluno.
      </figcaption>
    </figure>
  );
}
