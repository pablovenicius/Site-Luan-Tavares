import Image from "next/image";
import { siteConfig } from "@/config/site";
import { whatsappLinks } from "@/lib/whatsapp";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { List, ListRow } from "@/components/ui/base";

const recursos = [
  { icon: "target", titulo: "Treino sob medida", texto: "Montado para a sua rotina e o seu objetivo." },
  { icon: "play", titulo: "Vídeo de cada exercício", texto: "Você vê a execução antes de fazer a série." },
  { icon: "dumbbell", titulo: "Séries e carga registradas", texto: "Marque cada série feita e acompanhe a sua evolução." },
  { icon: "chat", titulo: "Chat comigo", texto: "Dúvida sobre exercício, dor ou mudança na rotina: é só chamar." },
] as const;

/** Telas reais do app do aluno (prints de luan-app). Nada desenhado em código. */
const telas = [
  { src: "/images/app/treino.jpg", alt: "Tela de treino do app: exercício, séries, repetições, carga e descanso cronometrado", legenda: "Treino do dia, com descanso cronometrado" },
  { src: "/images/app/chat.jpg", alt: "Tela de chat do app para falar com o Luan", legenda: "Chat direto comigo" },
] as const;

/** Quem é o Luan + o aplicativo, com prints reais. */
export function Aplicativo() {
  return (
    <section id="sobre" className="border-y border-white/[.07] bg-ink-alt">
      <div className="mx-auto grid max-w-[1240px] items-center gap-x-20 gap-y-12 px-5 py-16 md:py-24 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <Reveal>
            <SectionLabel>Sobre</SectionLabel>
            <h2 className="font-display text-h3 font-medium text-fg md:text-h2">
              Sou o Luan. Seu treino fica <span className="text-lime">no meu app.</span>
            </h2>
            <p className="mt-5 max-w-[56ch] text-lead text-fg-muted">
              Sou personal trainer em {siteConfig.city}, CREF {siteConfig.cref}. Na consultoria online, você recebe o
              treino no aplicativo e eu acompanho de perto: vejo o que você registra e ajusto quando precisa.
            </p>
          </Reveal>

          <Reveal className="mt-8">
            <List>
              {recursos.map((r) => (
                <ListRow key={r.titulo} icon={r.icon} title={r.titulo} desc={r.texto} />
              ))}
            </List>
          </Reveal>

          <Reveal className="mt-8">
            <WhatsAppButton href={whatsappLinks.online} section="sobre" arrow className="w-full sm:w-auto">
              Quero a consultoria online
            </WhatsAppButton>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          {telas.map((t, i) => (
            <Reveal key={t.src} delay={i * 70} as="figure" className={i === 1 ? "mt-10" : ""}>
              <div className="overflow-hidden rounded-block border border-white/10 bg-ink">
                <Image src={t.src} alt={t.alt} width={294} height={637} sizes="(min-width: 1024px) 260px, 45vw" className="h-auto w-full" />
              </div>
              <figcaption className="mt-3 text-small text-fg-subtle">{t.legenda}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
