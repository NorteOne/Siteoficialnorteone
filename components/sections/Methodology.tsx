import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { methodology } from "@/content/methodology";

export function Methodology() {
  return (
    <section
      className="section-space bg-off-white"
      aria-labelledby="metodologia-heading"
    >
      <Container>
        <SectionHeading
          id="metodologia-heading"
          eyebrow="Seis etapas"
          title="O que sua empresa recebe em cada etapa."
          description="O método dá visibilidade ao que foi entendido, ao que será feito e ao que precisa ser medido."
          className="max-w-3xl"
        />

        <ol role="list" className="mt-9 border-t border-azul-profundo/25 sm:mt-12">
          {methodology.map((step) => (
            <li
              key={step.step}
              className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 gap-y-4 border-b border-azul-profundo/20 py-7 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-x-5 sm:py-8 lg:grid-cols-[3.25rem_minmax(0,1fr)_minmax(0,.85fr)] lg:gap-x-8"
            >
              <span aria-hidden="true" className="grid size-8 place-items-center border border-cobre-ink/35 font-display text-sm font-semibold tabular-nums text-cobre-ink sm:size-10 sm:text-base">
                {step.step}
              </span>
              <div className="min-w-0 self-start">
                <h3 className="type-item-title text-grafite">{step.title}</h3>
                <p className="mt-2 max-w-[35rem] text-sm leading-6 text-cinza-pedra sm:text-base sm:leading-7">
                  {step.description}
                </p>
              </div>
              <div className="col-start-2 min-w-0 self-start border-l-2 border-cobre bg-paper-deep/65 px-3 py-2.5 lg:col-start-3 lg:px-4 lg:py-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-cobre-ink">Entrega</p>
                <p className="mt-1 max-w-[30rem] text-sm font-semibold leading-6 text-azul-profundo sm:text-base sm:leading-7">
                  {step.deliverable}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
