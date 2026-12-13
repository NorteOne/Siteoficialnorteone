import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type DecisionItem = readonly [label: string, detail: string];

type EnterpriseDecisionHeroProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  decisionTitle: string;
  decisions: readonly DecisionItem[];
  breadcrumb?: string;
  children?: ReactNode;
};

export function EnterpriseDecisionHero({
  id, eyebrow, title, description, decisionTitle, decisions, breadcrumb, children,
}: EnterpriseDecisionHeroProps) {
  return (
    <section aria-labelledby={id} className="relative isolate border-b border-cobre/35 bg-azul-noturno py-14 text-off-white sm:py-20 lg:py-24">
      <Container>
        {breadcrumb ? (
          <nav aria-label="Navegação estrutural" className="mb-9 text-sm text-azul-nevoa sm:mb-12">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li><Link href="/" className="inline-flex min-h-9 items-center pr-1 underline decoration-cobre/70 underline-offset-4 hover:text-white">Início</Link></li>
              <li aria-hidden="true" className="text-cobre-claro">/</li>
              <li><Link href="/solucoes" className="inline-flex min-h-9 items-center px-1 underline decoration-cobre/70 underline-offset-4 hover:text-white">Soluções</Link></li>
              <li aria-hidden="true" className="text-cobre-claro">/</li>
              <li aria-current="page" className="text-off-white">{breadcrumb}</li>
            </ol>
          </nav>
        ) : null}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-7">
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[.16em] text-cobre-claro sm:text-sm">
              <span aria-hidden="true" className="h-px w-6 shrink-0 bg-cobre-claro" />
              {eyebrow}
            </p>
            <h1 id={id} className="type-page-title mt-5 max-w-[17ch] text-balance sm:mt-7">{title}</h1>
            <p className="type-lead mt-6 max-w-[44rem] text-azul-nevoa sm:mt-7">{description}</p>
            {children ? (
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">{children}</div>
            ) : (
              <Button href="/contato" size="lg" variant="accent" className="mt-7">Conversar sobre a operação</Button>
            )}
          </div>
          <aside aria-label={decisionTitle} className="min-w-0 border border-azul-nevoa/20 border-l-cobre-claro bg-azul-noturno/65 px-5 py-6 sm:px-7 sm:py-8 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[.12em] text-cobre-claro">{decisionTitle}</p>
            <dl className="mt-4 divide-y divide-azul-nevoa/15 border-y border-azul-nevoa/15">
              {decisions.map(([label, detail], index) => (
                <div key={label} className="grid grid-cols-[1.8rem_1fr] gap-x-3 gap-y-1 py-4">
                  <dt className="col-span-2 grid grid-cols-[1.8rem_minmax(0,1fr)] gap-x-3 font-bold leading-6 text-off-white">
                    <span aria-hidden="true" className="pt-0.5 text-xs font-bold tabular-nums text-cobre-claro">{String(index + 1).padStart(2, "0")}</span>
                    <span>{label}</span>
                  </dt>
                  <dd className="col-start-2 text-sm leading-6 text-azul-nevoa">{detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Container>
    </section>
  );
}

const photoDescriptions = {
  comercio: "Pessoa confere uma peça e anota detalhes no balcão de uma loja.",
  saude: "Profissional na recepção de uma clínica consulta um tablet e faz anotações.",
  logistica: "Trabalhador em um centro de distribuição entre pallets e docas de expedição.",
} as const;
type PhotoKey = keyof typeof photoDescriptions;

export function EnterpriseScenarioPhoto({
  context, sizes, wide = false,
}: {
  context: PhotoKey;
  sizes: string;
  wide?: boolean;
}) {
  return (
    <figure className="m-0 min-w-0">
      <div className={wide ? "relative aspect-[16/9] overflow-hidden bg-azul-profundo" : "relative aspect-[4/3] overflow-hidden bg-azul-profundo"}>
        <Image
          src={`/images/gold/${context}.webp`}
          alt={photoDescriptions[context]}
          fill
          sizes={sizes}
          loading="lazy"
          className="object-cover"
        />
      </div>
      <figcaption className="mt-2 text-xs leading-5 text-grafite/75">Imagem ilustrativa. Não retrata um cliente da Norte One.</figcaption>
    </figure>
  );
}
