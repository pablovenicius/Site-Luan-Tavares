import Image from "next/image";
import { whatsappLinks } from "@/lib/whatsapp";
import { Capitulo } from "@/components/ui/Capitulo";

/** Os dois serviços como capítulos em faixa cheia: online (foco principal, lima) e presencial (preto). */
export function Servicos() {
  return (
    <div id="servicos">
      <Capitulo
        id="online"
        n="01"
        nome="Online"
        cor="lima"
        titulo="Treino no app, de qualquer cidade."
        texto={
          <p>
            Você recebe o treino no meu aplicativo, com vídeo de cada exercício. Marca as séries e a carga, faz o check-in
            da semana e fala comigo pelo chat. Eu vejo o que você registra e ajusto o treino quando precisa. Os valores eu
            passo na conversa pelo WhatsApp.
          </p>
        }
        rotuloLista="Na consultoria você tem"
        lista={[
          "Treino sob medida no app",
          "Vídeo de cada exercício",
          "Registro de séries e carga",
          "Check-in semanal e chat comigo",
          "Academia, casa ou viagem",
        ]}
        cta={{ label: "Quero a consultoria online", href: whatsappLinks.online, section: "servico-online" }}
        midia={
          <video
            src="/videos/app-videos/luan-extensora.mp4"
            poster="/videos/app-videos/luan-extensora.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-label="Luan na cadeira extensora: o mesmo vídeo que o aluno vê no app"
            className="aspect-square w-full object-cover"
          />
        }
      />
      <Capitulo
        id="presencial"
        n="02"
        nome="Presencial"
        cor="carbono"
        titulo="Sessões individuais em Aracaju, comigo do seu lado."
        texto={<p>Treino individual com a execução corrigida na hora e ajustes conforme a sua evolução.</p>}
        rotuloLista="No presencial você tem"
        lista={["Treino individual", "Correção da execução na hora", "Ajustes conforme a sua evolução"]}
        cta={{ label: "Quero treinar presencial", href: whatsappLinks.presencial, section: "servico-presencial" }}
        midia={
          <div className="relative aspect-[3/4]">
            <Image
              src="/images/galeria/luan-aluna-cadeira.jpg"
              alt="Luan orientando uma aluna na cadeira flexora"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        }
      />
    </div>
  );
}
