import { siteConfig } from "@/config/site";
import { whatsappLinks } from "@/lib/whatsapp";
import { faqItems } from "@/lib/structured-data";
import { Icon } from "@/components/icon-app";
import { LinkWa } from "@/components/ui/LinkWa";
import { Palavras } from "@/components/ui/Palavras";
import { FormContato } from "@/components/sections/Contato";

const titulo = "cartaz text-[clamp(25px,7.4vw,32px)] md:text-[52px] lg:text-[clamp(36px,3.6vw,60px)]";

/** Dúvidas e contato lado a lado no computador, um embaixo do outro no celular. */
export function DuvidasContato() {
  return (
    <section className="px-5 pb-9 md:pb-14 text-fg lg:px-8 lg:pb-20">
      <div className="mx-auto grid max-w-[1400px] items-start gap-9 md:gap-14 lg:grid-cols-2 lg:gap-20">
        <div id="faq">
          <Palavras partes={[{ texto: "Dúvidas" }]} className={titulo} />
          <div className="mt-4 border-t md:mt-7 border-fg">
            {faqItems.map((item) => (
              <details key={item.pergunta} className="group border-b border-fg/20">
                <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-4 py-2.5 md:min-h-[60px] md:py-3.5 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-body font-semibold leading-snug md:text-lead text-fg">{item.pergunta}</h3>
                  <Icon name="plus" className="h-5 w-5 flex-none transition-transform duration-300 group-open:rotate-45" strokeWidth={2} />
                </summary>
                <p className="max-w-[60ch] pb-5 text-body text-fg-body">{item.resposta}</p>
              </details>
            ))}
          </div>
        </div>
        <div id="contato">
          <Palavras partes={[{ texto: "Bora treinar?" }]} className={titulo} />
          <p className="mb-4 mt-2 max-w-[46ch] text-body md:mb-6 md:mt-4 md:text-lead text-fg-body">
            Deixe seu nome e WhatsApp que eu chamo você. Se preferir, me chame no{" "}
            <LinkWa href={whatsappLinks.geral} section="contato-numero" className="whitespace-nowrap font-semibold text-fg underline underline-offset-4">
              {siteConfig.whatsappDisplay}
            </LinkWa>
            .
          </p>
          <FormContato />
        </div>
      </div>
    </section>
  );
}
