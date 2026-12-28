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
        <div className="px-5 pb-7 pt-9 md:pb-10 md:pt-14 lg:flex lg:flex-col lg:py-20 lg:pl-[max(32px,calc((100vw-1400px)/2))] lg:pr-14">
          <Image src="/images/logo-luan-tavares-escuro.svg" alt="" width={4191} height={2067} unoptimized className="hidden h-auto w-[120px] md:block lg:w-[150px]" />
          <Palavras
            partes={[{ texto: "Meu\u00a0app. Seu\u00a0treino." }]}
            className="cartaz md:mt-6 max-w-[13ch] text-[clamp(32px,10.4vw,64px)] text-lime lg:text-[clamp(52px,5.2vw,92px)]"
          />
          <p className="mt-3 max-w-[46ch] text-body text-ink/85 md:mt-5 md:text-lead lg:text-title lg:leading-normal">
            Este aplicativo foi criado sob medida para a minha consultoria, com o meu nome e o meu jeito de treinar. Não é app
            genérico: o que você abre é o treino que eu montei para você.
          </p>
          <ul className="mt-5 grid grid-cols-2 md:mt-8 gap-x-5 border-t border-ink/25 lg:mt-12 lg:grid-cols-3 lg:gap-x-8">
            {recursos.map((r) => (
              <li key={r.titulo} className="flex items-center gap-2.5 border-b border-ink/15 py-2.5 md:block md:py-4">
                <Icon name={r.icone} className="h-5 w-5 flex-none text-lime md:h-6 md:w-6" />
                <h3 className="cartaz-sm text-[13px] md:mt-3 md:text-[14px]">{r.titulo}</h3>
                <p className="mt-1 hidden text-small leading-snug text-ink/75 md:block">{r.texto}</p>
              </li>
            ))}
          </ul>
          <WhatsAppButton href={whatsappLinks.online} section="app" size="lg" icon={false} arrow className="mt-5 md:mt-8 w-full sm:w-auto lg:self-start">
            Quero treinar pelo app
          </WhatsAppButton>
        </div>

        <div className="flex h-[clamp(620px,180vw,720px)] flex-col bg-lime px-4 pb-2 pt-4 md:h-[800px] md:pb-4 md:pt-5 text-onlime lg:h-auto lg:min-h-[800px] lg:px-8 lg:pb-6">
          <p className="cartaz-sm text-center text-small">Toque e teste o app</p>
          {/* o navegador só monta o app de demonstração quando ele chega perto da tela */}
          <div className="mt-2 min-h-0 flex-1 [content-visibility:auto] md:mt-4">
            <Encaixe>
              <AppDemo />
            </Encaixe>
          </div>
        </div>
      </div>
    </section>
  );
}
