import { whatsappLinks } from "@/lib/whatsapp";
import { Capitulo } from "@/components/ui/Capitulo";

// Cada passo corresponde a algo que existe no app (anamnese, vídeos, registro de séries, check-in, chat).
const etapas = [
  { titulo: "Conversa e avaliação", texto: "Entendo seu objetivo, rotina, histórico e limitações. Você responde a anamnese no app." },
  { titulo: "Treino montado", texto: "Monto o treino sob medida, com a progressão definida desde o primeiro dia." },
  { titulo: "Execução", texto: "Você treina com o vídeo de cada exercício e marca as séries e a carga." },
  { titulo: "Acompanhamento", texto: "Check-in semanal de peso, energia e sono, e conversa comigo pelo chat." },
  { titulo: "Ajustes", texto: "O treino muda quando você muda: reviso conforme a sua resposta." },
] as const;

export function Metodo() {
  return (
    <Capitulo
      id="metodo"
      n="03"
      nome="Método"
      cor="papel"
      titulo="Do primeiro contato ao treino no app."
      cta={{ label: "Começar pela conversa", href: whatsappLinks.geral, section: "metodo" }}
    >
      <ol className="mt-10 border-t border-fg/15">
        {etapas.map((e, i) => (
          <li key={e.titulo} className="grid grid-cols-[44px_1fr] gap-x-3 border-b border-fg/15 py-5">
            <span className="pt-1 font-mono text-small text-fg-subtle">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="font-display text-title font-medium">{e.titulo}</h3>
              <p className="mt-1.5 text-body text-fg-muted">{e.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </Capitulo>
  );
}
