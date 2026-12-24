import { Palavras } from "@/components/ui/Palavras";

/** Faixa lima com a frase que aparece palavra por palavra. */
export function Faixa() {
  return (
    <section aria-label="Como eu trabalho" className="bg-lime px-5 py-6 md:py-10 text-onlime lg:px-8 lg:py-14">
      <div className="mx-auto max-w-[1400px]">
        <Palavras
          as="p"
          partes={[{ texto: "Você treina no seu horário. Eu acompanho cada série que você registra." }]}
          className="lt-letreiro cartaz text-[clamp(19px,5.6vw,26px)] md:text-[46px] lg:text-[clamp(44px,4.7vw,84px)]"
        />
      </div>
    </section>
  );
}
