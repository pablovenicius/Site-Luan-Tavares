import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Archivo, JetBrains_Mono, Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
import { getStructuredData } from "@/lib/structured-data";
import "./globals.css";

// Títulos-cartaz: Archivo na largura máxima, em maiúsculas (estilo da referência).
const cartaz = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-cartaz", display: "swap" });

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.brand,
    locale: "pt_BR",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.brand }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

export const viewport: Viewport = { themeColor: "#F3F2ED" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = getStructuredData();
  // Medição: só carrega se o ID estiver definido na hospedagem (NEXT_PUBLIC_GA_ID / NEXT_PUBLIC_META_PIXEL_ID)
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${cartaz.variable} ${display.variable} ${jakarta.variable} ${mono.variable}`}>
      <head>
        {/* Abertura (logo no centro que vai para o canto): em toda visita, sem "reduzir movimento"
            e sem link direto para uma seção.
            Ao atualizar a página, ela sempre volta ao topo (sem a âncora) e refaz a abertura. Espera a logo carregar (no máximo 0,9 s) para o quadrado não aparecer vazio. Roda antes da pintura para não piscar e termina sozinha, sem esperar o React carregar. */}
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html:
              "try{var nv=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];if('scrollRestoration' in history)history.scrollRestoration='manual';if(nv&&nv.type==='reload'&&location.hash)history.replaceState(null,'',location.pathname+location.search);if(!location.hash)scrollTo(0,0)}catch(e){}" +
              "try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!location.hash){d.setAttribute('data-intro','a');d.classList.add('intro-run');d.style.overflow='hidden';var T=[],fim=function(){if(window.__ltFim)return;window.__ltFim=1;T.forEach(clearTimeout);d.removeAttribute('data-intro');setTimeout(function(){d.classList.remove('intro-run');d.style.overflow='';try{sessionStorage.setItem('lt-abertura','1')}catch(e){}dispatchEvent(new Event('lt-abertura-fim'))},1400)};var foi=0,vai=function(){if(foi||window.__ltFim)return;foi=1;T.push(setTimeout(function(){d.setAttribute('data-intro','b')},60));T.push(setTimeout(function(){d.setAttribute('data-intro','c')},1350));T.push(setTimeout(fim,1950))},im=new Image();im.onload=function(){im.decode?im.decode().then(vai,vai):vai()};im.onerror=vai;im.src='/images/logo-luan-tavares-claro-1600.webp';setTimeout(vai,900);['pointerdown','keydown','wheel','touchstart'].forEach(function(t){addEventListener(t,fim,{once:true,passive:true})})}}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen overflow-x-hidden bg-ink font-sans text-lead text-fg-muted antialiased">
        <a
          href="#conteudo"
          className="sr-only z-[200] rounded-full bg-lime px-5 py-3 font-semibold text-onlime focus:not-sr-only focus:fixed focus:left-4 focus:top-2"
        >
          Pular para o conteúdo
        </a>
        {children}
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
        {pixelId && (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}
          </Script>
        )}
      </body>
    </html>
  );
}
