import { faqItems } from "@/lib/structured-data";
import { Icon } from "@/components/icon-app";
import { Capitulo } from "@/components/ui/Capitulo";

/** Dúvidas: linhas com fio que abrem no lugar; o indicador é o sinal de mais. */
export function Faq() {
  return (
    <Capitulo id="faq" n="04" nome="Dúvidas" cor="branco" titulo="Antes de começar.">
      <div className="mt-8 border-t border-fg/15">
        {faqItems.map((item, i) => (
          <details key={item.pergunta} className="group border-b border-fg/15" open={i === 0}>
            <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-lead font-semibold text-fg [&::-webkit-details-marker]:hidden">
              <h3>{item.pergunta}</h3>
              <Icon name="plus" className="h-5 w-5 flex-none transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="max-w-[60ch] pb-6 text-lead text-fg-muted">{item.resposta}</p>
          </details>
        ))}
      </div>
    </Capitulo>
  );
}
