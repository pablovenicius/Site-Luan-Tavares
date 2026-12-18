import { faqItems } from "@/lib/structured-data";
import { Icon } from "@/components/icon-app";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Dúvidas como lista com divisórias (padrão do app). Abre no lugar; o indicador é a seta. */
export function Faq() {
  return (
    <section id="faq" className="border-y border-white/[.07] bg-ink-alt">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 md:py-24 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel>Dúvidas</SectionLabel>
          <h2 className="font-display text-h3 font-medium text-fg md:text-h2">
            Antes de <span className="text-lime">começar.</span>
          </h2>
        </Reveal>

        <Reveal className="divide-y divide-white/[.07] border-y border-white/[.07]">
          {faqItems.map((item, i) => (
            <details key={item.pergunta} className="group" open={i === 0}>
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-lead font-semibold text-fg transition-colors hover:text-lime [&::-webkit-details-marker]:hidden">
                <h3>{item.pergunta}</h3>
                <Icon
                  name="chevron"
                  className="h-5 w-5 flex-none text-fg-subtle transition-transform duration-300 group-open:rotate-90 group-open:text-lime"
                />
              </summary>
              <p className="max-w-[60ch] pb-6 text-lead text-fg-muted">{item.resposta}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
