import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Fotos reais do Luan com alunos: mesmo formato, sem parallax, sem cortina, sem degradê por cima. */
export function Galeria() {
  const fotos = siteConfig.photos.galeria;

  return (
    <section id="fotos" className="mx-auto max-w-[1240px] px-5 pb-16 md:pb-24">
      <Reveal className="mb-10 max-w-[640px] md:mb-12">
        <SectionLabel>Fotos</SectionLabel>
        <h2 className="font-display text-h3 font-medium text-fg md:text-h2">
          Luan e seus <span className="text-lime">alunos.</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
        {fotos.map((f, i) => (
          <Reveal key={f.src} delay={(i % 3) * 60}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-card border border-white/10 bg-ink-card">
              <Image
                src={f.src}
                alt={f.alt}
                fill
                sizes="(min-width: 1024px) 380px, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
