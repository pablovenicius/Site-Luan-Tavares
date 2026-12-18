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
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-ink/70 md:bg-ink/60" />

      <div className="mx-auto flex min-h-[100svh] max-w-[1240px] items-end px-5 pb-12 pt-28 md:min-h-[88svh] md:items-center md:pb-16">
        <div className="max-w-[820px] animate-fade-up">
          <p className="mb-5 flex items-center gap-2.5 text-small font-medium text-lime">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Consultoria online · Todo o Brasil
          </p>

          <h1 className="font-display text-h3 font-medium text-fg sm:text-h2 lg:text-h1">
            Treino montado por mim, <span className="text-lime">no seu celular.</span>
          </h1>

          <p className="mt-5 max-w-[46ch] text-lead text-fg-muted">
            Na consultoria online você recebe o treino no meu aplicativo, com vídeo de cada exercício, registro de
            carga e chat comigo. Em {siteConfig.city}, também atendo presencial.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppButton href={whatsappLinks.online} section="hero" size="lg" arrow className="w-full sm:w-auto">
              Quero a consultoria online
            </WhatsAppButton>
            <WhatsAppButton
              href={whatsappLinks.presencial}
              section="hero-presencial"
              variant="outline"
              size="lg"
              icon={false}
              className="w-full sm:w-auto"
            >
              Treino presencial em {siteConfig.city}
            </WhatsAppButton>
          </div>

          <p className="mt-6 font-mono text-meta text-fg-subtle">
            Luan Tavares · Personal trainer em {siteConfig.city} · CREF {siteConfig.cref}
          </p>
        </div>
      </div>
    </section>
  );
}
