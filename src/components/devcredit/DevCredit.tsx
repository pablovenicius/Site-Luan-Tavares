/**
 * Assinatura "Desenvolvido por Pablo Carvalho": a mesma do app (luan-app/src/components/DevCredit.tsx, marca v5).
 * Selo Noite com o P-porta em Cal e a maçaneta Brasa, nome e ícones de WhatsApp e Instagram.
 * Mudou no app? Mude aqui também.
 */
const DEV = {
  name: "Pablo Carvalho",
  whatsapp: "(79) 99969-8750",
  whatsappUrl: "https://wa.me/5579999698750",
  instagramUrl: "https://instagram.com/pablocarvalho__",
  noite: "#0B1533",
  cal: "#FAFAF7",
  brasa: "#FF6B35",
} as const;

const P_SMALL = "M 0 0 H 74 A 42 42 0 0 1 116 42 V 76 A 42 42 0 0 1 74 118 H 32 V 176 H 0 Z M 32 98 V 49 A 26 26 0 0 1 84 49 V 98 Z";
const WA = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z";
const IG = "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5.25-3.25a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z";

function Seal({ size = 36 }: { size?: number }) {
  const h = Math.round(size * 0.5);
  return (
    <span aria-hidden="true" className="grid flex-none place-items-center rounded-[10px]" style={{ width: size, height: size, background: DEV.noite }}>
      <svg viewBox="0 0 116 176" height={h} width={(h * 116) / 176}>
        <path d={P_SMALL} fill={DEV.cal} fillRule="evenodd" />
        <circle cx={70} cy={74} r={9} fill={DEV.brasa} />
      </svg>
    </span>
  );
}

const ICON_BTN =
  "grid h-10 w-10 place-items-center rounded-full border border-white/[.12] bg-ink-card text-fg/70 transition-colors duration-200 hover:border-[#4565FF]/50 hover:text-[#4565FF] focus-visible:border-[#4565FF]";

export function DevCredit({ projeto = "o site do Luan Tavares", className = "" }: { projeto?: string; className?: string }) {
  const msg = `${DEV.whatsappUrl}?text=${encodeURIComponent(`Olá, Pablo! Vi ${projeto} e gostaria de conversar sobre um projeto.`)}`;
  return (
    <div className={`flex flex-wrap items-center justify-center gap-4 ${className}`}>
      <a
        href={DEV.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Desenvolvido por ${DEV.name}, abre o Instagram`}
        className="group flex min-w-0 items-center gap-3 rounded-[12px]"
      >
        <Seal />
        <span className="min-w-0 leading-tight">
          <span className="block text-[11.5px] text-fg-subtle">Desenvolvido por</span>
          <span className="block truncate text-[14px] font-semibold text-fg transition-colors group-hover:text-[#4565FF]">{DEV.name}</span>
        </span>
      </a>
      <span aria-hidden="true" className="h-8 w-px bg-white/[.12]" />
      <div className="flex flex-none items-center gap-2">
        <a href={msg} target="_blank" rel="noopener noreferrer" className={ICON_BTN} aria-label={`WhatsApp de ${DEV.name}, ${DEV.whatsapp}`}>
          <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d={WA} fill="currentColor" /></svg>
        </a>
        <a href={DEV.instagramUrl} target="_blank" rel="noopener noreferrer" className={ICON_BTN} aria-label={`Instagram de ${DEV.name} (@pablocarvalho__)`}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d={IG} fill="currentColor" fillRule="evenodd" /></svg>
        </a>
      </div>
    </div>
  );
}
