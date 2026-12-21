"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/icon-app";
import { cn } from "@/lib/cn";

/**
 * Celular tocável com a área do aluno do app do Luan (versão de 20/12/2026: painel branco com blocos,
 * treino em vídeo em tela cheia). Mesmo layout, cores e ícones de luan-app/src/pages/student.
 * Começa com um tour curto que toca sozinho; ao fim (ou ao primeiro toque) o visitante usa à vontade.
 * Tudo aqui é demonstração: nomes, cargas e pesos são dados de exemplo, nada vem de aluno real.
 */

type Tela = "inicio" | "treinos" | "treino" | "evolucao" | "team" | "mais" | "chat";

const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const HOJE = 2; // terça
const PLANO: { dia: number; titulo: string }[] = [
  { dia: 1, titulo: "Superiores" },
  { dia: 2, titulo: "Inferiores e core" },
  { dia: 4, titulo: "Superiores" },
  { dia: 6, titulo: "Corpo todo" },
];

const EXERCICIOS: { nome: string; series: number; reps: string; carga?: string; descanso: number; video: string; poster: string; foco?: string }[] = [
  { nome: "Cadeira extensora", series: 3, reps: "15", carga: "35", descanso: 60, video: "/videos/app-videos/luan-extensora.mp4", poster: "/videos/app-videos/luan-extensora.jpg", foco: "50% 22%" },
  { nome: "Afundo com kettlebell", series: 3, reps: "12", carga: "12", descanso: 60, video: "/videos/app-videos/app-1.mp4", poster: "/videos/app-videos/app-1.jpg" },
  { nome: "Treino funcional", series: 4, reps: "40s", descanso: 45, video: "/videos/app-videos/app-2.mp4", poster: "/videos/app-videos/app-2.jpg" },
  { nome: "Circuito de agilidade", series: 4, reps: "30s", descanso: 45, video: "/videos/app-videos/app-4.mp4", poster: "/videos/app-videos/app-4.jpg" },
];

const PESOS = [84.0, 83.1, 82.4, 81.7, 80.6, 79.8]; // exemplo
const PERGUNTAS = ["Posso trocar o exercício?", "Senti dor no joelho", "Vou viajar essa semana"];
const MAIS: { label: string; desc: string; icon: IconName; tela?: Tela }[] = [
  { label: "Falar com o Luan", desc: "Dúvidas sobre exercício, dor ou rotina", icon: "chat", tela: "chat" },
  { label: "Check-in semanal", desc: "Peso, energia e como foi a semana", icon: "clipboard" },
  { label: "Histórico de treinos", desc: "Veja e corrija cargas e repetições", icon: "history" },
  { label: "Plano e faturas", desc: "Pague com Pix e veja o histórico", icon: "wallet" },
  { label: "Anamnese", desc: "Suas respostas de saúde e rotina", icon: "file" },
];

// Tour: cada passo leva o celular a uma tela, destaca um ponto e explica.
const TOUR: { tela: Tela; foco: string; texto: string; acao?: "serie" }[] = [
  { tela: "inicio", foco: "semana", texto: "Este é o seu painel: quantos treinos você já fez na semana e os dias de treino." },
  { tela: "inicio", foco: "treinos", texto: "Em Treinos fica o treino de cada dia, montado por mim para você." },
  { tela: "treinos", foco: "hoje", texto: "Toque no dia para abrir o treino." },
  { tela: "treino", foco: "video", texto: "Cada exercício tem o vídeo da execução, rodando enquanto você treina." },
  { tela: "treino", foco: "serie", texto: "Fez a série? Marque. O descanso começa a contar sozinho.", acao: "serie" },
  { tela: "inicio", foco: "blocos", texto: "Agora é a sua vez: toque no celular e explore o app." },
];
const PASSO_MS = 3600;

const fmt = (n: number) => n.toFixed(1).replace(".", ",");
const mmss = (t: number) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;

/** Contorno do tour em volta do ponto explicado. */
const anel = (ativo: boolean, escuro = false) =>
  ativo ? cn("outline outline-2 outline-offset-2", escuro ? "outline-lime" : "outline-[#0E1013]") : "";

export function AppDemo() {
  const [tela, setTela] = useState<Tela>("inicio");
  const [feitos, setFeitos] = useState<Set<number>>(() => new Set([1]));
  const [ex, setEx] = useState(0);
  const [series, setSeries] = useState<boolean[][]>(() => EXERCICIOS.map((e) => Array(e.series).fill(false)));
  const [descanso, setDescanso] = useState(0);
  const [aviso, setAviso] = useState<string | null>(null);
  const [msgs, setMsgs] = useState<string[]>([]);
  const [passo, setPasso] = useState<number | null>(null);
  const [tourFeito, setTourFeito] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const tourAtivo = passo !== null;
  const foco = tourAtivo ? TOUR[passo]!.foco : null;

  // descanso em contagem regressiva
  useEffect(() => {
    if (descanso <= 0) return;
    const t = setTimeout(() => setDescanso((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [descanso]);

  const zerarTreino = useCallback(() => {
    setEx(0);
    setSeries(EXERCICIOS.map((e) => Array(e.series).fill(false)));
    setDescanso(0);
  }, []);

  // começa o tour quando o celular aparece (e depois da abertura do site)
  useEffect(() => {
    const el = raiz.current;
    if (!el || tourFeito) return;
    let io: IntersectionObserver | undefined;
    const iniciar = () => {
      io = new IntersectionObserver(
        ([e]) => {
          if (e?.isIntersecting) {
            setPasso(0);
            io?.disconnect();
          }
        },
        { threshold: 0.6 }
      );
      io.observe(el);
    };
    const h = document.documentElement;
    if (h.hasAttribute("data-intro") || h.classList.contains("intro-run")) {
      window.addEventListener("lt-abertura-fim", iniciar, { once: true });
    } else iniciar();
    return () => {
      io?.disconnect();
      window.removeEventListener("lt-abertura-fim", iniciar);
    };
  }, [tourFeito]);

  // anda o tour
  useEffect(() => {
    if (passo === null) return;
    const p = TOUR[passo]!;
    setTela(p.tela);
    setAviso(null);
    if (passo === 3) zerarTreino();
    let acao: ReturnType<typeof setTimeout> | undefined;
    if (p.acao === "serie") {
      acao = setTimeout(() => {
        setSeries((s) => s.map((l, i) => (i === 0 ? l.map((v, j) => (j === 0 ? true : v)) : l)));
        setDescanso(EXERCICIOS[0]!.descanso);
      }, 900);
    }
    const t =
      passo < TOUR.length - 1
        ? setTimeout(() => setPasso(passo + 1), PASSO_MS)
        : setTimeout(() => {
            setPasso(null);
            setTourFeito(true);
          }, PASSO_MS + 800);
    return () => {
      clearTimeout(t);
      if (acao) clearTimeout(acao);
    };
  }, [passo, zerarTreino]);

  const encerrarTour = () => {
    setPasso(null);
    setTourFeito(true);
    setTela("inicio");
    zerarTreino();
  };

  // qualquer toque do visitante no celular encerra o tour e devolve o controle
  const assumir = () => {
    if (tourAtivo) encerrarTour();
  };

  const abrir = (t: Tela) => {
    if (t === "treino") zerarTreino();
    setAviso(null);
    setTela(t);
  };

  const finalizar = () => {
    setFeitos((f) => new Set(f).add(HOJE));
    zerarTreino();
    setAviso("Treino salvo.");
    setTela("inicio");
  };

  const marcar = (i: number) => {
    const nova = series.map((l) => [...l]);
    nova[ex]![i] = !nova[ex]![i];
    setSeries(nova);
    setDescanso(nova[ex]![i] ? EXERCICIOS[ex]!.descanso : 0);
  };

  const legenda = tourAtivo
    ? TOUR[passo]!.texto
    : tourFeito
      ? "Toque à vontade: abra Treinos, marque as séries, veja a Evolução e o Team Luan."
      : "Este é o app que você recebe na consultoria.";

  return (
    <figure className="flex w-full flex-col items-center">
      <div
        ref={raiz}
        onPointerDownCapture={assumir}
        className="relative w-[clamp(232px,calc((100svh-300px)*0.47),292px)] rounded-[42px] bg-carbon p-[9px]"
      >
        <div className="relative aspect-[9/19] overflow-hidden rounded-[34px] bg-white text-[#0E1013]">
          {tela === "treino" ? (
            <TelaTreino
              ex={ex}
              setEx={(n) => {
                setEx(n);
                setDescanso(0);
              }}
              series={series}
              marcar={marcar}
              descanso={descanso}
              pular={() => setDescanso(0)}
              sair={() => abrir("treinos")}
              finalizar={finalizar}
              foco={foco}
            />
          ) : (
            <div className="flex h-full flex-col">
              <Barra voltar={tela !== "inicio" ? () => abrir(tela === "chat" ? "mais" : "inicio") : undefined} />
              <div className="relative min-h-0 flex-1 overflow-y-auto px-3.5 pb-3 pt-3 [scrollbar-width:none]">
                {tela === "inicio" && <TelaInicio feitos={feitos} abrir={abrir} foco={foco} aviso={aviso} />}
                {tela === "treinos" && <TelaTreinos feitos={feitos} abrir={abrir} foco={foco} />}
                {tela === "evolucao" && <TelaEvolucao />}
                {tela === "team" && <TelaTeam feitos={feitos.size} />}
                {tela === "mais" && <TelaMais abrir={abrir} />}
                {tela === "chat" && <TelaChat msgs={msgs} enviar={(m) => setMsgs((l) => [...l, m])} />}
              </div>
              <Assinatura />
            </div>
          )}
        </div>
      </div>

      <figcaption className="mt-4 w-full text-center">
        <p aria-live="polite" className="min-h-[3.1em] text-[26px] font-medium leading-[1.2] text-onlime lg:text-[19px] lg:leading-snug">
          {tourAtivo && <span className="mr-2 font-mono text-[18px] lg:text-meta">{passo + 1}/{TOUR.length}</span>}
          {legenda}
        </p>
        <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 font-mono text-[17px] text-onlime/75 lg:text-meta">
          <span>Demonstração · dados de exemplo</span>
          {tourAtivo ? (
            <button type="button" onClick={encerrarTour} className="min-h-[44px] font-sans text-[20px] font-semibold text-onlime underline underline-offset-4 lg:text-small">
              Pular tour
            </button>
          ) : (
            tourFeito && (
              <button type="button" onClick={() => setPasso(0)} className="min-h-[44px] font-sans text-[20px] font-semibold text-onlime underline underline-offset-4 lg:text-small">
                Ver o tour de novo
              </button>
            )
          )}
        </div>
      </figcaption>
    </figure>
  );
}

/* ---------- peças do app ---------- */

function Barra({ voltar }: { voltar?: () => void }) {
  return (
    <div className="flex h-11 flex-none items-center justify-between border-b border-[#0E1013]/[.07] px-2.5">
      {voltar ? (
        <button type="button" onClick={voltar} aria-label="Voltar" className="grid h-8 w-8 place-items-center rounded-full">
          <Icon name="back" className="h-4 w-4" />
        </button>
      ) : (
        <span className="w-8" />
      )}
      <Image src="/images/logo-luan-tavares-claro-1600.webp" alt="" width={1600} height={789} unoptimized className="h-7 w-auto" />
      {voltar ? (
        <span className="w-8" />
      ) : (
        <span className="grid h-8 w-8 place-items-center rounded-full border border-[#0E1013]/15">
          <Icon name="bell" className="h-3.5 w-3.5" />
        </span>
      )}
    </div>
  );
}

/** Assinatura do Pablo no lugar do menu de baixo, pequena, como no app. */
function Assinatura() {
  return (
    <div className="flex flex-none items-center gap-1.5 border-t border-[#0E1013]/[.07] px-3.5 py-2">
      <span className="grid h-4 w-4 place-items-center rounded-[3px] bg-[#0B1533] font-display text-[9px] font-semibold text-[#FAFAF7]">P</span>
      <span className="text-[8.5px] leading-tight text-[#5F6670]">
        Desenvolvido por <b className="font-semibold text-[#0E1013]">Pablo Carvalho</b>
      </span>
    </div>
  );
}

function Titulo({ children, rotulo }: { children: ReactNode; rotulo?: string }) {
  return (
    <div className="mb-3">
      {rotulo && (
        <p className="mb-1 flex items-center gap-1.5 text-[10px] text-[#3B7A00]">
          <span className="h-px w-4 bg-[#3B7A00]" />
          {rotulo}
        </p>
      )}
      <h3 className="font-display text-[22px] font-medium leading-tight">{children}</h3>
    </div>
  );
}

function Linha({ icon, titulo, desc, verde, onClick }: { icon: IconName; titulo: ReactNode; desc?: string; verde?: boolean; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex w-full items-center gap-2.5 border-b border-[#0E1013]/[.07] py-2.5 text-left">
      <Icon name={icon} className={cn("h-4 w-4 flex-none", verde ? "text-[#3B7A00]" : "text-[#5F6670]")} />
      <span className="min-w-0 flex-1">
        <span className="block text-[12.5px] font-semibold leading-snug">{titulo}</span>
        {desc && <span className="block truncate text-[10.5px] leading-snug text-[#5F6670]">{desc}</span>}
      </span>
      <Icon name="chevron" className="h-3.5 w-3.5 flex-none text-[#8A9099]" />
    </button>
  );
}

/* ---------- telas ---------- */

function TelaInicio({ feitos, abrir, foco, aviso }: { feitos: Set<number>; abrir: (t: Tela) => void; foco: string | null; aviso: string | null }) {
  const feitosN = PLANO.filter((p) => feitos.has(p.dia)).length;
  const blocos: { tela: Tela; titulo: string; estado: string; icon: IconName; lima?: boolean }[] = [
    { tela: "treinos", titulo: "Treinos", estado: feitos.has(HOJE) ? "Hoje: feito" : "Hoje: terça", icon: "dumbbell", lima: true },
    { tela: "team", titulo: "Team Luan", estado: "Ranking e fotos", icon: "trophy" },
    { tela: "evolucao", titulo: "Evolução", estado: "Peso, medidas e fotos", icon: "chart" },
    { tela: "mais", titulo: "Mais", estado: "Check-in, faturas e dados", icon: "grid", lima: true },
  ];
  return (
    <div className="flex h-full flex-col">
      <p className="text-[11.5px] text-[#474D55]">Olá</p>
      {aviso && <p className="mt-2 border-l border-[#3B7A00] pl-2 text-[11px] leading-snug">{aviso}</p>}

      <div className={cn("mt-2 rounded-md", anel(foco === "semana"))}>
        <div className="flex items-end justify-between gap-2">
          <div className="pb-1">
            <p className="font-display text-[17px] font-medium leading-tight">Sua semana</p>
            <p className="mt-0.5 text-[10px] text-[#5F6670]">
              {feitosN} de {PLANO.length} treinos feitos
            </p>
            <div className="mt-2 flex w-20 gap-0.5">
              {PLANO.map((p, i) => (
                <span key={p.dia} className={cn("h-3.5 flex-1", i < feitosN ? "bg-lime" : "bg-[#0E1013]/[.08]")} />
              ))}
            </div>
          </div>
          <p className="font-mono leading-[.8]">
            <span className="text-[58px] tracking-tight">{feitosN}</span>
            <span className="text-[24px] text-[#5F6670]">/{PLANO.length}</span>
          </p>
        </div>

        <div className="mt-3 grid grid-cols-7 gap-1 border-t border-[#0E1013]/[.07] pt-2">
          {[1, 2, 3, 4, 5, 6, 0].map((d) => {
            const plan = PLANO.some((p) => p.dia === d);
            const feito = feitos.has(d);
            return (
              <div key={d} className="text-center">
                <span className={cn("block h-[3px] rounded-full", feito ? "bg-[#3B7A00]" : plan ? "bg-[#0E1013]/25" : "bg-[#0E1013]/[.07]")} />
                <span className={cn("mt-1 block text-[9px]", d === HOJE ? "font-semibold" : feito ? "text-[#3B7A00]" : "text-[#5F6670]")}>
                  {DIAS[d]!.slice(0, 3)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={cn("mt-3 grid min-h-[200px] flex-1 grid-cols-2 grid-rows-2 gap-1 rounded-md", anel(foco === "blocos"))}>
        {blocos.map((b) => (
          <button
            key={b.tela}
            type="button"
            onClick={() => abrir(b.tela)}
            className={cn(
              "flex flex-col justify-between rounded-md p-2.5 text-left transition-colors",
              b.lima ? "bg-lime text-onlime hover:bg-lime-soft" : "bg-[#F3F4F0] hover:bg-[#0E1013]/[.07]",
              anel(foco === b.tela)
            )}
          >
            <span>
              <span className="block font-display text-[14px] font-medium leading-tight">{b.titulo}</span>
              <span className={cn("mt-0.5 block text-[9.5px] leading-snug", b.lima ? "opacity-75" : "text-[#474D55]")}>{b.estado}</span>
            </span>
            <span className="flex items-end justify-between">
              <Icon name={b.icon} className="h-5 w-5" strokeWidth={1.5} />
              <Icon name="arrow" className="h-3.5 w-3.5 opacity-60" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function TelaTreinos({ feitos, abrir, foco }: { feitos: Set<number>; abrir: (t: Tela) => void; foco: string | null }) {
  const n = PLANO.filter((p) => feitos.has(p.dia)).length;
  return (
    <>
      <Titulo rotulo="Treino de exemplo">Treinos</Titulo>
      <p className="mb-1 flex items-center gap-1.5 font-display text-[13px] font-medium">
        <span className="h-px w-4 bg-[#3B7A00]" />
        Minha semana
        <span className="ml-1 font-mono text-[10px] font-normal text-[#5F6670]">
          {n}/{PLANO.length}
        </span>
      </p>
      <div className="border-t border-[#0E1013]/[.07]">
        {PLANO.map((p) => {
          const feito = feitos.has(p.dia);
          const hoje = p.dia === HOJE;
          return (
            <div key={p.dia} className={cn("rounded-sm", hoje && anel(foco === "hoje"))}>
              <Linha
                icon={feito ? "check" : "dumbbell"}
                verde={feito || hoje}
                titulo={
                  <>
                    {DIAS[p.dia]}
                    {hoje && <span className="ml-1.5 text-[9.5px] font-medium text-[#3B7A00]">hoje</span>}
                  </>
                }
                desc={feito ? "Feito nesta semana" : p.titulo}
                onClick={() => abrir("treino")}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}

function TelaTreino({
  ex,
  setEx,
  series,
  marcar,
  descanso,
  pular,
  sair,
  finalizar,
  foco,
}: {
  ex: number;
  setEx: (n: number) => void;
  series: boolean[][];
  marcar: (i: number) => void;
  descanso: number;
  pular: () => void;
  sair: () => void;
  finalizar: () => void;
  foco: string | null;
}) {
  const atual = EXERCICIOS[ex]!;
  const linhas = series[ex]!;
  const total = series.reduce((a, l) => a + l.length, 0);
  const feitas = series.reduce((a, l) => a + l.filter(Boolean).length, 0);
  const tempo = atual.reps.endsWith("s");
  const ultimo = ex === EXERCICIOS.length - 1;

  return (
    <div className="relative h-full bg-[#0A0B0D] text-[#F4F6F7]">
      <video
        key={atual.video}
        src={atual.video}
        poster={atual.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: atual.foco }}
      />
      {foco === "video" && <div aria-hidden="true" className="pointer-events-none absolute inset-3 bottom-[52%] rounded-xl outline outline-2 outline-lime" />}
      {/* degradê só para ler o texto branco por cima do vídeo (igual ao app) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[64%] bg-gradient-to-t from-black via-black/75 to-transparent" />

      <div className="relative flex h-full flex-col px-3 pb-3 pt-3">
        <div className="flex items-center justify-between">
          <button type="button" onClick={sair} aria-label="Sair do treino" className="grid h-8 w-8 place-items-center rounded-full bg-black/40">
            <Icon name="close" className="h-4 w-4" />
          </button>
          <p className="font-mono text-[11px] text-[#8B9199]">
            <span className="text-[#F4F6F7]">{String(ex + 1).padStart(2, "0")}</span> / {String(EXERCICIOS.length).padStart(2, "0")}
          </p>
          <p className="w-8 text-right font-mono text-[9.5px] text-[#8B9199]">
            {feitas}/{total}
          </p>
        </div>
        <div className="mt-2 flex gap-0.5">
          {EXERCICIOS.map((e, i) => {
            const todas = series[i]!.every(Boolean);
            return (
              <button key={e.nome} type="button" onClick={() => setEx(i)} aria-label={`Ir para ${e.nome}`} className="-my-2 flex-1 py-2">
                <span className={cn("block h-[3px] rounded-full", i === ex ? "bg-[#F4F6F7]" : todas ? "bg-lime" : "bg-[#F4F6F7]/25")} />
              </button>
            );
          })}
        </div>

        <div className="flex-1" />

        {descanso > 0 && (
          <div className="mb-2 flex items-end justify-between" role="timer">
            <div>
              <p className="text-[10px] text-[#B9BEC4]">Descanso</p>
              <p className="font-mono text-[36px] leading-none">{mmss(descanso)}</p>
            </div>
            <button type="button" onClick={pular} className="mb-0.5 min-h-[30px] rounded-full border border-[#F4F6F7]/30 px-3 text-[10.5px] font-semibold">
              Pular
            </button>
          </div>
        )}

        <p className="font-display text-[17px] font-medium leading-tight">{atual.nome}</p>
        <p className="mt-0.5 font-mono text-[10px] text-[#F4F6F7]/85">
          {atual.series} × {atual.reps} · descanso {atual.descanso}s
        </p>
        {atual.carga && (
          <p className="mt-0.5 text-[10px] text-[#B9BEC4]">
            Última vez <b className="font-mono font-medium text-[#F4F6F7]">{atual.carga} kg</b>
          </p>
        )}

        <div className="mt-2 space-y-1">
          {linhas.map((feita, i) => (
            <div
              key={i}
              className={cn(
                "grid grid-cols-[1rem_1fr_1fr_2rem] items-center gap-1 rounded-md border py-0.5 pl-2 pr-0.5 transition-colors",
                feita ? "border-lime/60 bg-lime/15" : "border-[#F4F6F7]/15 bg-black/35",
                i === 0 && anel(foco === "serie", true)
              )}
            >
              <span className={cn("font-mono text-[11px]", feita && "text-lime")}>{i + 1}</span>
              <span className="rounded border border-[#F4F6F7]/15 bg-black/40 py-1 text-center font-mono text-[10.5px]">{atual.reps}</span>
              <span className="rounded border border-[#F4F6F7]/15 bg-black/40 py-1 text-center font-mono text-[10.5px] text-[#B9BEC4]">
                {tempo ? "–" : (atual.carga ?? "kg")}
              </span>
              <button
                type="button"
                aria-pressed={feita}
                aria-label={feita ? `Série ${i + 1} feita. Tocar para desmarcar` : `Marcar série ${i + 1} como feita`}
                onClick={() => marcar(i)}
                className={cn("grid h-7 w-7 place-items-center justify-self-end rounded-full", feita ? "bg-lime text-onlime" : "border border-[#F4F6F7]/35")}
              >
                <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.2} />
              </button>
            </div>
          ))}
        </div>

        {!ultimo && (
          <p className="mt-1.5 text-[10px] text-[#B9BEC4]">
            A seguir <b className="ml-0.5 font-semibold text-[#F4F6F7]">{EXERCICIOS[ex + 1]!.nome}</b>
          </p>
        )}
        <div className="mt-1.5 flex gap-1.5">
          <button
            type="button"
            disabled={ex === 0}
            onClick={() => setEx(ex - 1)}
            className="min-h-[34px] rounded-full border border-[#F4F6F7]/20 px-3 text-[11px] font-semibold disabled:opacity-40"
          >
            Anterior
          </button>
          <button
            type="button"
            onClick={() => (ultimo ? finalizar() : setEx(ex + 1))}
            className="min-h-[34px] flex-1 rounded-full bg-lime text-[11px] font-semibold text-onlime"
          >
            {ultimo ? "Finalizar treino" : "Próximo exercício"}
          </button>
        </div>
      </div>
    </div>
  );
}

function TelaEvolucao() {
  const min = Math.min(...PESOS) - 1;
  const max = Math.max(...PESOS) + 1;
  const pts = PESOS.map((p, i) => `${(i / (PESOS.length - 1)) * 100},${((max - p) / (max - min)) * 60}`).join(" ");
  return (
    <>
      <Titulo rotulo="Dados de exemplo">Evolução</Titulo>
      <p className="text-[10.5px] text-[#5F6670]">Peso</p>
      <p className="font-mono text-[34px] leading-none">
        {fmt(PESOS[PESOS.length - 1]!)}
        <span className="ml-1 text-[12px] text-[#5F6670]">kg</span>
      </p>
      <p className="mt-1 text-[10.5px] font-medium text-[#3B7A00]">−{fmt(PESOS[0]! - PESOS[PESOS.length - 1]!)} kg desde o início</p>
      <svg viewBox="0 0 100 64" className="mt-3 h-28 w-full overflow-visible" preserveAspectRatio="none" aria-hidden="true">
        {[0, 30, 60].map((y) => (
          <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#0E1013" strokeOpacity=".07" strokeWidth=".6" />
        ))}
        <polyline points={pts} fill="none" stroke="#3B7A00" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[9px] text-[#5F6670]">
        {["sem 1", "sem 2", "sem 3", "sem 4", "sem 5", "sem 6"].map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <div className="mt-3 border-t border-[#0E1013]/[.07]">
        <Linha icon="target" titulo="Medidas" desc="Cintura, quadril, braço e mais" />
        <Linha icon="camera" titulo="Fotos de evolução" desc="Só você e o Luan veem" />
      </div>
    </>
  );
}

function TelaTeam({ feitos }: { feitos: number }) {
  const lista = [
    { nome: "Aluno 1", n: 5 },
    { nome: "Aluno 2", n: 4 },
    { nome: "Você", n: feitos, voce: true },
    { nome: "Aluno 4", n: 1 },
  ].sort((a, b) => b.n - a.n);
  return (
    <>
      <Titulo rotulo="Ranking de exemplo">Team Luan</Titulo>
      <p className="mb-1 text-[10.5px] text-[#5F6670]">Treinos feitos nesta semana</p>
      <div className="border-t border-[#0E1013]/[.07]">
        {lista.map((a, i) => (
          <div key={a.nome} className={cn("flex items-center gap-2.5 border-b border-[#0E1013]/[.07] py-2.5", a.voce && "-mx-1.5 bg-lime/25 px-1.5")}>
            <span className="w-5 font-mono text-[11px] text-[#5F6670]">{i + 1}º</span>
            <span className="flex-1 text-[12.5px] font-semibold">{a.nome}</span>
            <span className="font-mono text-[12px]">{a.n}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[10.5px] leading-snug text-[#5F6670]">Só entra no ranking quem escolhe participar.</p>
    </>
  );
}

function TelaMais({ abrir }: { abrir: (t: Tela) => void }) {
  return (
    <>
      <Titulo>Mais</Titulo>
      <div className="border-t border-[#0E1013]/[.07]">
        {MAIS.map((m) => (
          <Linha key={m.label} icon={m.icon} titulo={m.label} desc={m.desc} onClick={m.tela ? () => abrir(m.tela!) : undefined} />
        ))}
      </div>
    </>
  );
}

function TelaChat({ msgs, enviar }: { msgs: string[]; enviar: (m: string) => void }) {
  const lista = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = lista.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs]);
  const livres = PERGUNTAS.filter((p) => !msgs.includes(p));
  return (
    <div className="flex h-full flex-col">
      <Titulo>Falar com o Luan</Titulo>
      <div ref={lista} className="min-h-0 flex-1 space-y-1.5 overflow-y-auto [scrollbar-width:none]">
        {msgs.length === 0 && <p className="text-[11px] leading-snug text-[#5F6670]">Toque numa pergunta abaixo para mandar.</p>}
        {msgs.map((m) => (
          <p key={m} className="ml-auto max-w-[85%] rounded-xl rounded-br-sm bg-lime px-2.5 py-1.5 text-[11.5px] leading-snug text-onlime">
            {m}
          </p>
        ))}
        {msgs.length > 0 && <p className="pt-1 text-center text-[9.5px] text-[#5F6670]">No app, o Luan responde aqui mesmo.</p>}
      </div>
      <div className="mt-2 flex flex-wrap gap-1">
        {livres.map((p) => (
          <button key={p} type="button" onClick={() => enviar(p)} className="rounded-full border border-[#0E1013]/20 px-2.5 py-1 text-[10.5px] font-medium">
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
