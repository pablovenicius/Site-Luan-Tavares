"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { whatsappLinks } from "@/lib/whatsapp";
import { IconInstagram, IconWhatsApp } from "@/components/icons";
import { LinkWa } from "@/components/ui/LinkWa";
import { Icon } from "@/components/icon-app";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { cn } from "@/lib/cn";

// Capítulos do menu (o bloco lima abre a lista, como o painel de capítulos da referência).
const capitulos = [
  { n: "01", href: "#online", label: "Consultoria online" },
  { n: "02", href: "#presencial", label: "Presencial" },
  { n: "03", href: "#metodo", label: "Método" },
  { n: "04", href: "#faq", label: "Dúvidas" },
] as const;

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#fotos", label: "Fotos" },
  { href: "#contato", label: "Contato" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // o topo some ao rolar para baixo e volta ao rolar para cima (ou perto do início)
  useEffect(() => {
    let ultimo = window.scrollY;
    let raf = 0;
    const h = document.documentElement;
    const ver = () => {
      raf = 0;
      const y = window.scrollY;
      if (h.hasAttribute("data-intro") || y < 80 || y < ultimo - 4) h.classList.remove("lt-oculta");
      else if (y > ultimo + 4) h.classList.add("lt-oculta");
      ultimo = y;
    };
    const pede = () => {
      if (!raf) raf = requestAnimationFrame(ver);
    };
    addEventListener("scroll", pede, { passive: true });
    return () => {
      removeEventListener("scroll", pede);
      cancelAnimationFrame(raf);
      h.classList.remove("lt-oculta");
    };
  }, []);

  useEffect(() => {
    if (open) document.documentElement.classList.remove("lt-oculta");
  }, [open]);

  // fechado, o menu sai da ordem de Tab e dos leitores de tela
  useEffect(() => {
    if (menuRef.current) menuRef.current.inert = !open;
  }, [open]);

  // menu aberto: trava a página, foco no menu, Esc fecha, o resto sai do Tab
  useEffect(() => {
    if (!open) return;
    const botao = toggleRef.current;
    document.body.style.overflow = "hidden";
    const fora = Array.from(document.body.children).filter((el) => el !== menuRef.current) as HTMLElement[];
    fora.forEach((el) => (el.inert = true));
    const t = setTimeout(() => menuRef.current?.querySelector<HTMLElement>("button, a")?.focus(), 80);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      fora.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
      botao?.focus();
    };
  }, [open]);

  return (
    <>
      {/* bloco branco da logo: na abertura é o quadrado do centro, sobre o vídeo */}
      <a href="#topo" aria-label={`${siteConfig.brand}, início`} className="lt-logo block overflow-hidden border-b border-r border-fg/10 bg-ink">
        <Image
          src="/images/logo-luan-tavares-claro-1000.webp"
          unoptimized
          alt={siteConfig.brand}
          width={1000}
          height={507}
          sizes="(min-width: 768px) 440px, 76vw"
          priority
          className="lt-logo-img"
        />
        <span
          aria-hidden="true"
          className="lt-logo-rodape absolute inset-x-[8%] bottom-[7%] flex items-end justify-between gap-4 text-fg"
        >
          <span className="whitespace-nowrap font-mono text-[10px] leading-snug sm:text-meta">
            Personal trainer
            <br />
            CREF {siteConfig.cref}
          </span>
          <span className="font-display text-[clamp(26px,7vw,56px)] font-medium leading-none tracking-[-0.03em]">
            {siteConfig.city}
          </span>
        </span>
      </a>

      <header className="fixed inset-x-0 top-0 z-[100] flex h-[var(--hdr)] border-b border-fg/10 bg-ink pl-[var(--logo-w)] transition-[background-color,border-color,translate] duration-500">
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="menu-capitulos"
          onClick={() => setOpen(true)}
          className="lt-barra group flex flex-1 items-center justify-end gap-2 bg-lime px-3 sm:px-4 text-body font-semibold text-onlime transition-colors hover:bg-lime-soft md:px-5 w-[calc(var(--painel)-var(--logo-w))] flex-none"
        >
          Menu
          <Icon name="plus" className="hidden h-4 w-4 sm:block transition-transform duration-300 group-hover:rotate-90" strokeWidth={2} />
        </button>

        <nav
          aria-label="Navegação principal"
          className="lt-barra-fade flex flex-1 items-center justify-end gap-2 px-3 md:gap-7 md:px-5"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hidden text-body font-medium text-fg transition-colors hover:text-lime-ink md:inline">
              {l.label}
            </a>
          ))}
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener"
            aria-label={`Instagram @${siteConfig.instagram}`}
            className="grid h-10 w-10 place-items-center rounded-full border border-fg/15 text-fg transition-colors hover:border-lime-ink hover:text-lime-ink"
          >
            <IconInstagram className="h-[18px] w-[18px]" />
          </a>
          <LinkWa
            href={whatsappLinks.geral}
            section="header"
            aria-label="Chamar no WhatsApp"
            className="grid h-10 w-10 place-items-center rounded-full bg-lime text-onlime md:hidden"
          >
            <IconWhatsApp className="h-[18px] w-[18px]" />
          </LinkWa>
          <WhatsAppButton href={whatsappLinks.geral} section="header" size="md" className="!hidden !min-h-10 px-5 md:!inline-flex">
            Chamar no WhatsApp
          </WhatsAppButton>
        </nav>
      </header>

      {/* menu de capítulos: painel lima que desce na esquerda */}
      <div
        ref={menuRef}
        id="menu-capitulos"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          "fixed left-0 top-0 z-[130] flex h-[100svh] w-full flex-col bg-lime text-onlime transition-transform duration-700 ease-[cubic-bezier(.76,0,.24,1)] lg:w-[40vw]",
          open ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <div className="flex h-[var(--hdr)] flex-none items-center justify-between border-b border-onlime/80 px-5">
          <span className="text-body font-semibold">Luan Tavares · Personal trainer</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fechar menu"
            className="-mr-2 grid h-11 w-11 place-items-center"
          >
            <Icon name="close" className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        <nav aria-label="Capítulos" className="mt-auto px-4 md:px-5">
          {capitulos.map((c, i) => (
            <a
              key={c.href}
              href={c.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${280 + i * 70}ms` : "0ms" }}
              className={cn(
                "group relative flex items-start border-b border-onlime py-2 transition-[opacity,transform] duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              )}
            >
              {/* preenchimento preto que corre da esquerda no hover, como na referência */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-full origin-left scale-x-0 bg-carbon transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
              <span className="relative px-3 font-display text-[clamp(40px,5.2vw,76px)] font-medium leading-[1.05] tracking-[-0.035em] transition-colors duration-300 group-hover:text-[#F4F6F7] group-focus-visible:text-[#F4F6F7]">
                {c.label}
              </span>
              <span className="relative mt-3 font-mono text-small transition-colors duration-300 group-hover:text-[#F4F6F7]">
                {c.n}
              </span>
            </a>
          ))}
        </nav>

        <div className="grid gap-3 px-5 pb-[calc(20px+env(safe-area-inset-bottom))] pt-6">
          <a
            href={whatsappLinks.geral}
            target="_blank"
            rel="noopener"
            data-wa="menu"
            className="flex min-h-[56px] items-center justify-between bg-carbon px-5 text-body font-semibold text-[#F4F6F7] md:hidden"
          >
            Chamar no WhatsApp
            <Icon name="arrow" className="h-5 w-5" />
          </a>
          <p className="font-mono text-meta">
            © {new Date().getFullYear()} Luan Tavares · CREF {siteConfig.cref} · {siteConfig.city}
          </p>
        </div>
      </div>
    </>
  );
}
