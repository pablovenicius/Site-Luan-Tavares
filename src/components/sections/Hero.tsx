import { siteConfig } from "@/config/site";
import { whatsappLinks } from "@/lib/whatsapp";
import { HeroVideo } from "@/components/ui/HeroVideo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { AppDemo } from "@/components/ui/AppDemo";
import { Icon } from "@/components/icon-app";

/**
 * Primeira tela. Abertura (ver globals.css): o vídeo do Luan cobre a tela com o quadrado preto da logo no centro;
 * o quadrado vai para o canto, o vídeo encolhe para a faixa do alto e o painel lima com o app desce na esquerda.
 */
export function Hero() {
  return (
    <section className="relative bg-ink lg:min-h-[100svh]">
      <div id="topo" className="absolute top-0" />

      {/* faixa de vídeo: tela cheia na abertura, depois a faixa do alto */}
      <div className="lt-faixa z-10 overflow-hidden bg-carbon">
        <HeroVideo />
      </div>

      {/* título e ações */}
      <div className="relative px-5 pb-12 pt-[calc(var(--hdr)+var(--faixa)+28px)] md:px-8 lg:ml-[40vw] lg:flex lg:min-h-[100svh] lg:flex-col lg:pb-8 lg:pt-[calc(var(--hdr)+var(--faixa)+32px)]">
        <div className="lt-entra">
          <h1 className="font-display text-[44px] font-medium leading-[1] tracking-[-0.035em] text-fg sm:text-mega">
            Treino montado por mim, <span className="bg-lime box-decoration-clone px-1.5 text-onlime">no seu celular.</span>
          </h1>
        </div>

        <div className="lt-entra mt-8 flex flex-col gap-6 lg:mt-10">
          <div>
            <p className="max-w-[44ch] text-lead text-fg-muted">
              Consultoria online para todo o Brasil, com o treino no meu aplicativo. Em {siteConfig.city}, também atendo
              presencial.
            </p>
            <p className="mt-3 font-mono text-meta text-fg-subtle">Luan Tavares · Personal trainer · CREF {siteConfig.cref}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row [&>a]:whitespace-nowrap">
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
              Presencial em {siteConfig.city}
            </WhatsAppButton>
          </div>
        </div>

        <a
          href="#sobre"
          className="lt-entra mt-8 hidden items-center justify-between border-t border-fg/15 pt-4 text-body font-medium text-fg transition-colors hover:text-lime-ink lg:flex"
        >
          Role para conhecer
          <Icon name="arrow" className="h-4 w-4 rotate-90" />
        </a>
      </div>

      {/* painel lima com o app: desce na esquerda depois da abertura */}
      <div
        id="app"
        className="lt-painel relative z-20 flex flex-col bg-lime text-onlime lg:absolute lg:bottom-0 lg:left-0 lg:top-[var(--hdr)] lg:w-[40vw]"
      >
        {/* no computador o celular fica preso na tela enquanto a pessoa rola até o título */}
        <div className="flex flex-col lg:sticky lg:top-[var(--hdr)] lg:h-[calc(100svh-var(--hdr))]">
          <div className="flex h-12 flex-none items-center justify-between border-b border-onlime px-5">
            <span className="text-body font-semibold">O app do aluno</span>
            <span className="font-mono text-meta">Toque para testar</span>
          </div>
          <div className="flex flex-1 items-center justify-center px-5 py-10 lg:py-6">
            <AppDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
