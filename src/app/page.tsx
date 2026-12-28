import { JsonLd } from "@/components/ui/JsonLd";
import { getFaqData } from "@/lib/structured-data";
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
      {/* capa do vídeo da primeira tela: chega junto com o título */}
      <link rel="preload" as="image" href="/videos/abertura-celular.webp" media="(max-width: 1023px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/videos/abertura-computador.webp" media="(min-width: 1024px)" fetchPriority="high" />
      <JsonLd data={getFaqData()} />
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
