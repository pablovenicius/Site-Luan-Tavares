import Image from "next/image";
import { siteConfig } from "@/config/site";
import { whatsappLinks } from "@/lib/whatsapp";
import { IconInstagram } from "@/components/icons";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { DevCredit } from "@/components/devcredit/DevCredit";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink px-5 pb-8 text-fg lg:px-8">
      <div className="mx-auto max-w-[1400px] border-t border-fg pt-6">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <Image
            src="/images/logo-luan-tavares-claro-1600.webp"
            alt={siteConfig.brand}
            width={1600}
            height={789}
            unoptimized
            className="h-auto w-[170px] md:w-[220px]"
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
            <WhatsAppButton href={whatsappLinks.geral} section="rodape">
              Chamar no WhatsApp
            </WhatsAppButton>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-between gap-2 text-meta text-fg-subtle">
          <p>
            © {year} {siteConfig.brand}
          </p>
          <p>
            CREF {siteConfig.cref} · {siteConfig.city}
          </p>
        </div>

        <div className="mt-6 border-t border-fg/15 pt-6">
          <DevCredit projeto="o site do Luan Tavares" />
        </div>
      </div>
    </footer>
  );
}
