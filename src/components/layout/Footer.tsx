import Image from "next/image";
import { paginas, siteConfig } from "@/config/site";
import { whatsappLinks } from "@/lib/whatsapp";
import { IconInstagram } from "@/components/icons";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { DevCredit } from "@/components/devcredit/DevCredit";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink px-5 pb-5 md:pb-8 text-fg lg:px-8">
      <div className="mx-auto max-w-[1400px] border-t border-fg pt-4 md:pt-6">
        <div className="flex items-end justify-between gap-6 md:grid md:grid-cols-[1fr_auto] md:items-end">
          <Image
            src="/images/logo-luan-tavares-claro.svg"
            alt={siteConfig.brand}
            width={4191}
            height={2067}
            unoptimized
            className="h-auto w-[120px] md:w-[220px]"
          />
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener"
              aria-label={`Instagram @${siteConfig.instagram}`}
              className="grid h-12 w-12 place-items-center border border-fg transition-colors hover:bg-fg hover:text-ink"
            >
              <IconInstagram className="h-5 w-5" />
            </a>
            <WhatsAppButton href={whatsappLinks.geral} section="rodape" className="!hidden md:!inline-flex">
              Chamar no WhatsApp
            </WhatsAppButton>
          </div>
        </div>

        <nav aria-label="Serviços" className="mt-3 flex flex-wrap gap-x-6 md:mt-6">
          {paginas.map((p) => (
            <a key={p.href} href={p.href} className="flex min-h-[44px] items-center text-small font-semibold text-fg underline underline-offset-4">
              {p.label}
            </a>
          ))}
        </nav>

        <div className="mt-1 flex flex-wrap justify-between gap-2 text-meta text-fg-subtle">
          <p>
            © {year} {siteConfig.brand}
          </p>
          <p>
            CREF {siteConfig.cref} · {siteConfig.city}
          </p>
        </div>

        <div className="mt-3 border-t border-fg/15 pt-4 md:mt-6 md:pt-6">
          <DevCredit projeto="o site do Luan Tavares" />
        </div>
      </div>
    </footer>
  );
}
