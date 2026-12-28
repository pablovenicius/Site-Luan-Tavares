/**
 * Dados do negócio, centralizados aqui para facilitar a edição.
 */
export const siteConfig = {
  name: "Luan Tavares",
  role: "Personal Trainer",
  brand: "Luan Tavares – Personal Trainer",

  // SEO
  title: "Luan Tavares | Personal Trainer em Aracaju e Online",
  description:
    "Personal trainer em Aracaju, CREF 004777-G/SE. Consultoria online com treino no app, vídeos e chat, para todo o Brasil, e treino presencial em Aracaju.",
  // Endereço público do site, sem barra no fim.
  // Quando houver domínio próprio, defina NEXT_PUBLIC_SITE_URL na Vercel (ex.: https://www.luantavares.com.br).
  // Até lá, usa o endereço de produção que a própria Vercel informa no build.
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://site-luan-tavares.vercel.app")
  ).replace(/\/$/, ""),

  // Código que o Google Search Console dá para provar que o site é seu (método "tag HTML"): cole só o conteúdo de content="...".
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ?? "",
  // Data da última mudança de texto do site (vai no sitemap). Atualize quando mudar o conteúdo.
  atualizadoEm: "2026-12-28",

  // Atendimento
  city: "Aracaju",
  cref: "004777-G/SE",

  // Contato — apenas dígitos, com DDI 55 + DDD + número
  whatsapp: "5579991516767",
  whatsappDisplay: "(79) 99151-6767",
  instagram: "luantavarespersonal",
  instagramUrl: "https://instagram.com/luantavarespersonal",

  // Funil do app (tabela "leads"): o formulário de contato grava aqui antes de abrir o WhatsApp.
  // Chave publicável (pública por definição); a regra do banco só permite criar contato novo.
  leadsApi: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://gjtlerpffeidzfwkbtrm.supabase.co",
    key: process.env.NEXT_PUBLIC_SUPABASE_KEY ?? "sb_publishable_a0Be8r4FP_I83rWECbE2Fw_wP4ipiVw",
  },

  // Ativos
  logo: "/images/logo-luan-tavares-hd.webp", // logo completa (4311×2187, fundo transparente)
  ogImage: "/images/og-image.jpg",

  /**
   * FOTOS — coloque os arquivos em public/images/ e informe o caminho abaixo.
   * Enquanto o campo estiver vazio, o site mostra um painel com a marca.
   * A seção de fotos tem 6 vagas (Luan e alunos); vaga sem foto mostra a marca.
   */
  photos: {
    // Fotos do Luan e dos alunos (6 vagas). Arquivos em public/images/galeria/.
    galeria: [
      { src: "/images/galeria/time-alunos.jpg", alt: "Luan Tavares com um grupo de alunas e alunos após o treino", legenda: "Time Luan Tavares" },
      { src: "/images/galeria/alunos-academia.jpg", alt: "Luan com alunos na academia, todos com a camiseta Luan Tavares", legenda: "Com os alunos" },
      { src: "/images/galeria/alunas-selfie.jpg", alt: "Luan e duas alunas sorrindo após o treino", legenda: "Com as alunas" },
      { src: "/images/galeria/luan-aluna-cadeira.jpg", alt: "Luan orientando uma aluna na cadeira flexora", legenda: "Com aluna" },
      { src: "/images/galeria/luan-supino-inclinado.jpg", alt: "Luan acompanhando um aluno no supino inclinado com halteres", legenda: "Treino na prática" },
      { src: "/images/galeria/luan-triceps-polia.jpg", alt: "Luan acompanhando um aluno no tríceps na polia", legenda: "Acompanhamento de perto" },
    ] as { src: string; alt: string; legenda?: string }[],
  },
};

/** Uma página para cada serviço real (aparecem no rodapé e no sitemap). */
export const paginas = [
  { href: "/consultoria-online", label: "Consultoria online" },
  { href: "/personal-trainer-aracaju", label: "Personal trainer em Aracaju" },
] as const;

export const navLinks = [
  { href: "#treinar", label: "Como treinar" },
  { href: "#app", label: "O app" },
  { href: "#fotos", label: "Fotos" },
  { href: "#faq", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
] as const;
