"use client";

import { useEffect, useState } from "react";
import { whatsappLinks } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/analytics";
import { IconWhatsApp } from "@/components/icons";
import { cn } from "@/lib/cn";

/** Botão redondo flutuante (só no computador), depois da primeira tela. No celular não há barra fixa (pedido do cliente). */
export function WhatsAppDock() {
  const [show, setShow] = useState(false);

  // aparece depois da primeira tela e some do contato em diante, que já tem o botão
  useEffect(() => {
    const onScroll = () => {
      const contato = document.getElementById("contato");
      const antes = !contato || contato.getBoundingClientRect().top > window.innerHeight * 0.7;
      setShow(window.scrollY > window.innerHeight * 0.7 && antes);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a
        href={whatsappLinks.geral}
        target="_blank"
        rel="noopener"
        aria-label="Chamar no WhatsApp"
        data-wa="flutuante"
        onClick={() => trackWhatsAppClick("flutuante")}
        className={cn(
          "fixed bottom-6 right-6 z-[95] hidden h-[60px] w-[60px] place-items-center bg-carbon text-lime transition-[opacity,transform] duration-300 md:grid",
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        )}
      >
        <IconWhatsApp className="h-7 w-7" />
      </a>

    </>
  );
}
