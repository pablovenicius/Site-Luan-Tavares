import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Palavras } from "@/components/ui/Palavras";
import { EncaixeRolagem } from "@/components/ui/EncaixeRolagem";

const recursos = [
  { titulo: "Treino sob medida", texto: "Montado para a sua rotina e o seu objetivo." },
  { titulo: "Vídeo de cada exercício", texto: "Você vê a execução antes de fazer a série." },
  { titulo: "Séries e carga registradas", texto: "Marque cada série feita e acompanhe a sua evolução." },
  { titulo: "Chat comigo", texto: "Dúvida sobre exercício, dor ou mudança na rotina: é só chamar." },
] as const;

/** Quem é o Luan: frase grande, foto com os alunos e os dois jeitos de treinar, e o que vem no app. */
export function Aplicativo() {
  return (
    <section id="sobre" className="scroll-mt-[var(--hdr)] px-5 pb-16 pt-6 md:px-8 md:pb-24 lg:pt-10">
      <div className="mx-auto max-w-[1400px] text-fg">
        <SectionLabel>Quem sou</SectionLabel>
        <Palavras
          partes={[
            {
              texto: `Sou o Luan, personal trainer em ${siteConfig.city}. Monto o seu treino e acompanho cada série que você registra no app.`,
            },
          ]}
          className="max-w-[24ch] font-display text-h3 font-medium md:text-h2 lg:text-h1"
        />

        <div className="mt-12 hidden lg:block">
          <EncaixeRolagem
            foto={
              <Image
                src="/images/galeria/time-alunos.jpg"
                alt="Luan Tavares com um grupo de alunas e alunos após o treino"
                fill
                sizes="40vw"
                className="object-cover"
              />
            }
            blocos={[
              <div key="online" className="flex w-full flex-col justify-between bg-lime p-6 text-onlime">
                <p className="font-mono text-meta uppercase">Consultoria online</p>
                <div>
                  <p className="font-display text-h1 font-medium leading-none">Todo o Brasil</p>
                  <p className="mt-3 text-body text-onlime/80">Treino no app, vídeo de cada exercício e chat comigo.</p>
                </div>
              </div>,
              <div key="presencial" className="flex w-full flex-col justify-between bg-carbon p-6 text-[#F4F6F7]">
                <p className="font-mono text-meta uppercase">Personal presencial</p>
                <div>
                  <p className="font-display text-h1 font-medium leading-none">{siteConfig.city}</p>
                  <p className="mt-3 text-body text-[#B9BEC4]">Sessões individuais, comigo do seu lado.</p>
                </div>
              </div>,
            ]}
          />
        </div>

        <div className="mt-12 grid gap-1 lg:hidden">
          <Reveal variant="wipe" className="relative aspect-[4/5] overflow-hidden bg-ink-alt">
            <Image
              src="/images/galeria/time-alunos.jpg"
              alt="Luan Tavares com um grupo de alunas e alunos após o treino"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </Reveal>
          <div className="grid gap-1 sm:grid-cols-2">
            <Reveal variant="wipe" className="flex min-h-[240px] flex-col justify-between bg-lime p-5 text-onlime md:p-6">
              <p className="font-mono text-meta uppercase">Consultoria online</p>
              <div>
                <p className="font-display text-h2 font-medium leading-none">Todo o Brasil</p>
                <p className="mt-3 text-body text-onlime/80">Treino no app, vídeo de cada exercício e chat comigo.</p>
              </div>
            </Reveal>
            <Reveal variant="wipe" className="flex min-h-[240px] flex-col justify-between bg-carbon p-5 text-[#F4F6F7] md:p-6">
              <p className="font-mono text-meta uppercase">Personal presencial</p>
              <div>
                <p className="font-display text-h2 font-medium leading-none">{siteConfig.city}</p>
                <p className="mt-3 text-body text-[#B9BEC4]">Sessões individuais, comigo do seu lado.</p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-x-8 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4">
          {recursos.map((r, i) => (
            <Reveal key={r.titulo} delay={i * 60} className="border-t border-fg py-5">
              <p className="font-mono text-meta text-fg-subtle">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-6 font-display text-title font-medium">{r.titulo}</h3>
              <p className="mt-2 text-body text-fg-muted">{r.texto}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
