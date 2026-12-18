import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

// Cada passo corresponde a algo que existe no app (anamnese, vídeos, registro de séries, check-in, chat).
const etapas = [
  { numero: "01", titulo: "Conversa e avaliação", texto: "Entendo seu objetivo, rotina, histórico e limitações. Você responde a anamnese no app." },
  { numero: "02", titulo: "Treino montado", texto: "Monto o treino sob medida, com a progressão definida desde o primeiro dia." },
  { numero: "03", titulo: "Execução", texto: "Você treina com o vídeo de cada exercício e marca as séries e a carga." },
  { numero: "04", titulo: "Acompanhamento", texto: "Check-in semanal de peso, energia e sono, e conversa comigo pelo chat." },
  { numero: "05", titulo: "Ajustes", texto: "O treino muda quando você muda: reviso conforme a sua resposta." },
] as const;

export function Metodo() {
  return (
    <section id="metodo" className="mx-auto max-w-[1240px] px-5 py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel>Método</SectionLabel>
          <h2 className="font-display text-h3 font-medium text-fg md:text-h2">
            Do primeiro contato ao <span className="text-lime">treino no app.</span>
          </h2>
        </Reveal>

        <ol className="border-t border-white/[.07]">
          {etapas.map((e, i) => (
            <Reveal
              key={e.numero}
              as="li"
              delay={i * 60}
              className="grid grid-cols-[48px_1fr] gap-x-4 border-b border-white/[.07] py-6 sm:grid-cols-[64px_1fr] md:py-8"
            >
              <span className="pt-1 font-mono text-body text-lime">{e.numero}</span>
              <div>
                <h3 className="font-display text-title font-medium text-fg">{e.titulo}</h3>
                <p className="mt-2 max-w-[52ch] text-lead text-fg-muted">{e.texto}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
