import { siteConfig } from "@/config/site";

export const faqItems = [
  {
    pergunta: "Como funciona a consultoria online?",
    resposta:
      "Primeiro você responde uma avaliação sobre objetivo, rotina e histórico. Com isso eu monto o seu treino e ele aparece no meu aplicativo. Toda semana você faz um check-in rápido, e eu ajusto o treino conforme a sua resposta.",
  },
  {
    pergunta: "Como é o aplicativo?",
    resposta:
      "É o aplicativo onde fica o seu treino. Cada exercício tem vídeo, você marca as séries e a carga, o descanso é cronometrado e a sua evolução aparece em gráfico. Dúvidas você manda pelo chat, direto para mim.",
  },
  {
    pergunta: "Como funciona o acompanhamento presencial?",
    resposta:
      "As sessões são individuais. Acompanho o treino do início ao fim, corrijo a execução e ajusto carga e planejamento conforme a sua evolução.",
  },
  {
    pergunta: "Preciso ter experiência para começar?",
    resposta:
      "Não. O treino parte do seu nível atual, da sua rotina e do seu objetivo. Quem nunca treinou começa do começo, com orientação em cada exercício.",
  },
  {
    pergunta: "E se eu tiver limitações ou lesões?",
    resposta:
      "O planejamento considera suas limitações. Em caso de lesão, dor ou condição de saúde, recomendo a liberação médica antes de iniciar e adapto os exercícios à orientação recebida.",
  },
  {
    pergunta: "Onde você atende?",
    resposta: `A consultoria online atende qualquer cidade do Brasil. O atendimento presencial é em ${siteConfig.city} e região.`,
  },
] as const;

export function getStructuredData() {
  const u = siteConfig.url;
  const aracaju = { "@type": "City", name: siteConfig.city, containedInPlace: { "@type": "State", name: "Sergipe" } };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${u}/#site`,
        url: `${u}/`,
        name: siteConfig.brand,
        inLanguage: "pt-BR",
        publisher: { "@id": `${u}/#negocio` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${u}/#negocio`,
        name: siteConfig.brand,
        url: `${u}/`,
        image: `${u}${siteConfig.ogImage}`,
        logo: `${u}${siteConfig.logo}`,
        description: `Personal trainer em ${siteConfig.city}. Consultoria online de treino com aplicativo próprio para todo o Brasil e atendimento presencial em ${siteConfig.city}.`,
        telephone: `+${siteConfig.whatsapp}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.city,
          addressRegion: "SE",
          addressCountry: "BR",
        },
        areaServed: [aracaju, { "@type": "Country", name: "Brasil" }],
        founder: { "@id": `${u}/#luan` },
        sameAs: [siteConfig.instagramUrl],
        knowsLanguage: "pt-BR",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Formas de treinar",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Consultoria online de treino",
                serviceType: "Consultoria online de treino personalizado",
                description: "Treino sob medida no aplicativo, com vídeo de cada exercício, registro de séries e carga, check-in semanal e chat com o Luan.",
                areaServed: { "@type": "Country", name: "Brasil" },
                provider: { "@id": `${u}/#negocio` },
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: `Personal trainer presencial em ${siteConfig.city}`,
                serviceType: "Personal trainer",
                description: `Sessões individuais de treino em ${siteConfig.city}, com correção da execução e ajustes conforme a evolução.`,
                areaServed: aracaju,
                provider: { "@id": `${u}/#negocio` },
              },
            },
          ],
        },
      },
      {
        "@type": "Person",
        "@id": `${u}/#luan`,
        name: siteConfig.name,
        jobTitle: siteConfig.role,
        url: `${u}/`,
        worksFor: { "@id": `${u}/#negocio` },
        workLocation: aracaju,
        sameAs: [siteConfig.instagramUrl],
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Registro profissional",
          name: `CREF ${siteConfig.cref}`,
          recognizedBy: { "@type": "Organization", name: "Conselho Regional de Educação Física" },
        },
      },
    ],
  };
}

/** Dúvidas da página principal. */
export function getFaqData() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteConfig.url}/#duvidas`,
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.pergunta,
      acceptedAnswer: { "@type": "Answer", text: item.resposta },
    })),
  };
}

/** Página de um serviço: o serviço, quem presta e o caminho a partir da página principal. */
export function getServicoData(p: { caminho: string; nome: string; descricao: string; local: "Brasil" | "Aracaju" }) {
  const u = siteConfig.url;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${u}${p.caminho}#servico`,
        name: p.nome,
        url: `${u}${p.caminho}`,
        description: p.descricao,
        areaServed: p.local === "Brasil" ? { "@type": "Country", name: "Brasil" } : { "@type": "City", name: siteConfig.city },
        provider: { "@id": `${u}/#negocio` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteConfig.name, item: `${u}/` },
          { "@type": "ListItem", position: 2, name: p.nome, item: `${u}${p.caminho}` },
        ],
      },
    ],
  };
}
