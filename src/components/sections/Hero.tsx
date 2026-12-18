import { siteConfig } from "@/config/site";
import { whatsappLinks } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { HeroVideo } from "@/components/ui/HeroVideo";

/**
 * Primeira tela: vídeo real do Luan com escurecimento sólido (sem luz colorida),
 * título na escala do app e uma única ação lima.
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div id="topo" className="absolute top-0" />
      <HeroVideo />
      {/* Só escurece embaixo, onde fica o texto: o resto do vídeo aparece limpo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-[62%] bg-gradient-to-t from-ink via-ink/75 to-transparent md:h-[58%]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-20 h-28 bg-gradient-to-b from-ink/60 to-transparent" />

      <div className="mx-auto flex min-h-[100svh] max-w-[1240px] items-end px-5 pb-10 pt-28 md:min-h-[88svh] md:pb-14">
        <div className="max-w-[760px] animate-fade-up">
          <h1 className="font-display text-h3 font-medium text-fg sm:text-h2 lg:text-h1">
            Treino montado por mim, <span className="text-lime">no seu celular.</span>
          </h1>

          <p className="mt-4 hidden max-w-[52ch] text-lead text-fg-muted sm:block">
            Consultoria online para todo o Brasil e treino presencial em {siteConfig.city}.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
            <WhatsAppButton href={whatsappLinks.online} section="hero" size="lg" arrow className="w-full sm:w-auto">
              Quero a consultoria online
            </WhatsAppButton>
            <WhatsAppButton
              href={whatsappLinks.presencial}
              section="hero-presencial"
              variant="outline"
              size="lg"
              icon={false}
              className="hidden sm:inline-flex"
            >
              Treino presencial em {siteConfig.city}
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
