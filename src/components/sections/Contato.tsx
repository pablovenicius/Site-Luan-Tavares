"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import { buildContactMessage, buildWhatsAppUrl, whatsappLinks } from "@/lib/whatsapp";
import { trackLead, trackWhatsAppClick } from "@/lib/analytics";
import { IconInstagram, IconWhatsApp } from "@/components/icons";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { SectionLabel } from "@/components/ui/SectionLabel";

const modalidades = ["Consultoria online", "Personal presencial (Aracaju)", "Ainda não sei"];

const campo =
  "min-h-[52px] w-full border border-fg/20 bg-ink px-4 text-base text-fg outline-none transition-colors placeholder:text-fg-faint focus:border-fg";

type Estado = "livre" | "enviando" | "salvo" | "falhou";

/** Grava o contato no funil do app (tabela leads). Mesma regra do formulário "Quero treinar" do app. */
async function salvarLead(nome: string, whatsapp: string, objetivo: string, modalidade: string): Promise<boolean> {
  const { url, key } = siteConfig.leadsApi;
  const goal = [modalidade, objetivo].filter(Boolean).join(": ").slice(0, 300);
  try {
    const r = await fetch(`${url}/rest/v1/leads`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ name: nome, whatsapp, goal: goal || null, source: "site" }),
    });
    return r.ok;
  } catch {
    return false;
  }
}

export function Contato() {
  const [nome, setNome] = useState("");
  const [whats, setWhats] = useState("");
  const [objetivo, setObjetivo] = useState("");
  const [modalidade, setModalidade] = useState(modalidades[0] ?? "");
  const [isca, setIsca] = useState("");
  const [erro, setErro] = useState("");
  const [estado, setEstado] = useState<Estado>("livre");

  const linkConversa = buildWhatsAppUrl(buildContactMessage(nome.trim() || "visitante do site", objetivo.trim() || "começar a treinar", modalidade));

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isca) return setEstado("salvo"); // campo-isca: robôs preenchem, pessoas não
    if (nome.trim().length < 2) return setErro("Informe o seu nome.");
    if (whats.replace(/\D/g, "").length < 10) return setErro("Informe o WhatsApp com DDD.");

    setErro("");
    setEstado("enviando");
    const ok = await salvarLead(nome.trim(), whats.trim(), objetivo.trim(), modalidade);
    setEstado(ok ? "salvo" : "falhou");
    if (ok) trackLead(modalidade);
  }

  return (
    <section id="contato" className="scroll-mt-[var(--hdr)] px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1400px] text-fg">
      <SectionLabel>05 · Contato</SectionLabel>
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <Reveal>
          <h2 className="mb-5 font-display text-h3 font-medium text-fg md:text-h2 lg:text-h1">
            Me conta o seu <span className="bg-lime box-decoration-clone px-1.5 text-onlime">objetivo.</span>
          </h2>
          <p className="mb-8 max-w-[46ch] text-lead text-fg-muted">
            Deixe seu nome e WhatsApp e eu chamo você para conversar sobre o objetivo, a rotina e os planos. Se
            preferir, chame direto.
          </p>

          <WhatsAppButton
            href={whatsappLinks.online}
            section="cta-final"
            variant="outline"
            size="lg"
            arrow
            className="w-full sm:w-auto"
          >
            Chamar no WhatsApp
          </WhatsAppButton>

          <ul className="mt-8 grid gap-1 text-body">
            <li>
              <a
                href={whatsappLinks.geral}
                target="_blank"
                rel="noopener"
                onClick={() => trackWhatsAppClick("contato-numero")}
                className="flex min-h-[44px] items-center gap-3 text-fg-muted transition-colors hover:text-lime-ink"
              >
                <IconWhatsApp className="h-5 w-5 text-lime-ink" />
                {siteConfig.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener"
                aria-label={`Instagram @${siteConfig.instagram}`}
                className="flex min-h-[44px] items-center gap-3 text-fg-muted transition-colors hover:text-lime-ink"
              >
                <IconInstagram className="h-5 w-5 text-lime-ink" />
                @{siteConfig.instagram}
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={150}>
          {estado === "salvo" ? (
            <div role="status" className="grid gap-4 border border-fg bg-ink-alt p-6 sm:p-8">
              <p className="font-display text-title font-medium text-fg">Recebi o seu contato.</p>
              <p className="text-body text-fg-muted">
                Vou chamar você no WhatsApp {whats.trim() && <span className="font-mono text-fg">{whats.trim()}</span>}{" "}
                para conversar. Se quiser adiantar, mande uma mensagem agora.
              </p>
              <WhatsAppButton href={linkConversa} section="contato-apos-envio" arrow className="w-full">
                Abrir o WhatsApp
              </WhatsAppButton>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid gap-5 border border-fg bg-ink-alt p-6 sm:p-8"
            >
              <p className="font-display text-title font-medium text-fg">Quero que o Luan me chame</p>

              <label className="grid gap-2 text-small font-semibold text-fg">
                Seu nome
                <input
                  name="nome"
                  autoComplete="name"
                  maxLength={120}
                  value={nome}
                  onChange={(e) => (setNome(e.target.value), setErro(""))}
                  className={campo}
                />
              </label>

              <label className="grid gap-2 text-small font-semibold text-fg">
                WhatsApp com DDD
                <input
                  name="whatsapp"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="(79) 99999-9999"
                  value={whats}
                  onChange={(e) => (setWhats(e.target.value), setErro(""))}
                  className={campo}
                />
              </label>

              <label className="grid gap-2 text-small font-semibold text-fg">
                <span>
                  Seu objetivo <span className="font-normal text-fg-subtle">(opcional)</span>
                </span>
                <input
                  name="objetivo"
                  maxLength={200}
                  placeholder="Ex.: perder peso, ganhar massa"
                  value={objetivo}
                  onChange={(e) => setObjetivo(e.target.value)}
                  className={campo}
                />
              </label>

              <label className="grid gap-2 text-small font-semibold text-fg">
                Como quer treinar
                <select name="modalidade" value={modalidade} onChange={(e) => setModalidade(e.target.value)} className={campo}>
                  {modalidades.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </label>

              <div aria-hidden="true" className="hidden">
                <label>
                  Site
                  <input tabIndex={-1} autoComplete="off" value={isca} onChange={(e) => setIsca(e.target.value)} />
                </label>
              </div>

              <p role="status" aria-live="polite" className="min-h-[20px] text-small font-semibold text-danger">
                {estado === "falhou" ? "" : erro}
              </p>

              {estado === "falhou" && (
                <div role="alert" className="-mt-3 grid gap-3">
                  <p className="text-small text-fg-muted">
                    Não consegui registrar agora. Mande pelo WhatsApp, a mensagem já vai pronta.
                  </p>
                  <WhatsAppButton href={linkConversa} section="contato-falha" arrow className="w-full">
                    Enviar pelo WhatsApp
                  </WhatsAppButton>
                </div>
              )}

              {estado !== "falhou" && (
                <button
                  type="submit"
                  disabled={estado === "enviando"}
                  className="min-h-[56px] rounded-full bg-lime px-8 text-base font-semibold text-onlime transition-[background-color,transform] hover:bg-lime-soft active:translate-y-px disabled:opacity-60"
                >
                  {estado === "enviando" ? "Enviando…" : "Quero que o Luan me chame"}
                </button>
              )}
              <p className="text-meta text-fg-subtle">
                Seu nome e WhatsApp vão só para o Luan, para ele responder você. Nada é publicado.
              </p>
            </form>
          )}
        </Reveal>
      </div>
      </div>
    </section>
  );
}
