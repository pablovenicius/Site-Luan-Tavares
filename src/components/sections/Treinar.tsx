import { siteConfig } from "@/config/site";
import { whatsappLinks } from "@/lib/whatsapp";
import { Palavras } from "@/components/ui/Palavras";
import { Reveal } from "@/components/ui/Reveal";
import { VideoLoop } from "@/components/ui/VideoLoop";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const passos = [
  { titulo: "Conversa", resto: "", texto: "Entendo seu objetivo, rotina, histórico e limitações." },
  { titulo: "Treino", resto: " montado", texto: "Ele aparece no app, com vídeo de cada exercício." },
  { titulo: "Execução", resto: "", texto: "Você marca as séries e a carga enquanto treina." },
  { titulo: "Ajuste", resto: "", texto: "Check-in toda semana, e eu mudo o que for preciso." },
] as const;

const jeitos = [
  {
    id: "online",
    nome: "Consultoria online",
    onde: "Todo o Brasil",
    texto: "Treino sob medida no app, check-in semanal e chat comigo. Na academia, em casa ou em viagem.",
    video: "cartao-online",
    rotulo: "Luan mostrando a execução dos exercícios na academia",
    botao: "Quero online",
    href: whatsappLinks.online,
  },
  {
    id: "presencial",
    nome: "Personal presencial",
    onde: siteConfig.city,
    texto: "Sessão individual comigo do seu lado, com a execução corrigida na hora.",
    video: "cartao-presencial",
    rotulo: "Luan acompanhando alunos durante o treino",
    botao: "Quero presencial",
    href: whatsappLinks.presencial,
  },
] as const;

/** Os dois jeitos de treinar (cartões com vídeo) e o passo a passo, numa seção só. */
export function Treinar() {
  return (
    <section id="treinar" className="px-5 py-9 md:py-14 text-fg lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-[1400px] gap-6 md:grid-cols-2 md:gap-5 lg:grid-cols-[1.1fr_1fr_1fr] lg:gap-5">
        <div className="flex flex-col md:col-span-2 lg:col-span-1 lg:pr-8">
          <Palavras partes={[{ texto: "Dois jeitos de treinar comigo" }]} className="cartaz text-[clamp(25px,7.4vw,32px)] md:text-[52px] lg:text-[clamp(36px,3.3vw,56px)]" />
          <p className="mt-2 max-w-[40ch] text-body md:mt-4 md:text-lead text-fg-body">
            Sou o Luan, personal trainer em {siteConfig.city}, <span className="whitespace-nowrap">CREF {siteConfig.cref}</span>. Os valores eu passo na conversa pelo WhatsApp.
          </p>
          <ol className="mt-4 grid grid-cols-2 gap-x-4 border-t border-fg md:mt-8 md:block lg:mt-auto">
            {passos.map((p, i) => (
              <li key={p.titulo} className="grid grid-cols-[18px_1fr] border-b border-fg/20 py-2.5 md:grid-cols-[32px_1fr] md:py-4">
                <span className="cartaz-sm pt-0.5 text-small">{i + 1}</span>
                <div>
                  <h3 className="cartaz-sm text-[15px]">
                    {p.titulo}
                    <span className="hidden md:inline">{p.resto}</span>
                  </h3>
                  <p className="col-span-2 mt-1 text-small leading-snug text-fg-body md:text-body">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* no celular os cartões passam para o lado; do tablet em diante entram na grade */}
        <div className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] md:contents [&::-webkit-scrollbar]:hidden">
        {jeitos.map((j, i) => (
          <Reveal key={j.id} delay={i * 120} className="group relative flex aspect-[4/5] w-[80vw] flex-none snap-start md:w-auto scroll-mt-24 flex-col justify-end overflow-hidden bg-carbon lg:aspect-[9/14]">
            <VideoLoop
              src={`/videos/${j.video}.mp4`}
              poster={`/videos/${j.video}.jpg`}
              rotulo={j.rotulo}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-carbon via-carbon/75 to-transparent" />
            <div id={j.id} className="relative p-4 text-ink md:p-5 lg:p-6">
              <p className="text-body font-semibold text-lime">{j.onde}</p>
              <h3 className="cartaz mt-1 text-[clamp(20px,6.2vw,26px)] md:text-[28px] lg:text-[clamp(24px,2.1vw,34px)]">{j.nome}</h3>
              <p className="mt-2 text-body md:mt-3 leading-snug">{j.texto}</p>
              <WhatsAppButton href={j.href} section={`servico-${j.id}`} icon={false} arrow className="mt-3 w-full md:mt-5 sm:w-auto">
                {j.botao}
              </WhatsAppButton>
            </div>
          </Reveal>
        ))}
        </div>
      </div>
    </section>
  );
}
