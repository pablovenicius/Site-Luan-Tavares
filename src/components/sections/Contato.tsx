"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import { buildContactMessage, buildWhatsAppUrl, whatsappLinks } from "@/lib/whatsapp";
import { IconInstagram, IconWhatsApp } from "@/components/icons";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const modalidades = ["Consultoria online", "Personal presencial (Aracaju)", "Ainda não sei"];

const campo =
  "min-h-[52px] w-full rounded-xl border border-white/[.14] bg-ink px-4 text-base text-fg outline-none transition-colors placeholder:text-fg-faint focus:border-lime";

export function Contato() {
  const [nome, setNome] = useState("");
  const [objetivo, setObjetivo] = useState("");
  const [modalidade, setModalidade] = useState(modalidades[0] ?? "");
  const [erro, setErro] = useState("");
  const [ok, setOk] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!nome.trim()) return (setOk(false), setErro("Por favor, informe o seu nome."));
    if (!objetivo.trim()) return (setOk(false), setErro("Conte rapidamente qual é o seu objetivo."));

    setOk(true);
    setErro("Tudo certo! Abrindo o WhatsApp…");
    window.open(
      buildWhatsAppUrl(buildContactMessage(nome.trim(), objetivo.trim(), modalidade)),
      "_blank",
      "noopener"
    );
  }

  return (
    <section id="contato">
      <div className="mx-auto grid max-w-[1240px] items-start gap-12 px-5 py-16 md:py-24 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <Reveal>
          <h2 className="mb-5 font-display text-h3 font-medium text-fg md:text-h2">
            Me conta o seu <span className="text-lime">objetivo.</span>
          </h2>
          <p className="mb-8 max-w-[46ch] text-lead text-fg-muted">
            Diga o que você quer conquistar e como prefere treinar, online ou presencial em Aracaju. Eu
            respondo pelo WhatsApp e passo os planos na conversa.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
            <WhatsAppButton href={whatsappLinks.online} section="cta-final" size="lg" arrow className="w-full sm:w-auto">
              Chamar no WhatsApp
            </WhatsAppButton>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener"
              className="group inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-full border border-white/20 px-7 sm:w-auto text-base font-semibold text-fg transition-colors duration-200 hover:border-lime/70"
            >
              <IconInstagram className="h-5 w-5 text-lime" />
              Instagram
            </a>
          </div>

          <ul className="mt-8 grid gap-1 text-body">
            <li className="flex items-center gap-3 text-fg-muted">
              <IconWhatsApp className="h-5 w-5 text-lime" />
              {siteConfig.whatsappDisplay}
            </li>
            <li>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener"
                aria-label={`Instagram @${siteConfig.instagram}`}
                className="flex min-h-[44px] items-center gap-3 text-fg-muted transition-colors hover:text-lime"
              >
                <IconInstagram className="h-5 w-5 text-lime" />
                @{siteConfig.instagram}
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={150}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid gap-5 rounded-block border border-white/10 bg-ink-card p-6 sm:p-8"
          >
            <p className="font-display text-title font-medium text-fg">
              Prefere mandar por aqui?
            </p>

            <label className="grid gap-2 text-small font-semibold text-fg">
              Seu nome
              <input
                name="nome"
                autoComplete="name"
                value={nome}
                onChange={(e) => (setNome(e.target.value), setErro(""))}
                className={campo}
              />
            </label>

            <label className="grid gap-2 text-small font-semibold text-fg">
              Seu objetivo
              <input
                name="objetivo"
                placeholder="Ex.: ganhar massa"
                value={objetivo}
                onChange={(e) => (setObjetivo(e.target.value), setErro(""))}
                className={campo}
              />
            </label>

            <label className="grid gap-2 text-small font-semibold text-fg">
              Modalidade de interesse
              <select
                name="modalidade"
                value={modalidade}
                onChange={(e) => setModalidade(e.target.value)}
                className={campo}
              >
                {modalidades.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </label>

            <p
              role="status"
              aria-live="polite"
              className={`min-h-[20px] text-small font-semibold ${ok ? "text-lime" : "text-danger"}`}
            >
              {erro}
            </p>

            <button
              type="submit"
              className="min-h-[56px] rounded-full bg-lime px-8 text-base font-semibold text-onlime transition-[background-color,transform] hover:bg-lime-soft active:translate-y-px"
            >
              Enviar pelo WhatsApp
            </button>
            <p className="text-meta text-fg-subtle">
              O WhatsApp abre com a mensagem pronta. Nenhum dado é armazenado neste site.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
