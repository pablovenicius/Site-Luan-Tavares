import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { btnClass, Card, Em, H2, List, ListRow, Numero, Selo } from "@/components/ui/base";
import { Icon, type IconName } from "@/components/icon-app";
import * as Old from "@/components/icons";

// Quadro de aprovação da etapa 2 (ponte app → site). Página interna: não indexar, não linkar, apagar antes de publicar.
export const metadata: Metadata = { title: "Ponte app → site", robots: { index: false, follow: false } };

function Linha({ nome, app, site, nota }: { nome: string; app: string; site: React.ReactNode; nota: string }) {
  return (
    <section className="grid gap-6 border-t border-white/[.07] py-10 md:grid-cols-[180px_294px_1fr] md:gap-10">
      <div>
        <h2 className="font-display text-title font-medium text-fg">{nome}</h2>
        <p className="mt-2 text-small text-subtle">{nota}</p>
      </div>
      <figure>
        <figcaption className="mb-2 font-mono text-meta text-subtle">App (print real)</figcaption>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/ponte/app-${app}.png`} alt="" width={294} className="rounded-card border border-white/[.09]" />
      </figure>
      <div>
        <div className="mb-2 font-mono text-meta text-subtle">Site (componente novo)</div>
        {site}
      </div>
    </section>
  );
}

// classes usadas dinamicamente abaixo: text-h1 text-h2 text-h3 text-title text-lead text-body text-small text-meta
const iconesApp: IconName[] = ["dumbbell", "chart", "chat", "play", "check", "arrow", "clipboard", "target", "clock", "users"];

export default function Ponte() {
  return (
    <main className="mx-auto max-w-[1120px] px-5 py-12 font-sans text-lead text-fg-muted">
      <SectionLabel>Etapa 2</SectionLabel>
      <h1 className="font-display text-h2 font-medium text-fg">
        Ponte do app para o <Em>site</Em>
      </h1>
      <p className="mt-4 max-w-[60ch]">
        À esquerda, um recorte do app como ele está hoje. À direita, o componente que o site passa a usar, com os
        mesmos tokens. Os textos do site são os que já estão no ar.
      </p>

      <Linha
        nome="Rótulo e título"
        app="titulo"
        nota="Traço lima de 1px + rótulo em caixa de frase. Título em Space Grotesk 500, uma palavra em lima."
        site={
          <>
            <SectionLabel>Serviços</SectionLabel>
            <h2 className="font-display text-h3 font-medium text-fg md:text-h2">
              Duas formas de treinar <Em>comigo.</Em>
            </h2>
          </>
        }
      />

      <Linha
        nome="Botões"
        app="botoes"
        nota="Pílula lima sólida para a ação principal (uma por tela). Contorno branco/20 para a segunda. Altura 56px."
        site={
          <div className="flex flex-wrap gap-3">
            <a className={btnClass("primary")} href="#">
              <Old.IconWhatsApp className="h-5 w-5" /> Quero a consultoria online
            </a>
            <a className={btnClass("ghost")} href="#">
              Treino presencial
            </a>
          </div>
        }
      />

      <Linha
        nome="Lista no lugar de cartões"
        app="lista"
        nota="Os 4 cartões iguais da seção Sobre viram linhas com divisória e ícone solto, como a lista 'Para fazer' do app."
        site={
          <List>
            <ListRow icon="target" title="Treino sob medida" desc="Montado para a sua rotina e o seu objetivo." />
            <ListRow icon="play" title="Vídeos dos exercícios" desc="Execução correta antes de cada movimento." />
            <ListRow icon="chat" title="Acompanhamento direto" desc="Ajustes comigo, conforme a sua evolução." />
            <ListRow icon="dumbbell" title="Treine onde estiver" desc="Academia, casa ou viagem: tudo no celular." />
          </List>
        }
      />

      <Linha
        nome="Cartão em destaque"
        app="cartao"
        nota="ink-card + borda lima/40, raio 16px, sem sombra, sem número gigante apagado, sem ícone em caixinha."
        site={
          <Card featured className="max-w-[420px]">
            <Selo>Foco principal</Selo>
            <h3 className="mt-3 font-display text-h3 font-medium text-fg">Consultoria online</h3>
            <p className="mt-2 text-body text-subtle">Acompanhamento à distância, com o treino no nosso aplicativo personalizado.</p>
          </Card>
        }
      />

      <Linha
        nome="Número como herói"
        app="numeros"
        nota="Dado em JetBrains Mono, grande, com rótulo pequeno em cima. Só com número verdadeiro."
        site={
          <div className="flex gap-10">
            <Numero label="Etapas do método" value="5" />
            <Numero label="Formas de treinar" value="2" />
            <div>
              <div className="text-small text-subtle">CREF</div>
              <div className="mt-1 font-mono text-title text-fg">004777-G/SE</div>
            </div>
          </div>
        }
      />

      <Linha
        nome="Dúvidas"
        app="lista"
        nota="Pergunta vira linha com divisória e seta; sem cartão por pergunta e sem botão 'Saiba mais' pintado de lima."
        site={
          <List>
            <ListRow title="Como funciona a consultoria online?" chevron />
            <ListRow title="Como é o aplicativo?" chevron />
            <ListRow title="Onde você atende?" chevron />
          </List>
        }
      />

      <section className="grid gap-6 border-t border-white/[.07] py-10 md:grid-cols-[180px_1fr] md:gap-10">
        <div>
          <h2 className="font-display text-title font-medium text-fg">Ícones</h2>
          <p className="mt-2 text-small text-subtle">Um conjunto só, o do app, com traço de 1,7. WhatsApp e Instagram seguem como marcas.</p>
        </div>
        <div className="grid gap-6">
          <div>
            <div className="mb-3 font-mono text-meta text-subtle">Site hoje (traços 1,6 · 1,8 · 2 misturados, ícone em caixinha)</div>
            <div className="flex flex-wrap gap-4">
              {[Old.IconSliders, Old.IconGlobe, Old.IconApp, Old.IconPin].map((I, k) => (
                <span key={k} className="grid h-11 w-11 place-items-center rounded-xl border border-lime/25 bg-lime/10 text-lime">
                  <I className="h-5 w-5" />
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-3 font-mono text-meta text-subtle">Conjunto do app, solto, cinza; lima só no ativo ou no hover</div>
            <div className="flex flex-wrap gap-5 text-subtle">
              {iconesApp.map((n) => (
                <Icon key={n} name={n} className="h-6 w-6 hover:text-lime" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 border-t border-white/[.07] py-10 md:grid-cols-[180px_1fr] md:gap-10">
        <div>
          <h2 className="font-display text-title font-medium text-fg">Escala de texto</h2>
          <p className="mt-2 text-small text-subtle">A mesma do app. O site deixa de usar 8, 9, 10, 11 e 13 px.</p>
        </div>
        <div className="space-y-3">
          {([
            ["h1", "56 · título do topo (computador)"],
            ["h2", "40 · título de seção"],
            ["h3", "28 · título no celular"],
            ["title", "20 · subtítulo"],
            ["lead", "17 · texto corrido"],
            ["body", "15 · texto de apoio, botões pequenos"],
            ["small", "14 · rótulos"],
            ["meta", "12 · legendas, mono"],
          ] as const).map(([k, l]) => (
            <div key={k} className={`text-${k} ${["h1", "h2", "h3", "title"].includes(k) ? "font-display font-medium text-fg" : ""}`}>
              {l}
            </div>
          ))}
          <H2 className="pt-4">Título de bloco do app (20 + traço)</H2>
        </div>
      </section>
    </main>
  );
}
