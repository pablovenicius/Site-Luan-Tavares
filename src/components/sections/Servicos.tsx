import { whatsappLinks } from "@/lib/whatsapp";
import { Icon } from "@/components/icon-app";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Selo } from "@/components/ui/base";
import { cn } from "@/lib/cn";

const servicos = [
  {
    titulo: "Consultoria online",
    subtitulo: "De qualquer cidade, com o treino no meu aplicativo.",
    itens: ["Treino sob medida no app", "Vídeo de cada exercício", "Chat comigo e check-in semanal", "Academia, casa ou viagem"],
    cta: "Quero a consultoria online",
    href: whatsappLinks.online,
    section: "servico-online",
    destaque: true,
  },
  {
    titulo: "Personal presencial",
    subtitulo: "Sessões individuais em Aracaju, comigo do seu lado.",
    itens: ["Treino individual", "Correção da execução na hora", "Ajustes conforme a sua evolução"],
    cta: "Quero treinar presencial",
    href: whatsappLinks.presencial,
    section: "servico-presencial",
    destaque: false,
  },
];

export function Servicos() {
  return (
    <section id="servicos" className="mx-auto max-w-[1240px] px-5 py-16 md:py-24">
      <Reveal className="mb-10 max-w-[640px] md:mb-12">
        <SectionLabel>Serviços</SectionLabel>
        <h2 className="font-display text-h3 font-medium text-fg md:text-h2">
          Duas formas de <span className="text-lime">treinar comigo.</span>
        </h2>
        <p className="mt-5 text-lead text-fg-muted">
          A consultoria online funciona de qualquer cidade, pelo aplicativo. Em Aracaju, também atendo presencial. Os
          valores eu passo na conversa pelo WhatsApp.
        </p>
      </Reveal>

      <div className="grid gap-4 md:gap-6 lg:grid-cols-[1.2fr_1fr]">
        {servicos.map((s, i) => (
          <Reveal key={s.titulo} delay={i * 70} className="h-full">
            <article
              className={cn(
                "flex h-full flex-col rounded-block border p-6 transition-colors duration-300 sm:p-8",
                s.destaque ? "border-lime/40 bg-ink-card" : "border-white/[.09] bg-ink-alt hover:border-lime/40",
              )}
            >
              {s.destaque && (
                <div className="mb-4">
                  <Selo>Foco principal</Selo>
                </div>
              )}
              <h3 className="font-display text-h3 font-medium text-fg">{s.titulo}</h3>
              <p className="mt-2 text-body text-fg-subtle">{s.subtitulo}</p>

              <ul className="mb-8 mt-6 grid gap-3">
                {s.itens.map((item) => (
                  <li key={item} className="flex gap-3 text-body text-fg-muted">
                    <Icon name="check" className="mt-1 h-4 w-4 flex-none text-lime" />
                    {item}
                  </li>
                ))}
              </ul>

              <WhatsAppButton
                href={s.href}
                section={s.section}
                variant={s.destaque ? "solid" : "outline"}
                icon={s.destaque}
                arrow
                className="mt-auto w-full"
              >
                {s.cta}
              </WhatsAppButton>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
