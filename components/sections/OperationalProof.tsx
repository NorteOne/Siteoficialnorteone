import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const phases = [
  { name: "Diagnosticar", detail: "Mapear o fluxo e escolher o gargalo a tratar." },
  { name: "Colocar em operação", detail: "Validar a alternativa com quem vai usá-la." },
  { name: "Verificar", detail: "Comparar com a linha de base e ajustar." },
];

export function MethodPreview() {
  return (
    <section
      id="metodo"
      className="section-space bg-off-white"
      aria-labelledby="metodo-home-heading"
    >
      <Container>
        <div className="grid gap-9 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <p className="editorial-kicker">Método de execução</p>
            <h2 id="metodo-home-heading" className="type-section-title mt-5 max-w-[39rem] text-balance">
              Do diagnóstico à rotina da equipe.
            </h2>
            <p className="mt-5 max-w-[32rem] leading-7 text-cinza-pedra">
              Cada etapa produz uma entrega que ajuda a decidir, executar ou conferir a melhoria.
            </p>
            <Link
              href="/como-trabalhamos#metodologia-heading"
              className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-azul-profundo underline decoration-cobre-ink underline-offset-4 focus-visible:outline-cobre-ink"
            >
              Ver as entregas de cada etapa
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ol className="border-t border-[var(--color-border)] lg:col-span-6 lg:col-start-7">
            {phases.map((phase, index) => (
              <li
                key={phase.name}
                className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-b border-[var(--color-border)] py-5 sm:grid-cols-[2rem_minmax(0,1fr)_minmax(0,1.2fr)] sm:items-baseline"
              >
                <span className="text-xs font-semibold text-cobre-ink" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3 className="text-base font-semibold">{phase.name}</h3>
                <p className="col-start-2 mt-1 text-sm leading-6 text-cinza-pedra sm:col-start-3 sm:mt-0">
                  {phase.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

export function PracticePreview() {
  return (
    <section
      id="na-pratica"
      className="section-space bg-azul-profundo text-off-white"
      aria-labelledby="pratica-home-heading"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-x-8">
          <div className="lg:col-span-6">
            <p className="editorial-kicker">Na prática · Cenário ilustrativo</p>
            <h2 id="pratica-home-heading" className="type-section-title mt-5 max-w-[42rem] text-balance">
              Quanto tempo custa digitar o mesmo pedido de novo?
            </h2>
            <p className="type-lead mt-5 max-w-[36rem] text-azul-nevoa">
              Veja como separar redigitação de conferência necessária,
              estimar o esforço atual e escolher o que vale testar primeiro.
            </p>
            <Button href="/na-pratica" variant="light" size="lg" className="mt-7 w-full sm:w-auto">
              Explorar o cenário e calcular
            </Button>
          </div>
          <div className="border-y border-[var(--color-border-on-dark)] py-6 lg:col-span-5 lg:col-start-8 lg:py-8">
            <p className="text-xs font-semibold uppercase text-cobre-claro">
              Exemplo, não resultado de cliente
            </p>
            <p className="mt-3 text-[clamp(2.75rem,7vw,5rem)] font-semibold leading-none">
              22 h<span className="ml-2 text-xl font-normal text-azul-nevoa sm:text-2xl">/ mês</span>
            </p>
            <p className="mt-4 max-w-[26rem] text-sm leading-6 text-azul-nevoa">
              4 pessoas × 15 min de redigitação por dia × 22 dias ÷ 60.
              É tempo estimado de trabalho, não economia garantida.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
