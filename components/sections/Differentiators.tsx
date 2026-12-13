import { Container } from "@/components/ui/Container";

const decisionCriteria = [
  {
    title: "Quando o problema é a rotina",
    description:
      "Se a equipe não sabe onde registrar ou quem decide, o primeiro teste pode ser um padrão de trabalho com um responsável por etapa.",
  },
  {
    title: "Quando o problema é a passagem de dados",
    description:
      "Se o mesmo dado precisa chegar a várias ferramentas, verificamos primeiro importação ou configuração. Integramos quando isso reduz repetição sem retirar conferências necessárias.",
  },
  {
    title: "Quando desenvolver faz sentido",
    description:
      "Se as alternativas existentes não atendem às regras ou ao controle necessário, avaliamos escopo, manutenção, adoção e impacto antes de construir.",
  },
];

export function Differentiators() {
  return (
    <section
      id="criterios"
      className="section-space-generous bg-[var(--color-paper-deep)]"
      aria-labelledby="criterios-heading"
    >
      <Container>
        <div className="editorial-reveal grid gap-7 lg:grid-cols-12 lg:gap-x-8">
          <p className="editorial-kicker lg:col-span-3">
            Critérios de decisão
          </p>
          <h2
            id="criterios-heading"
            className="type-section-title max-w-[62rem] text-balance text-grafite lg:col-span-8 lg:col-start-5"
          >
            Nem todo gargalo pede um novo software.
          </h2>
        </div>

        <div className="editorial-rule mt-16 border-t border-[var(--color-border)] lg:mt-24">
          {decisionCriteria.map((criterion, index) => (
            <article
              key={criterion.title}
              className="grid gap-5 border-b border-[var(--color-border)] py-8 sm:grid-cols-12 sm:gap-x-8 sm:py-10 lg:py-12"
            >
              <span className="text-xs font-semibold text-cobre-ink sm:col-span-1">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="type-item-title max-w-[34rem] text-grafite sm:col-span-5 lg:col-start-3">
                {criterion.title}
              </h3>
              <p className="max-w-[30rem] text-sm leading-6 text-grafite/70 sm:col-span-5 sm:text-base sm:leading-7 lg:col-span-4 lg:col-start-9">
                {criterion.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid border-t border-[var(--color-border)] pt-7 sm:mt-16 sm:pt-8 lg:grid-cols-12 lg:gap-x-8">
          <p className="text-xs font-semibold uppercase text-cobre-ink lg:col-span-3">
            Da decisão para a prática
          </p>
          <p className="type-statement mt-4 max-w-[52rem] text-azul-profundo lg:col-span-7 lg:col-start-5 lg:mt-0">
            Nosso trabalho inclui escolher o caminho e colocá-lo em operação.
          </p>
        </div>
      </Container>
    </section>
  );
}
