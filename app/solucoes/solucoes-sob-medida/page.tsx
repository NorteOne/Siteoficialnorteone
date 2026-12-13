import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { InterventionHero, InterventionDiagram } from "../CinematicIntervention";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

const pageTitle = "Desenvolvimento de software e sistemas sob medida";
const pageDescription =
  "Desenvolvimento de software para processos que ferramentas genéricas não atendem bem. A Norte One conecta análise de negócio, implementação e acompanhamento.";
const pagePath = "/solucoes/solucoes-sob-medida";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pagePath },
  openGraph: {
    ...socialLocale,
    type: "website",
    url: pagePath,
    title: `${pageTitle} | Norte One`,
    description: pageDescription,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Norte One`,
    description: pageDescription,
    images: [{ url: socialImage.url, alt: socialImage.alt }],
  },
};

const alternatives = [
  {
    title: "Regras próprias na etapa em que importam",
    description:
      "A ferramenta ajuda a aplicar limites, exceções e aprovações antes que um compromisso seja assumido.",
  },
  {
    title: "Decisões que a equipe pode explicar",
    description:
      "Histórico e permissões deixam claro quem decidiu, com base em quais dados e qual regra estava em vigor.",
  },
  {
    title: "Menos cálculo fora do fluxo",
    description:
      "Validações entram no momento certo em vez de depender de uma conferência no fim, quando corrigir custa mais.",
  },
  {
    title: "Continuidade com as ferramentas existentes",
    description:
      "Integrações conectam o sistema próprio às fontes e aos serviços que continuam fazendo parte do processo.",
  },
];

const investmentCriteria = [
  "Definir qual gargalo o software deve resolver e como avaliar a melhoria.",
  "Comparar o custo total de ajustar, integrar ou construir: licenças, migração, treinamento e manutenção.",
  "Priorizar o fluxo central para começar com um escopo que a equipe consiga usar e validar.",
  "Estabelecer responsáveis por decisões, adoção e manutenção desde o início.",
];

const reasonsToConsider = [
  {
    title: "A lacuna está em um processo central.",
    description:
      "O problema é recorrente, afeta uma parte importante da operação e não é apenas uma preferência.",
  },
  {
    title: "As alternativas não resolvem a necessidade.",
    description:
      "Configurar ou conectar ferramentas existentes ainda deixa sem resposta o fluxo que importa.",
  },
  {
    title: "A empresa pode sustentar o produto.",
    description:
      "Existem responsáveis, regras compreendidas e capacidade para manter e evoluir a solução.",
  },
];

const ownershipCosts = [
  {
    title: "Decisão",
    description: "Priorizar necessidades, recusar desvios e manter uma direção coerente.",
  },
  {
    title: "Operação",
    description: "Apoiar pessoas, dados, permissões, exceções e mudanças de rotina.",
  },
  {
    title: "Manutenção e evolução",
    description: "Prever correções, hospedagem, atualizações e um ritmo sustentável de melhorias.",
  },
];

export default function SolucoesSobMedidaPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Início", url: siteConfig.url },
          { name: "Soluções", url: `${siteConfig.url}/solucoes` },
          { name: "Software próprio", url: `${siteConfig.url}${pagePath}` },
        ]}
      />

      <InterventionHero
        edition="software"
        id="software-heading"
        eyebrow="Software sob medida"
        breadcrumb="Software próprio"
        title="Software próprio só quando a operação pede."
        description="Considere desenvolver quando ferramentas disponíveis deixam de fora uma regra decisiva e recorrente. Compare o benefício de resolver essa lacuna com o custo de operar, manter e evoluir um sistema próprio."
        decisionTitle="Antes de desenvolver"
        decisions={[
          ["O que falta", "Identificar a regra ou atividade que as ferramentas atuais não atendem."],
          ["O que fica", "Preservar as partes úteis e comparar ajuste, integração e desenvolvimento."],
          ["Como validar", "Definir o primeiro fluxo, quem vai usar e como verificar a melhoria."],
        ]}
      />

      <section className="section-space-generous bg-[var(--color-paper)]" aria-labelledby="nao-construir-heading" data-whatsapp-hide>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase text-cobre-ink sm:text-sm">Resultado na rotina</p>
              <h2 id="nao-construir-heading" className="type-section-title mt-5 max-w-[43rem] text-balance text-grafite">
                Quando o sistema não comporta a regra, a empresa improvisa.
              </h2>
              <p className="mt-7 max-w-[35rem] text-base leading-7 text-grafite/70 sm:text-lg sm:leading-8">
                Uma planilha complementar pode ser suficiente. O investimento começa a se justificar quando o improviso recorrente compromete prazos, aprovações ou decisões que afetam a entrega.
              </p>
            </div>

            <ol className="lg:col-span-6 lg:col-start-7">
              {alternatives.map((alternative, index) => (
                <li key={alternative.title} className="grid gap-3 py-7 sm:grid-cols-[3rem_1fr] sm:gap-x-5">
                  <span className="text-xs font-semibold text-cobre-ink">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="type-item-title text-grafite">{alternative.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-grafite/70 sm:text-base sm:leading-7">{alternative.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="section-space bg-azul-profundo text-off-white" aria-labelledby="quando-nao-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase text-cobre-claro sm:text-sm">Decisão de investimento</p>
              <h2 id="quando-nao-heading" className="type-section-title mt-5 max-w-[42rem] text-balance">
                Teste primeiro a regra que justifica o projeto.
              </h2>
              <p className="mt-7 max-w-[35rem] text-base leading-7 text-azul-nevoa/80 sm:text-lg sm:leading-8">
                O primeiro escopo precisa ser pequeno o bastante para validar uma rotina real e importante o bastante para orientar a decisão de continuar.
              </p>
            </div>

            <ol className="min-w-0 lg:col-span-6 lg:col-start-7 gap-y-5 gap-x-8">
              {investmentCriteria.map((reason, index) => (
                <li key={reason} className="grid grid-cols-[2rem_1fr] gap-3 py-5">
                  <span aria-hidden="true" className="text-sm font-bold tabular-nums text-cobre-claro">{String(index + 1).padStart(2, "0")}</span>
                  <p className="text-base leading-7 text-azul-nevoa/90">{reason}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="section-space bg-[var(--color-paper)]" aria-labelledby="quando-sim-heading">
        <Container>
          <div className="max-w-[57rem]">
            <p className="text-xs font-semibold uppercase text-cobre-ink sm:text-sm">Quando considerar</p>
            <h2 id="quando-sim-heading" className="type-section-title mt-5 text-balance text-grafite">
              Uma necessidade específica pode justificar uma resposta própria.
            </h2>
          </div>

          <dl className="mt-14 sm:mt-16 lg:mt-20">
            {reasonsToConsider.map((reason, index) => (
              <div key={reason.title} className="grid gap-4 py-8 sm:grid-cols-12 sm:gap-x-8 sm:py-9">
                <dt className="grid gap-4 sm:col-span-6 sm:grid-cols-6 sm:gap-x-8">
                  <span aria-hidden="true" className="text-xs font-semibold text-cobre-ink">{String(index + 1).padStart(2, "0")}</span>
                  <span className="type-item-title text-grafite sm:col-span-5">{reason.title}</span>
                </dt>
                <dd className="max-w-[36rem] text-sm leading-6 text-grafite/70 sm:col-span-5 sm:col-start-8 sm:text-base sm:leading-7">{reason.description}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="section-space-generous bg-[var(--color-paper-deep)]" aria-labelledby="custo-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-semibold uppercase text-cobre-ink sm:text-sm">Custo total</p>
              <h2 id="custo-heading" className="type-section-title mt-5 max-w-[42rem] text-balance text-grafite">
                O custo do software não termina na entrega.
              </h2>
              <p className="mt-7 max-w-[35rem] text-base leading-7 text-grafite/70 sm:text-lg sm:leading-8">
                Além do desenvolvimento, orce implantação, migração, suporte e atualizações. Combine quem pode manter o código e como os dados poderão ser exportados se houver troca de fornecedor.
              </p>
            </div>

            <dl className="min-w-0 lg:col-span-6 lg:col-start-7">
              {ownershipCosts.map((cost) => (
                <div key={cost.title} className="grid gap-3 py-7 sm:grid-cols-5 sm:gap-x-8">
                  <dt className="type-item-title text-grafite sm:col-span-2">{cost.title}</dt>
                  <dd className="text-sm leading-6 text-grafite/70 sm:col-span-3 sm:text-base sm:leading-7">{cost.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="section-space bg-[var(--color-paper)]" aria-labelledby="perguntas-heading">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-x-10">
            <div className="min-w-0 lg:col-span-6">
              <p className="text-xs font-semibold uppercase text-cobre-ink sm:text-sm">Situação hipotética</p>
              <h2 id="perguntas-heading" className="type-section-title mt-5 max-w-[42rem] text-balance text-grafite">
                O orçamento prometeu um prazo que a produção não consegue cumprir.
              </h2>
              <div className="mt-5 text-base leading-7 text-grafite/80">
              <p>Uma empresa produz encomendas com combinações específicas de medidas, materiais e etapas. Se o sistema só registra itens de catálogo, a equipe estima capacidade em planilhas e pode prometer uma data inviável.</p>
              <p className="mt-5">Vale testar primeiro um único tipo de encomenda e confirmar se prazo e restrições são validados antes do envio do orçamento. Se as regras já existem nas ferramentas e o problema está apenas entre elas, avalie primeiro <Link href="/solucoes/integracoes" className="font-semibold text-azul-profundo underline decoration-cobre/50 underline-offset-4 hover:decoration-cobre">uma integração</Link>.</p>
              </div>
            </div>
            <div className="min-w-0 lg:col-span-7"><InterventionDiagram tone="criteria" compact /></div>
          </div>

        </Container>
      </section>

      <section className="section-space bg-[var(--color-paper-deep)]" aria-labelledby="software-cta-heading">
        <Container>
          <p className="text-xs font-semibold uppercase text-cobre-ink sm:text-sm">Conversa</p>
          <h2 id="software-cta-heading" className="type-section-title mt-6 max-w-[67rem] text-balance text-grafite">
            Que regra sua ferramenta atual não consegue aplicar?
          </h2>
          <div className="mt-8 grid sm:mt-12 lg:grid-cols-12 lg:gap-x-8">
            <p className="max-w-[40rem] text-base leading-7 text-grafite/70 sm:text-lg sm:leading-8 lg:col-span-6">Descreva a regra e o que acontece quando ela falha. Com isso, dá para comparar uma adaptação, uma integração e um sistema próprio.</p>
            <div className="mt-8 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:flex lg:justify-end">
              <Button href="/contato" size="lg" variant="primary" className="w-full min-[375px]:w-auto" data-event="cta_custom_software_click">Avaliar a necessidade de software próprio</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
