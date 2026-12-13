import { Container } from "@/components/ui/Container";

const problemObservations = [
  {
    number: "01",
    category: "Dependência",
    statement: "Quando a pessoa-chave falta, a operação espera.",
    consequence:
      "Aprovações ficam na fila, pedidos atrasam e a equipe depende de quem sabe onde encontrar a resposta.",
  },
  {
    number: "02",
    category: "Retrabalho",
    statement: "O mesmo pedido é digitado em mais de um lugar.",
    consequence:
      "A equipe perde tempo repetindo a entrada e corrigindo divergências. O volume cresce, mas o processo continua exigindo mais esforço por pedido.",
  },
  {
    number: "03",
    category: "Controle",
    statement: "Há registros, mas ninguém vê o pedido de ponta a ponta.",
    consequence:
      "Quando status e responsáveis ficam espalhados, fica mais difícil saber o que está parado, por quê e quem deve agir.",
  },
  {
    number: "04",
    category: "Margem",
    statement: "O faturamento sobe. O custo da operação só aparece depois.",
    consequence:
      "Devoluções, urgências e correções consomem horas. Sem separar o custo de atender do volume vendido, fica difícil decidir o que vale escalar.",
  },
];

export function Problems() {
  return (
    <section
      id="problemas"
      className="section-space bg-azul-profundo text-off-white"
      aria-labelledby="problemas-heading"
    >
      <Container>
        <div className="editorial-reveal grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7">
            <p className="editorial-kicker">
              Reconhece alguma dessas situações?
            </p>
            <h2
              id="problemas-heading"
              className="type-section-title mt-6 max-w-[52rem] text-balance"
            >
              Onde a operação perde tempo, controle e margem?
            </h2>
          </div>

          <p className="type-lead max-w-[32rem] self-end text-azul-nevoa/85 lg:col-span-4 lg:col-start-9">
            O sinal costuma aparecer no trabalho diário: um pedido parado,
            uma correção que volta ou uma decisão adiada por falta de informação.
          </p>
        </div>

        <ol className="editorial-rule mt-14 border-t border-[var(--color-border-on-dark)] sm:mt-16 lg:mt-20">
          {problemObservations.map((problem) => (
            <li
              key={problem.number}
              className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-5 border-b border-[var(--color-border-on-dark)] py-8 sm:grid-cols-[3rem_1fr] sm:gap-x-6 sm:py-10 lg:grid-cols-12 lg:items-start lg:gap-x-8 lg:py-12"
            >
              <span className="text-xs font-semibold text-cobre lg:col-span-1">
                {problem.number}
              </span>
              <p className="text-xs font-semibold uppercase text-azul-nevoa/70 lg:col-span-2">
                {problem.category}
              </p>
              <h3 className="type-item-title col-span-2 max-w-[38rem] sm:col-start-2 lg:col-span-5 lg:col-start-4">
                {problem.statement}
              </h3>
              <p className="col-span-2 max-w-[30rem] text-sm leading-6 text-azul-nevoa/75 sm:col-start-2 sm:text-base sm:leading-7 lg:col-span-4 lg:col-start-9">
                {problem.consequence}
              </p>
            </li>
          ))}
        </ol>
        <aside className="mt-12 border-t border-[var(--color-border-on-dark)] pt-8 sm:mt-16">
          <p className="editorial-kicker">O custo de deixar como está</p>
          <h3 className="type-item-title mt-5 max-w-[48rem]">
            Crescer sem tratar o gargalo multiplica o trabalho.
          </h3>
          <p className="mt-4 max-w-[49rem] text-base leading-7 text-azul-nevoa/80">
            Para escolher onde agir, olhe frequência, minutos por ocorrência e
            consequência para prazo ou cliente. O custo estimado dá contexto à
            decisão, mas não substitui a validação na rotina.
          </p>
        </aside>
      </Container>
    </section>
  );
}
