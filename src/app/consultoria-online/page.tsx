import type { Metadata } from "next";
import { PaginaServico } from "@/components/sections/PaginaServico";
import { siteConfig } from "@/config/site";
import { metaPagina } from "@/lib/meta";
import { whatsappLinks } from "@/lib/whatsapp";

const caminho = "/consultoria-online";
const resumo =
  "Treino montado para você no aplicativo, com vídeo de cada exercício, check-in semanal e chat com o Luan Tavares, CREF 004777-G/SE. Para todo o Brasil.";

export const metadata: Metadata = metaPagina(caminho, "Consultoria Online de Treino com App | Luan Tavares", resumo);

export default function Pagina() {
  return (
    <PaginaServico
      caminho={caminho}
      titulo="Consultoria online de treino"
      resumo={resumo}
      local="Brasil"
      intro={
        <>
          Eu monto o seu treino, você treina onde estiver e a gente se fala pelo aplicativo. Sou o {siteConfig.name}, personal
          trainer de {siteConfig.city}, CREF {siteConfig.cref}, e atendo online qualquer cidade do Brasil.
        </>
      }
      foto={{ src: "/videos/cartao-online.jpg", alt: "Luan Tavares mostrando a execução da cadeira extensora na academia", width: 576, height: 900 }}
      botao={{ texto: "Quero a consultoria", href: whatsappLinks.online, section: "pagina-online" }}
      passos={[
        { titulo: "Conversa", texto: "Você responde uma avaliação sobre objetivo, rotina, histórico e limitações." },
        { titulo: "Treino montado", texto: "Com as suas respostas eu monto o treino, e ele aparece no aplicativo com vídeo de cada exercício." },
        { titulo: "Execução", texto: "Na academia, em casa ou em viagem, você marca as séries e a carga enquanto treina." },
        { titulo: "Ajuste", texto: "Toda semana você faz um check-in rápido, e eu mudo o que for preciso." },
      ]}
      assuntos={[
        {
          titulo: "O que você tem no aplicativo",
          texto: (
            <p>
              O treino do dia com vídeo, séries, carga e descanso cronometrado. A sua evolução, com peso, medidas e fotos. O check-in
              da semana e o chat comigo, para dúvida ou dor durante o treino.
            </p>
          ),
        },
        {
          titulo: "Consultoria online funciona?",
          texto: (
            <>
              <p>
                Funciona para quem consegue treinar sem alguém do lado e registra o que fez. É com esse registro e com o check-in que
                eu ajusto o seu treino.
              </p>
              <p>
                Se você está em Aracaju e quer a execução corrigida na hora, veja como é o meu{" "}
                <a href="/personal-trainer-aracaju">atendimento presencial</a>.
              </p>
            </>
          ),
        },
        {
          titulo: "Quanto custa?",
          texto: <p>Os valores eu passo na conversa pelo WhatsApp, depois de entender o que você procura.</p>,
        },
        {
          titulo: "Nunca treinei ou tenho uma lesão",
          texto: (
            <p>
              Quem nunca treinou começa do começo, com orientação em cada exercício. Em caso de lesão, dor ou condição de saúde,
              recomendo a liberação médica antes de iniciar, e adapto os exercícios à orientação que você recebeu.
            </p>
          ),
        },
      ]}
    />
  );
}
