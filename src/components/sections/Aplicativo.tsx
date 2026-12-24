import Image from "next/image";
import { whatsappLinks } from "@/lib/whatsapp";
import { Icon, type IconName } from "@/components/icon-app";
import { AppDemo } from "@/components/ui/AppDemo";
import { Encaixe } from "@/components/ui/Encaixe";
import { Palavras } from "@/components/ui/Palavras";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

// Tudo aqui existe no app do aluno.
const recursos: { icone: IconName; titulo: string; texto: string }[] = [
  { icone: "dumbbell", titulo: "Treino do dia", texto: "Vídeo, séries, carga e descanso cronometrado." },
  { icone: "chart", titulo: "Evolução", texto: "Peso, medidas e fotos em um lugar só." },
  { icone: "clipboard", titulo: "Check-in", texto: "Peso, energia e sono, toda semana." },
  { icone: "chat", titulo: "Chat comigo", texto: "Dúvida ou dor no treino: é só chamar." },
  { icone: "trophy", titulo: "Team Luan", texto: "Ranking e fotos com os outros alunos." },
  { icone: "bell", titulo: "Avisos", texto: "Lembretes e recados meus no app." },
];

/** Seção especial do app: feito sob medida para o Luan. O celular é de verdade, dá para tocar. */
export function Aplicativo() {
  return (
    <section id="app" className="bg-carbon text-ink">
      <div className="grid lg:grid-cols-[1.25fr_1fr]">
        <div className="px-5 pb-10 pt-14 lg:flex lg:flex-col lg:py-20 lg:pl-[max(32px,calc((100vw-1400px)/2))] lg:pr-14">
          <Image src="/images/logo-luan-tavares-hd.webp" alt="" width={4311} height={2187} sizes="150px" className="h-auto w-[120px] lg:w-[150px]" />
          <Palavras
            partes={[{ texto: "Meu\u00a0app. Seu\u00a0treino." }]}
            className="cartaz mt-6 max-w-[13ch] text-[clamp(32px,10.4vw,64px)] text-lime lg:text-[clamp(52px,5.2vw,92px)]"
          />
          <p className="mt-5 max-w-[46ch] text-lead text-ink/85 lg:text-title lg:leading-normal">
            Este aplicativo foi criado sob medida para a minha consultoria, com o meu nome e o meu jeito de treinar. Não é app
            genérico: o que você abre é o treino que eu montei para você.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 border-t border-ink/25 lg:mt-12 lg:grid-cols-3 lg:gap-x-8">
            {recursos.map((r) => (
              <li key={r.titulo} className="border-b border-ink/15 py-4">
                <Icon name={r.icone} className="h-6 w-6 text-lime" />
                <h3 className="cartaz-sm mt-3 text-[14px]">{r.titulo}</h3>
                <p className="mt-1 text-small leading-snug text-ink/75">{r.texto}</p>
              </li>
            ))}
          </ul>
          <WhatsAppButton href={whatsappLinks.online} section="app" size="lg" icon={false} arrow className="mt-8 w-full sm:w-auto lg:self-start">
            Quero treinar pelo app
          </WhatsAppButton>
        </div>

        <div className="flex h-[min(800px,205vw)] flex-col bg-lime px-4 pb-4 pt-5 text-onlime lg:h-auto lg:min-h-[800px] lg:px-8 lg:pb-6">
          <p className="cartaz-sm text-center text-small">Toque e teste o app</p>
          <div className="mt-4 min-h-0 flex-1">
            <Encaixe>
              <AppDemo />
            </Encaixe>
          </div>
        </div>
      </div>
    </section>
  );
}
