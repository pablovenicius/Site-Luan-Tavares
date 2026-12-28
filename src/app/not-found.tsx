import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { paginas } from "@/config/site";

export const metadata: Metadata = { title: "Página não encontrada | Luan Tavares", robots: { index: false } };

export default function NaoEncontrada() {
  return (
    <>
      <Header base="/" />
      <main id="conteudo" className="mx-auto max-w-[1400px] px-5 pb-16 pt-[calc(var(--hdr)+40px)] text-fg lg:px-8 lg:pt-[calc(var(--hdr)+80px)]">
        <h1 className="cartaz text-[clamp(32px,9.6vw,72px)]">Página não encontrada</h1>
        <p className="mt-4 max-w-[46ch] text-lead text-fg-body">O endereço mudou ou foi digitado errado. Escolha para onde ir:</p>
        <ul className="mt-6 border-t border-fg">
          {[{ href: "/", label: "Página principal" }, ...paginas].map((p) => (
            <li key={p.href} className="border-b border-fg/20">
              <a href={p.href} className="flex min-h-[56px] items-center text-lead font-semibold underline-offset-4 hover:underline">
                {p.label}
              </a>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
