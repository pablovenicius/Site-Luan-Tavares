import { siteConfig } from "@/config/site";
import { whatsappLinks } from "@/lib/whatsapp";
import { HeroVideo } from "@/components/ui/HeroVideo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

/** Primeira tela: clipe em tela cheia e o título-cartaz embaixo, para não cobrir o rosto de ninguém. */
export function Hero() {
  return (
    <section id="topo" className="relative flex h-[100svh] min-h-[560px] flex-col justify-end overflow-hidden bg-carbon">
      <HeroVideo />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-carbon via-carbon/65 to-transparent" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-6 text-ink lg:px-8 lg:pb-12 lg:text-center">
        <h1 className="cartaz text-[clamp(40px,13vw,92px)] text-lime lg:text-[clamp(56px,6.9vw,124px)]">
          Treino montado <span className="lg:block">por mim</span>
        </h1>
        <div>
          <p className="mt-4 max-w-[36ch] text-lead font-semibold leading-snug lg:mx-auto lg:max-w-none lg:text-title">
            Consultoria online no seu celular, para todo o Brasil. Personal presencial em {siteConfig.city}.
          </p>
          <div className="mt-5 grid gap-2 sm:flex lg:mt-7 lg:justify-center lg:gap-4">
            <WhatsAppButton href={whatsappLinks.online} section="hero-online" size="lg" icon={false} arrow>
              Quero a consultoria
            </WhatsAppButton>
            <WhatsAppButton href={whatsappLinks.presencial} section="hero-presencial" size="lg" variant="branco" icon={false} arrow>
              Presencial em {siteConfig.city}
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
