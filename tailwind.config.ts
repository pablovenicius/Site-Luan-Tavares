import type { Config } from "tailwindcss";

// Tokens iguais aos do app do Luan (luan-app/tailwind.config.ts + DESIGN.md).
// Site e app precisam parecer o mesmo produto: não criar cor, fonte ou tamanho fora daqui.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Fundo branco perolado (pedido do cliente), tinta grafite e o lima do app.
        ink: { DEFAULT: "#F3F2ED", alt: "#E8E7E0", card: "#FBFAF7", deep: "#FFFFFF" },
        // bloco preto (logo, faixa escura, tela de treino em vídeo)
        carbon: { DEFAULT: "#0E1013", alt: "#171A1F" },
        lime: { DEFAULT: "#A8FF1F", dark: "#5FE31B", soft: "#9BF00F", ink: "#3B7A00" },
        onlime: "#0E1209",
        fg: { DEFAULT: "#0E1013", body: "#474D55", muted: "#474D55", subtle: "#5F6670", faint: "#8A9099" },
        muted: "#474D55",
        subtle: "#5F6670",
        faint: "#8A9099",
        danger: "#C53030",
      },
      fontFamily: {
        cartaz: ["var(--font-cartaz)", "Arial Black", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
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
        // título-cartaz da primeira tela (pedido do cliente: referência editorial com título gigante)
        mega: ["clamp(44px, 6.4vw, 104px)", { lineHeight: "0.98", letterSpacing: "-0.035em" }],
      },
      borderRadius: {
        // cartão do app: rounded-2xl (16px); bloco grande do site: 24px
        card: "16px",
        block: "24px",
      },
      keyframes: {
        // entrada de tela do app: fade + 10px
        "fade-up": { from: { opacity: "0", transform: "translateY(10px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        "fade-up": "fade-up .5s cubic-bezier(.2,.8,.2,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
