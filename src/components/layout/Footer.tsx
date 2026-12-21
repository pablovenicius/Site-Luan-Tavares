import Image from "next/image";
import { siteConfig, navLinks } from "@/config/site";
import { whatsappLinks } from "@/lib/whatsapp";
import { IconInstagram } from "@/components/icons";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { DevCredit } from "@/components/devcredit/DevCredit";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink px-5 pb-10 text-fg md:px-8">
      <div className="mx-auto max-w-[1400px] border-t border-fg pt-6">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <Image
            src="/images/logo-luan-tavares-claro-hd.webp"
            alt={siteConfig.brand}
            width={720}
            height={365}
            sizes="220px"
            className="h-auto w-[170px] md:w-[220px]"
          />
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener"
              aria-label={`Instagram @${siteConfig.instagram}`}
              className="grid h-12 w-12 place-items-center rounded-full border border-fg/20 transition-colors hover:border-fg"
            >
              <IconInstagram className="h-5 w-5" />
            </a>
            <WhatsAppButton href={whatsappLinks.geral} section="rodape">
              Chamar no WhatsApp
            </WhatsAppButton>
          </div>
        </div>

        <nav aria-label="Rodapé" className="mt-10 grid grid-cols-2 border-t border-fg/15 sm:grid-cols-3 lg:grid-cols-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="flex min-h-[52px] items-center border-b border-fg/15 text-body font-medium transition-colors hover:text-lime-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="mt-6 flex flex-wrap justify-between gap-2 font-mono text-meta uppercase text-fg-subtle">
          <p>
            © {year} {siteConfig.brand}
          </p>
          <p>
            CREF {siteConfig.cref} · {siteConfig.city}
          </p>
        </div>

        <div className="mt-8 border-t border-fg/15 pt-8">
          <DevCredit projeto="o site do Luan Tavares" />
        </div>
      </div>
    </footer>
  );
}
