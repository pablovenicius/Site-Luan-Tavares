import type { Metadata } from "next";
import { PaginaServico } from "@/components/sections/PaginaServico";
import { siteConfig } from "@/config/site";
import { metaPagina } from "@/lib/meta";
import { whatsappLinks } from "@/lib/whatsapp";

const caminho = "/personal-trainer-aracaju";
const resumo =
  "Treino individual em Aracaju com o personal trainer Luan Tavares, CREF 004777-G/SE. Execução corrigida na hora e carga ajustada à sua evolução.";

export const metadata: Metadata = metaPagina(caminho, "Personal Trainer em Aracaju | Luan Tavares", resumo);

export default function Pagina() {
  return (
    <PaginaServico
      caminho={caminho}
      titulo="Personal trainer em Aracaju"
      resumo={resumo}
      local="Aracaju"
      intro={
        <>
          Sou o {siteConfig.name}, CREF {siteConfig.cref}. No presencial a sessão é individual: fico do seu lado do início ao fim do
          treino e corrijo a execução na hora.
        </>
      }
      foto={{ src: "/videos/cartao-presencial.jpg", alt: "Luan Tavares acompanhando uma aluna no agachamento búlgaro com kettlebell", width: 720, height: 1120 }}
      botao={{ texto: "Quero treinar presencial", href: whatsappLinks.presencial, section: "pagina-presencial" }}
      passos={[
        { titulo: "Conversa", texto: "Entendo seu objetivo, rotina, histórico e limitações." },
        { titulo: "Treino montado", texto: "Monto o treino a partir do seu nível atual." },
        { titulo: "Sessão comigo", texto: "Acompanho cada exercício, corrijo o movimento e controlo a carga." },
        { titulo: "Ajuste", texto: "Mudo a carga e o planejamento conforme a sua evolução." },
      ]}
      assuntos={[
        {
          titulo: "Onde eu atendo",
          texto: (
            <p>
              Em Aracaju e região. Me conte no WhatsApp onde você treina ou quer treinar, e eu digo se consigo atender. Se for longe, a{" "}
              <a href="/consultoria-online">consultoria online</a> funciona em qualquer cidade.
            </p>
          ),
        },
        {
          titulo: "Quanto custa um personal?",
          texto: <p>Os valores eu passo na conversa pelo WhatsApp, depois de entender o que você procura.</p>,
        },
        {
          titulo: "Nunca treinei ou tenho uma lesão",
          texto: (
            <p>
              Quem nunca treinou começa do começo. Em caso de lesão, dor ou condição de saúde, recomendo a liberação médica antes de
              iniciar, e adapto os exercícios à orientação que você recebeu.
            </p>
          ),
        },
        {
          titulo: "Confira se sou eu",
          texto: (
            <p>
              Há outros profissionais chamados Luan Tavares no Brasil. Eu atendo em Aracaju, meu registro é CREF {siteConfig.cref}, meu
              WhatsApp é {siteConfig.whatsappDisplay} e meu Instagram é{" "}
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener">
                @{siteConfig.instagram}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
