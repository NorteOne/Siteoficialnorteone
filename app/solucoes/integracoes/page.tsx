import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { InterventionHero, InterventionDiagram } from "../CinematicIntervention";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

const pageTitle = "Integração de sistemas, plataformas e APIs";
const pageDescription =
  "Conecte ERP, CRM, atendimento e outras plataformas. A Norte One avalia compatibilidade, sincroniza informações e planeja como tratar falhas e divergências.";
const pagePath = "/solucoes/integracoes";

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

const fractures = [
  {
    number: "01",
    title: "O fato tem uma origem.",
    description: "O pagamento é confirmado em um sistema. O prazo prometido ao cliente é registrado em outro.",
  },
  {
    number: "02",
    title: "A transferência atrasa.",
    description: "O registro depende de uma cópia ou de uma importação manual. Enquanto isso, a próxima etapa trabalha com informação antiga.",
  },
  {
    number: "03",
    title: "A divergência vira retrabalho.",
    description: "A equipe precisa conferir a origem antes de corrigir cobrança, liberar um pedido ou fechar o período.",
  },
];

const beforeIntegrating = [
  {
    verb: "Simplificar",
    question: "A informação pode deixar de circular?",
    explanation: "Remover uma etapa ou ferramenta sem função evita criar outra conexão.",
  },
  {
    verb: "Substituir",
    question: "Uma ferramenta já cobre as duas necessidades?",
    explanation: "Trocar pode ser mais simples quando o processo é comum e a transição viável.",
  },
  {
    verb: "Conectar",
    question: "As partes funcionam e só falta continuidade?",
    explanation: "A integração preserva o que já funciona, desde que os sistemas ofereçam recursos e permissões compatíveis.",
  },
];

const risks = [
  "Propagar dados errados com mais velocidade.",
  "Depender de uma ferramenta que pode mudar limites ou acesso.",
  "Criar sincronizações sem uma fonte oficial de informação.",
  "Ocultar falhas quando não há monitoramento, alerta e responsável.",
];

export default function IntegracoesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Início", url: siteConfig.url },
          { name: "Soluções", url: `${siteConfig.url}/solucoes` },
          { name: "Integrações", url: `${siteConfig.url}${pagePath}` },
        ]}
      />

      <InterventionHero
        edition="connection"
        id="integracoes-heading"
        eyebrow="Integração de sistemas"
        breadcrumb="Integrações"
        title="Conecte os sistemas que sua operação já usa."
        description="Quando o comercial, o estoque e o financeiro trabalham com versões diferentes do mesmo dado, a decisão atrasa. Integramos plataformas para sincronizar o que cada área precisa saber."
        decisionTitle="O que precisa estar definido"
        decisions={[
          ["Fonte oficial", "Definir qual sistema registra o fato que vale."],
          ["Passagem", "Sincronizar apenas os dados necessários, na frequência que o trabalho exige."],
          ["Falha", "Avisar quem pode confirmar e corrigir uma ausência ou divergência."],
        ]}
      />

      <section className="section-space-generous bg-[var(--color-paper)]" aria-labelledby="fratura-heading" data-whatsapp-hide>
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase text-cobre-ink sm:text-sm">O problema</p>
              <h2 id="fratura-heading" className="type-section-title mt-5 max-w-[51rem] text-balance text-grafite">
                O dado muda em um sistema. Sua equipe precisa avisar o outro?
              </h2>
            </div>
            <p className="max-w-[31rem] self-end text-base leading-7 text-grafite/70 sm:text-lg sm:leading-8 lg:col-span-4 lg:col-start-9">
              Compare quando o fato aconteceu com quando a próxima área soube dele. Esse atraso ajuda a explicar por que uma decisão chegou tarde.
            </p>
          </div>

          <ol className="mt-10 grid sm:grid-cols-3 lg:mt-14 gap-y-5 gap-x-8">
            {fractures.map((fracture) => (
              <li key={fracture.number} className="min-w-0">
                <span aria-hidden="true" className="text-2xl font-semibold tabular-nums text-cobre-ink">{fracture.number}</span>
                <h3 className="type-item-title mt-4 text-grafite">{fracture.title}</h3>
                <p className="mt-5 max-w-[20rem] text-sm leading-6 text-grafite/70 sm:text-base sm:leading-7">{fracture.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section-space bg-[var(--color-paper-deep)]" aria-labelledby="alternativas-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase text-cobre-ink sm:text-sm">Antes da integração</p>
              <h2 id="alternativas-heading" className="type-section-title mt-5 max-w-[39rem] text-balance text-grafite">
                Nem todo sistema precisa se conectar a outro.
              </h2>
              <p className="mt-7 max-w-[34rem] text-base leading-7 text-grafite/70 sm:text-lg sm:leading-8">
                Avaliamos o que preservar, simplificar ou substituir para reduzir trabalho manual sem criar dependências desnecessárias.
              </p>
            </div>

            <dl className="lg:col-span-6 lg:col-start-7">
              {beforeIntegrating.map((item) => (
                <div key={item.verb} className="py-7">
                  <dt className="grid gap-2 sm:grid-cols-[7rem_1fr] sm:gap-x-6">
                    <span className="text-xs font-semibold uppercase text-cobre-ink">{item.verb}</span>
                    <span className="type-item-title text-grafite">{item.question}</span>
                  </dt>
                  <dd className="mt-3 text-sm leading-6 text-grafite/70 sm:ml-[8.5rem] sm:text-base sm:leading-7">{item.explanation}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="section-space bg-azul-profundo text-off-white" aria-labelledby="integracao-criterios-heading">
        <Container>
          <p className="text-xs font-semibold uppercase text-cobre-claro sm:text-sm">Critérios de decisão</p>
          <h2 id="integracao-criterios-heading" className="type-section-title mt-5 max-w-[56rem] text-balance">
            Integrar ou substituir? Comece pelo que já funciona.
          </h2>

          <div className="mt-14 grid sm:mt-16 lg:grid-cols-2">
            <div className="py-9 lg:pr-12 lg:py-12">
              <p className="text-xs font-semibold uppercase text-cobre-claro">Faz sentido quando</p>
              <ul className="mt-7 space-y-5 text-base leading-7 text-azul-nevoa/85">
                <li>as ferramentas atendem bem às suas funções principais;</li>
                <li>a quebra acontece na passagem de dados ou ações entre elas;</li>
                <li>há uma fonte oficial e alguém responsável por acompanhar a conexão.</li>
              </ul>
            </div>
            <div className="py-9 lg:pl-12 lg:py-12">
              <p className="text-xs font-semibold uppercase text-cobre-claro">Não faz sentido quando</p>
              <ul className="mt-7 space-y-5 text-base leading-7 text-azul-nevoa/85">
                <li>uma das ferramentas já não atende ao processo;</li>
                <li>dados, regras ou responsabilidades ainda não estão definidos;</li>
                <li>a conexão mantém etapas desnecessárias ou custa mais que a substituição.</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 grid lg:grid-cols-12 lg:gap-x-8">
            <h2 className="type-item-title lg:col-span-4">O acesso aos sistemas define o que pode ser conectado.</h2>
            <p className="mt-5 max-w-[45rem] text-base leading-7 text-azul-nevoa/80 lg:col-span-7 lg:col-start-6 lg:mt-0">
              APIs permitem que sistemas troquem informações sem redigitação. Verificamos quais dados e ações cada fornecedor disponibiliza, com quais permissões e limites. Se a API não atender ao fluxo, comparamos alternativas, como importações, antes de recomendar a integração.
            </p>
          </div>
        </Container>
      </section>

      <section className="section-space-generous bg-[var(--color-paper)]" aria-labelledby="integracao-riscos-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase text-cobre-ink sm:text-sm">Confiabilidade</p>
              <h2 id="integracao-riscos-heading" className="type-section-title mt-5 max-w-[42rem] text-balance text-grafite">
                Quatro falhas que uma integração precisa evitar.
              </h2>
            </div>
            <ol className="lg:col-span-6 lg:col-start-7">
              {risks.map((risk, index) => (
                <li key={risk} className="grid grid-cols-[2.5rem_1fr] gap-4 py-7">
                  <span className="text-xs font-semibold text-cobre-ink">{String(index + 1).padStart(2, "0")}</span>
                  <p className="type-item-title text-grafite">{risk}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-12 grid gap-8 pt-8 lg:grid-cols-12 lg:items-center lg:gap-x-10">
            <div className="min-w-0 lg:col-span-5 lg:col-start-8">
              <p className="text-xs font-semibold uppercase text-cobre-ink">Situação hipotética</p>
              <h2 className="type-item-title mt-5 text-grafite">O pagamento foi estornado. A previsão ainda conta com ele.</h2>
              <div className="mt-5 text-base leading-7 text-grafite/80">
              <p>Em uma empresa que vende serviços recorrentes, o meio de pagamento registra um estorno, mas o financeiro só descobre no fechamento. O saldo a receber permanece maior do que deveria.</p>
              <p className="mt-5">A conexão pode vincular o estorno à cobrança original, indicar a origem de cada registro e encaminhar divergências para revisão. O teste é conciliar os registros sem duplicar lançamentos. Se o problema é apenas uma etapa repetitiva, veja <Link href="/solucoes/automacao-de-processos" className="font-semibold text-azul-profundo underline decoration-cobre/50 underline-offset-4 hover:decoration-cobre">quando automatizar o processo</Link>.</p>
              </div>
            </div>
            <div className="min-w-0 lg:col-span-6 lg:col-start-1 lg:row-start-1"><InterventionDiagram tone="reconcile" compact /></div>
          </div>
        </Container>
      </section>

      <section className="section-space bg-[var(--color-paper-deep)]" aria-labelledby="integracoes-cta-heading">
        <Container>
          <p className="text-xs font-semibold uppercase text-cobre-ink sm:text-sm">Conversa</p>
          <h2 id="integracoes-cta-heading" className="type-section-title mt-6 max-w-[67rem] text-balance text-grafite">
            Qual divergência sua equipe precisa corrigir toda semana?
          </h2>
          <div className="mt-8 grid sm:mt-12 lg:grid-cols-12 lg:gap-x-8">
            <p className="type-lead max-w-[40rem] text-grafite/70 lg:col-span-6">Indique onde o dado nasce, onde diverge e quem precisa confiar nele. Isso ajuda a decidir se vale integrar, trocar uma ferramenta ou ajustar a rotina.</p>
            <div className="mt-8 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:flex lg:justify-end">
              <Button href="/contato" size="lg" variant="primary" className="w-full min-[375px]:w-auto" data-event="cta_integrations_click">Conversar sobre integração</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
