import type { Config } from "tailwindcss";

// Tokens iguais aos do app do Luan (luan-app/tailwind.config.ts + DESIGN.md).
// Site e app precisam parecer o mesmo produto: não criar cor, fonte ou tamanho fora daqui.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0E1013", alt: "#13161A", card: "#171A1F", deep: "#0A0B0D" },
        lime: { DEFAULT: "#A8FF1F", dark: "#5FE31B", soft: "#C8FF6B" },
        onlime: "#0E1209",
        fg: { DEFAULT: "#F4F6F7", body: "#B9BEC4", muted: "#B9BEC4", subtle: "#8B9199", faint: "#8A9099" },
        muted: "#B9BEC4",
        subtle: "#8B9199",
        faint: "#8A9099",
        danger: "#FF6B6B",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        // apelido antigo (era a serifa Playfair); some quando as seções forem refeitas
        serif: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      // Escala de texto do app: 12 · 14 · 15 · 17 · 20 · 28 · 40 · 56. Não inventar tamanhos novos.
      fontSize: {
        meta: ["12px", { lineHeight: "1.5" }],
        small: ["14px", { lineHeight: "1.5" }],
        body: ["15px", { lineHeight: "1.6" }],
        lead: ["17px", { lineHeight: "1.65" }],
        title: ["20px", { lineHeight: "1.3" }],
        h3: ["28px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        h2: ["40px", { lineHeight: "1.06", letterSpacing: "-0.02em" }],
        h1: ["56px", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        // cartão do app: rounded-2xl (16px); bloco grande do site: 24px
        card: "16px",
        block: "24px",
      },
      keyframes: {
        // entrada de tela do app: fade + 10px
        "fade-up": { from: { opacity: "0", transform: "translateY(10px)" }, to: { opacity: "1", transform: "none" } },
        // ainda usados pelo topo e pela faixa atuais; saem na etapa 3
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "word-up": {
          from: { opacity: "0", transform: "translateY(60%) rotate(2deg)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        "fade-up": "fade-up .5s cubic-bezier(.2,.8,.2,1) both",
        marquee: "marquee 38s linear infinite",
        "word-up": "word-up .9s cubic-bezier(.2,.8,.2,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
