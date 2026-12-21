import { siteConfig } from "@/config/site";
import { whatsappLinks } from "@/lib/whatsapp";
import { HeroVideo } from "@/components/ui/HeroVideo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { AppDemo } from "@/components/ui/AppDemo";
import { Encaixe } from "@/components/ui/Encaixe";
import { palavras } from "@/components/ui/palavras-partes";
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

      {/* título: no celular fica na coluna da direita, embaixo do vídeo, fechando a primeira tela */}
      <div className="relative">
        <div className="ml-[var(--painel)] flex h-[100svh] flex-col px-4 pb-4 pt-[calc(var(--hdr)+var(--faixa)+16px)] md:px-6 lg:ml-[40vw] lg:h-auto lg:px-8 lg:pb-0 lg:pt-[calc(var(--hdr)+var(--faixa)+32px)]">
          <h1 className="lt-hero-pal font-display text-[clamp(28px,9vw,56px)] font-medium leading-[1.02] tracking-[-0.035em] text-fg lg:text-mega">
            {palavras([{ texto: "Treino montado por mim," }, { texto: "no seu celular.", destaque: true }])}
          </h1>
          <a
            href="#sobre"
            className="lt-entra mt-auto flex items-center justify-between border-t border-fg/15 pt-3 text-meta font-medium text-fg lg:hidden"
          >
            Role para conhecer
            <Icon name="arrow" className="h-4 w-4 rotate-90" />
          </a>
        </div>

        <div className="lt-entra flex flex-col gap-6 px-5 pb-12 pt-8 md:px-8 lg:ml-[40vw] lg:pb-8 lg:pt-10">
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
          <a
            href="#sobre"
            className="hidden items-center justify-between border-t border-fg/15 pt-4 text-body font-medium text-fg transition-colors hover:text-lime-ink lg:flex"
          >
            Role para conhecer
            <Icon name="arrow" className="h-4 w-4 rotate-90" />
          </a>
        </div>
      </div>

      {/* painel lima com o app: desce na esquerda depois da abertura */}
      <div
        id="app"
        className="lt-painel absolute left-0 top-[var(--hdr)] z-20 flex h-[calc(100svh-var(--hdr))] w-[var(--painel)] flex-col bg-lime text-onlime lg:bottom-0 lg:h-auto"
      >
        {/* no computador o celular fica preso na tela enquanto a pessoa rola até o título */}
        <div className="flex h-full flex-col lg:sticky lg:top-[var(--hdr)] lg:h-[calc(100svh-var(--hdr))]">
          <div className="flex h-10 flex-none items-center justify-between border-b border-onlime px-3 md:h-12 md:px-5">
            <span className="text-meta font-semibold md:text-body">O app do aluno</span>
            <span className="hidden font-mono text-meta sm:inline">Toque para testar</span>
          </div>
          <div className="min-h-0 flex-1 px-2 py-3 md:px-5 lg:py-6">
            <Encaixe>
              <AppDemo />
            </Encaixe>
          </div>
        </div>
      </div>
    </section>
  );
}
