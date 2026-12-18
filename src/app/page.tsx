import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppDock } from "@/components/layout/WhatsAppDock";
import { Hero } from "@/components/sections/Hero";
import { Aplicativo } from "@/components/sections/Aplicativo";
import { Servicos } from "@/components/sections/Servicos";
import { Metodo } from "@/components/sections/Metodo";
import { Galeria } from "@/components/sections/Galeria";
import { Faq } from "@/components/sections/Faq";
import { Contato } from "@/components/sections/Contato";

export default function HomePage() {
  return (
    <>
      <Header />

      <main id="conteudo">
        <Hero />
        <Aplicativo />
        <Servicos />
        <Metodo />
        <Galeria />
        <Faq />
        <Contato />
      </main>

      <Footer />
      <WhatsAppDock />
    </>
  );
}
