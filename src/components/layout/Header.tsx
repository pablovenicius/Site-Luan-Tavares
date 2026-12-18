"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteConfig, navLinks } from "@/config/site";
import { whatsappLinks } from "@/lib/whatsapp";
import { IconMenu, IconClose, IconInstagram } from "@/components/icons";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { cn } from "@/lib/cn";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [ativa, setAtiva] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // seção visível no meio da tela: marca o link correspondente
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace("#", ""));
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setAtiva(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  // encolhe ao rolar; esconde ao descer e volta ao subir
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > last && y > 420);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // menu mobile aberto: o resto da página sai do Tab, o foco vai para o menu e Esc fecha
  useEffect(() => {
    if (!open) return;
    const fora = Array.from(document.body.children).filter(
      (el) => el !== headerRef.current && el !== menuRef.current
    ) as HTMLElement[];
    fora.forEach((el) => (el.inert = true));
    // espera o menu ficar visível antes de focar o primeiro link
    let ativo = true;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (ativo) menuRef.current?.querySelector<HTMLElement>("a")?.focus();
      })
    );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      ativo = false;
      fora.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-colors duration-300",
          scrolled ? "border-b border-white/[.07] bg-ink/95" : "bg-transparent",
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 min-[360px]:gap-6 min-[360px]:px-5",
            scrolled ? "py-2" : "py-3.5 md:py-5"
          )}
        >
          <a href="#topo" aria-label={`${siteConfig.brand}, início`} className="flex items-center gap-3">
            <Image
              src={siteConfig.logo}
              alt={siteConfig.brand}
              width={4311}
              height={2187}
              sizes="140px"
              priority
              className={cn("w-auto transition-[height] duration-300", scrolled ? "h-[40px] min-[360px]:h-[44px] md:h-[54px]" : "h-[48px] min-[360px]:h-[56px] md:h-[68px]")}
            />
          </a>

          <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={ativa === l.href.replace("#", "") ? "true" : undefined}
                className={cn(
                  "group relative py-1 text-sm font-semibold transition-colors hover:text-fg",
                  ativa === l.href.replace("#", "") ? "text-fg" : "text-fg-muted"
                )}
              >
                {l.label}
                <span className={cn("absolute inset-x-0 -bottom-0.5 h-px origin-left bg-lime transition-transform duration-300 group-hover:scale-x-100",
                    ativa === l.href.replace("#", "") ? "scale-x-100" : "scale-x-0"
                  )} />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener"
              aria-label={`Instagram @${siteConfig.instagram}`}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-fg-muted transition-colors hover:border-lime/50 hover:text-lime"
            >
              <IconInstagram className="h-5 w-5" />
            </a>
            <div className="hidden md:block">
              <WhatsAppButton href={whatsappLinks.geral} section="header" size="md">
                Chamar no WhatsApp
              </WhatsAppButton>
            </div>
            <button
              ref={toggleRef}
              type="button"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-fg md:hidden"
            >
              {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* menu mobile em tela cheia */}
      <div
        ref={menuRef}
        id="menu-mobile"
        className={cn(
          "fixed inset-0 z-[99] flex flex-col justify-center bg-ink px-8 transition-[opacity,visibility] duration-300 md:hidden",
          open ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <nav aria-label="Menu" className="grid gap-1">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              className={cn(
                "border-b border-white/[.07] py-5 font-display text-h3 font-medium text-fg transition-[transform,opacity,color] duration-500 focus-visible:text-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime",
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mt-10 grid gap-4">
          <WhatsAppButton
            href={whatsappLinks.geral}
            section="menu-mobile"
            size="lg"
            className="w-full"
          >
            Chamar no WhatsApp
          </WhatsAppButton>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener"
            aria-label={`Instagram @${siteConfig.instagram}`}
            className="flex items-center justify-center gap-2.5 rounded-full border border-white/15 py-3.5 text-sm font-semibold text-fg-muted"
          >
            <IconInstagram className="h-5 w-5 text-lime" />
          </a>
        </div>
      </div>
    </>
  );
}
