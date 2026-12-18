import { siteConfig } from "@/config/site";
import { whatsappLinks } from "@/lib/whatsapp";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { List, ListRow } from "@/components/ui/base";
import { AppDemo } from "@/components/ui/AppDemo";

const recursos = [
  { icon: "target", titulo: "Treino sob medida", texto: "Montado para a sua rotina e o seu objetivo." },
  { icon: "play", titulo: "Vídeo de cada exercício", texto: "Você vê a execução antes de fazer a série." },
  { icon: "dumbbell", titulo: "Séries e carga registradas", texto: "Marque cada série feita e acompanhe a sua evolução." },
  { icon: "chat", titulo: "Chat comigo", texto: "Dúvida sobre exercício, dor ou mudança na rotina: é só chamar." },
] as const;

/** Quem é o Luan + o aplicativo (celular tocável com as telas do app). */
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

        <Reveal>
          <AppDemo />
        </Reveal>
      </div>
    </section>
  );
}
