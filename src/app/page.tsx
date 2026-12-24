import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppDock } from "@/components/layout/WhatsAppDock";
import { Hero } from "@/components/sections/Hero";
import { Faixa } from "@/components/sections/Faixa";
import { Treinar } from "@/components/sections/Treinar";
import { Aplicativo } from "@/components/sections/Aplicativo";
import { Galeria } from "@/components/sections/Galeria";
import { DuvidasContato } from "@/components/sections/DuvidasContato";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Faixa />
        <Treinar />
        <Aplicativo />
        <Galeria />
        <DuvidasContato />
      </main>
      <Footer />
      <WhatsAppDock />
    </>
  );
}
