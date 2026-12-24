"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteConfig, navLinks } from "@/config/site";
import { whatsappLinks } from "@/lib/whatsapp";
import { IconInstagram, IconMenu, IconWhatsApp } from "@/components/icons";
import { LinkWa } from "@/components/ui/LinkWa";
import { Icon } from "@/components/icon-app";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { cn } from "@/lib/cn";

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
      <a href="#topo" aria-label={`${siteConfig.brand}, início`} className="lt-logo block overflow-hidden bg-ink">
        <Image
          src="/images/logo-luan-tavares-claro-1600.webp"
          unoptimized
          alt={siteConfig.brand}
          width={1600}
          height={789}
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

      <header className="fixed inset-x-0 top-0 z-[100] flex h-[var(--hdr)] bg-ink pl-[var(--logo-w)]">
        <nav aria-label="Navegação principal" className="lt-barra-fade flex flex-1 items-center justify-end gap-2 px-4 lg:gap-8 lg:px-8">
          <div className="mr-auto hidden items-center gap-8 pl-6 lg:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="cartaz-sm text-[13px] text-fg underline-offset-8 hover:underline">
                {l.label}
              </a>
            ))}
          </div>
          <LinkWa
            href={whatsappLinks.geral}
            section="header"
            aria-label="Chamar no WhatsApp"
            className="grid h-11 w-11 place-items-center bg-lime text-onlime lg:hidden"
          >
            <IconWhatsApp className="h-5 w-5" />
          </LinkWa>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="menu-capitulos"
            aria-label="Abrir menu"
            onClick={() => setOpen(true)}
            className="grid h-11 w-11 place-items-center bg-carbon text-ink lg:hidden"
          >
            <IconMenu className="h-5 w-5" />
          </button>
          <WhatsAppButton href={whatsappLinks.geral} section="header" arrow icon={false} className="!hidden lg:!inline-flex">
            Quero treinar
          </WhatsAppButton>
        </nav>
      </header>

      {/* menu do celular: painel lima que desce de cima */}
      <div
        ref={menuRef}
        id="menu-capitulos"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          "fixed left-0 top-0 z-[130] flex h-[100svh] w-full flex-col bg-lime text-onlime transition-transform duration-700 ease-[cubic-bezier(.76,0,.24,1)] lg:hidden",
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
          {navLinks.map((c, i) => (
            <a
              key={c.href}
              href={c.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${280 + i * 70}ms` : "0ms" }}
              className={cn(
                "flex items-center justify-between border-b border-onlime py-4 transition-[opacity,transform] duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              )}
            >
              <span className="cartaz text-[clamp(26px,8vw,44px)]">{c.label}</span>
              <Icon name="arrow" className="h-6 w-6 -rotate-45" />
            </a>
          ))}
        </nav>

        <div className="grid gap-3 px-5 pb-[calc(20px+env(safe-area-inset-bottom))] pt-6">
          <a
            href={whatsappLinks.geral}
            target="_blank"
            rel="noopener"
            data-wa="menu"
            className="flex min-h-[56px] items-center justify-between bg-carbon px-5 cartaz-sm text-small text-ink"
          >
            Chamar no WhatsApp
            <Icon name="arrow" className="h-5 w-5" />
          </a>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noopener" className="flex min-h-[44px] items-center gap-3 text-body font-semibold">
            <IconInstagram className="h-5 w-5" />@{siteConfig.instagram}
          </a>
          <p className="text-meta">
            © {new Date().getFullYear()} Luan Tavares · CREF {siteConfig.cref} · {siteConfig.city}
          </p>
        </div>
      </div>
    </>
  );
}
