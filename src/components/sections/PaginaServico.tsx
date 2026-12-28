import Image from "next/image";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/ui/JsonLd";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { getServicoData } from "@/lib/structured-data";

type Props = {
  caminho: string;
  titulo: string;
  resumo: string;
  local: "Brasil" | "Aracaju";
  intro: ReactNode;
  foto: { src: string; alt: string; width: number; height: number };
  botao: { texto: string; href: string; section: string };
  passos: { titulo: string; texto: string }[];
  assuntos: { titulo: string; texto: ReactNode }[];
};

const h2 = "cartaz text-[clamp(22px,6.4vw,28px)] md:text-[36px]";

/** Página leve de um serviço: explica por extenso o que a principal só resume. */
export function PaginaServico({ caminho, titulo, resumo, local, intro, foto, botao, passos, assuntos }: Props) {
  return (
    <>
      <JsonLd data={getServicoData({ caminho, nome: titulo, descricao: resumo, local })} />
      <Header base="/" />
      <main id="conteudo" className="px-5 pb-10 pt-[calc(var(--hdr)+24px)] text-fg md:pb-16 lg:px-8 lg:pt-[calc(var(--hdr)+56px)]">
        <div className="mx-auto grid max-w-[1400px] gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div>
            <h1 className="cartaz text-[clamp(32px,9.6vw,52px)] lg:text-[clamp(52px,5vw,84px)]">{titulo}</h1>
            <p className="mt-4 max-w-[56ch] text-lead text-fg-body lg:mt-6 lg:text-title lg:leading-normal">{intro}</p>
            <WhatsAppButton href={botao.href} section={botao.section} size="lg" icon={false} arrow className="mt-6 w-full sm:w-auto">
              {botao.texto}
            </WhatsAppButton>
          </div>
          <Image
            src={foto.src}
            alt={foto.alt}
            width={foto.width}
            height={foto.height}
            priority
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="h-auto w-full lg:sticky lg:top-24 lg:row-span-2 lg:max-h-[calc(100vh-8rem)] lg:w-auto lg:self-start lg:justify-self-end"
          />
          <div className="grid content-start gap-10 lg:gap-14">
            <section>
              <h2 className={h2}>Como funciona</h2>
              <ol className="mt-4 border-t border-fg">
                {passos.map((p, i) => (
                  <li key={p.titulo} className="grid grid-cols-[32px_1fr] border-b border-fg/20 py-3.5">
                    <span className="cartaz-sm pt-0.5 text-small">{i + 1}</span>
                    <div>
                      <h3 className="cartaz-sm text-[15px]">{p.titulo}</h3>
                      <p className="mt-1 max-w-[60ch] text-body text-fg-body">{p.texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            {assuntos.map((a) => (
              <section key={a.titulo}>
                <h2 className={h2}>{a.titulo}</h2>
                <div className="mt-3 max-w-[62ch] space-y-3 text-lead text-fg-body [&_a]:font-semibold [&_a]:text-fg [&_a]:underline [&_a]:underline-offset-4">
                  {a.texto}
                </div>
              </section>
            ))}
            <WhatsAppButton href={botao.href} section={`${botao.section}-fim`} size="lg" icon={false} arrow className="w-full sm:w-auto sm:justify-self-start">
              {botao.texto}
            </WhatsAppButton>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
