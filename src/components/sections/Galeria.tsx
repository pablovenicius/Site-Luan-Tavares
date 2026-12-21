import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Tamanho real de cada foto: elas aparecem inteiras, sem cortar corpo nem rosto. */
const TAMANHO: Record<string, [number, number]> = {
  "/images/galeria/time-alunos.jpg": [960, 1200],
  "/images/galeria/alunos-academia.jpg": [720, 960],
  "/images/galeria/alunas-selfie.jpg": [720, 960],
  "/images/galeria/luan-aluna-cadeira.jpg": [589, 785],
  "/images/galeria/luan-supino-inclinado.jpg": [1000, 1333],
  "/images/galeria/luan-triceps-polia.jpg": [1000, 1333],
};

/** Fotos reais do Luan com alunos, em colunas (cada foto no formato original), com a legenda em etiqueta mono no canto. */
export function Galeria() {
  const fotos = siteConfig.photos.galeria;

  return (
    <section id="fotos" className="scroll-mt-[var(--hdr)] px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1400px] text-fg">
        <SectionLabel>Fotos · Luan e alunos</SectionLabel>
        <div className="columns-2 gap-1 lg:columns-3">
          {fotos.map((f, i) => {
            const [w, h] = TAMANHO[f.src] ?? [1000, 1250];
            return (
              <Reveal key={f.src} variant="wipe" delay={(i % 3) * 80} className="relative mb-1 break-inside-avoid bg-ink-alt">
                <Image src={f.src} alt={f.alt} width={w} height={h} sizes="(min-width: 1024px) 33vw, 50vw" className="block h-auto w-full" />
                {f.legenda && (
                  <span className="absolute bottom-0 right-0 bg-ink px-2 py-1 font-mono text-meta uppercase text-fg">{f.legenda}</span>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
