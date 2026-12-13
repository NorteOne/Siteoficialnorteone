import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { InterventionHero, InterventionDiagram, PathLink, type EditorialDiagram } from "./CinematicIntervention";
import styles from "./interventions.module.css";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

const pageTitle = "Software sob medida, automação e integrações";
const pageDescription =
  "Reduza retrabalho, conecte sistemas e organize o atendimento com a Norte One. Software sob medida, automação de processos e IA aplicada a gargalos reais.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/solucoes" },
  openGraph: {
    ...socialLocale,
    type: "website",
    url: "/solucoes",
    title: `Norte One — ${pageTitle}`,
    description: pageDescription,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `Norte One — ${pageTitle}`,
    description: pageDescription,
    images: [{ url: socialImage.url, alt: socialImage.alt }],
  },
};

const operationalNeeds = [
  {
    number: "01",
    category: "Processo e configuração",
    title: "O que já existe pode resolver.",
    description:
      "Se cada pessoa trabalha de um jeito, defina a regra. Se a ferramenta já oferece o recurso, teste-o antes de trocar de sistema.",
  },
  {
    number: "02",
    category: "Automação",
    title: "A mesma tarefa toma tempo toda semana.",
    description:
      "Se a regra é estável, teste automatizar a etapa repetitiva e mantenha a revisão humana nas exceções.",
  },
  {
    number: "03",
    category: "Integração",
    title: "A passagem quebra o fluxo.",
    description:
      "Se cada sistema atende bem à sua função e o erro aparece na transferência, a conexão merece ser comparada com a troca.",
  },
  {
    number: "04",
    category: "Desenvolvimento",
    title: "Uma regra central continua de fora.",
    description:
      "Se nem ajustes nem conexões cobrem uma necessidade recorrente que importa ao negócio, estime o custo de construir e manter.",
  },
];

const responsePaths = [
  {
    number: "01",
    title: "Organização de processos",
    description:
      "Redesenhamos a rotina com responsáveis e critérios explícitos. Quando o recurso já existe na ferramenta, avaliamos configurá-lo em vez de acrescentar outro sistema.",
    condition: "Quando a dificuldade está na rotina ou em recursos existentes que ainda não foram aproveitados.",
    href: null,
    linkLabel: null,
  },
  {
    number: "02",
    title: "Integração de sistemas",
    description:
      "Conectamos sistemas que cumprem papéis diferentes sem substituir suas funções principais. Cada informação tem uma origem definida.",
    condition: "Para ferramentas que funcionam separadas, mas exigem pontes manuais.",
    href: "/solucoes/integracoes",
    linkLabel: "Explorar integração de sistemas",
  },
  {
    number: "03",
    title: "Automação de processos",
    description:
      "Executamos etapas recorrentes conforme regras claras. A equipe avalia os casos fora de padrão e pode corrigir ou interromper o fluxo.",
    condition: "Para rotinas frequentes em que trabalho manual limita a capacidade.",
    href: "/solucoes/automacao-de-processos",
    linkLabel: "Conhecer automação de processos",
  },
  {
    number: "04",
    title: "Software sob medida",
    description:
      "Construímos para regras próprias quando as alternativas existentes não atendem. Definimos o primeiro escopo e o que a empresa terá de manter.",
    condition: "Para processos centrais com necessidades próprias e recorrentes.",
    href: "/solucoes/solucoes-sob-medida",
    linkLabel: "Conhecer sistemas sob medida",
  },
  {
    number: "05",
    title: "Atendimento inteligente",
    description:
      "Conectamos WhatsApp, histórico e agendamento quando o fluxo pede. A IA pode ajudar a organizar solicitações, sem substituir a equipe nos casos que exigem avaliação humana.",
    condition: "Quando o cliente precisa repetir o contexto a cada troca de atendente.",
    href: "/contato",
    linkLabel: "Converse sobre seu atendimento",
  },
];

const pathDiagrams: Partial<Record<string, EditorialDiagram>> = {
  "02": "mapping",
  "03": "routine",
  "04": "ownership",
};

const situations = [
  {
    title: "Histórico de atendimento",
    context:
      "Uma assistência recebe dúvidas sobre serviços em vários canais. Quem assume o atendimento precisa achar o histórico antes de orientar o cliente.",
    direction:
      "Definir um registro por solicitação e testar o histórico da ferramenta atual antes de integrar canais.",
  },
  {
    title: "Autorização fora do padrão",
    context:
      "Uma empresa precisa aprovar uma condição excepcional antes de iniciar um trabalho, mas a responsabilidade muda conforme o valor.",
    direction:
      "Documentar os limites e verificar se a ferramenta atual permite registrar quem aprovou e por quê.",
  },
];

export default function SolucoesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Início", url: siteConfig.url },
          { name: "Soluções", url: `${siteConfig.url}/solucoes` },
        ]}
      />

      <InterventionHero
        edition="portfolio"
        id="solucoes-hero-heading"
        eyebrow="Estratégia, processos e tecnologia"
        title="Escolha a intervenção que o problema exige."
        description="Configurar o que a empresa já usa pode exigir menos investimento do que construir do zero. Compare cada opção pelo que resolve, pelo esforço de adoção e pelo que terá de ser mantido."
        decisionTitle="O que justifica a mudança"
        decisions={[
          ["Adequação", "A alternativa cobre a necessidade e as exceções importantes?"],
          ["Adoção", "Quanto a rotina muda para quem vai usar?"],
          ["Custo total", "Quanto custa implantar, adotar e manter? Quem acompanha os ajustes?"],
        ]}
      >
        <Button href="/contato" size="lg" variant="accent">Avaliar suas alternativas</Button>
        <a href="#respostas-heading" className="inline-flex min-h-11 items-center font-semibold text-off-white underline decoration-cobre underline-offset-4 hover:decoration-off-white">Comparar caminhos</a>
      </InterventionHero>

      <section
        className="section-space-generous bg-[var(--color-paper)]"
        aria-labelledby="areas-heading"
      >
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-7">
              <p className="editorial-kicker">
                Grau de intervenção
              </p>
              <h2
                id="areas-heading"
                className="type-section-title mt-6 max-w-[58rem] text-balance text-grafite"
              >
                Comece pela menor mudança que resolve.
              </h2>
            </div>
            <p className="type-lead max-w-[31rem] self-end text-grafite/70 lg:col-span-4 lg:col-start-9">
              A mesma queixa pode ter causas diferentes. Descubra qual hipótese testar antes de decidir o tamanho do investimento.
            </p>
          </div>

          <ol className="mt-10 grid gap-x-9 gap-y-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {operationalNeeds.map((need) => (
              <li
                key={need.number}
                className="min-w-0"
              >
                <span aria-hidden="true" className="text-2xl font-semibold tabular-nums text-cobre-ink">
                  {need.number}
                </span>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-cobre-ink">
                  {need.category}
                </p>
                <h3 className="type-item-title mt-2 text-grafite">
                  {need.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-grafite/80 sm:text-base sm:leading-7">
                  {need.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section
        className={`section-space-generous ${styles.portfolioBlock}`}
        aria-labelledby="respostas-heading"
        data-whatsapp-hide
      >
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-8">
              <p className={styles.label}>
                O que a Norte One pode implementar
              </p>
              <h2
                id="respostas-heading"
                className="type-section-title scroll-mt-28 mt-6 max-w-[58rem] text-balance"
              >
                Cinco caminhos, de reorganizar a rotina a criar um sistema.
              </h2>
            </div>
            <p className="type-lead max-w-[29rem] self-end text-azul-nevoa/80 lg:col-span-4">
              Os caminhos podem ser combinados quando isso simplifica o trabalho, não para acrescentar ferramentas sem necessidade.
            </p>
          </div>

          <ol role="list" className={styles.portfolioItems}>
            {responsePaths.map((path) => {
              const diagram = pathDiagrams[path.number];
              return (
                <li key={path.number} id={path.number === "05" ? "atendimento-inteligente" : undefined}
                  className={diagram ? `${styles.hasImage} scroll-mt-28` : "scroll-mt-28"}>
                  <div>
                    <span className={styles.portfolioBadge} aria-hidden="true">{path.number}</span>
                    <h3>{path.title}</h3>
                    <p>{path.description}</p>
                    <strong className={styles.portfolioCue}>Quando aplicar</strong>
                    <p>{path.condition}</p>
                    {path.href && path.linkLabel ? <PathLink href={path.href}>{path.linkLabel}</PathLink> : null}
                  </div>
                  {diagram ? <InterventionDiagram tone={diagram} compact /> : null}
                </li>
              );
            })}
          </ol>

        </Container>
      </section>

      <section
        className="section-space bg-[var(--color-paper)]"
        aria-labelledby="situacoes-heading"
      >
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-8">
              <p className="editorial-kicker">
                Dois cenários hipotéticos
              </p>
              <h2
                id="situacoes-heading"
                className="type-section-title mt-6 max-w-[59rem] text-balance text-grafite"
              >
                Antes de acrescentar uma ferramenta, teste a regra.
              </h2>
            </div>
            <p className="type-lead max-w-[31rem] self-end text-grafite/70 lg:col-span-4">
              Situações parecidas podem pedir intervenções diferentes. O ponto de partida é o que precisa acontecer na próxima etapa.
            </p>
          </div>

          <div className="mt-10 grid gap-9 lg:mt-14 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-6">
              <InterventionDiagram tone="cases" compact />
            </div>
            <dl className="lg:col-span-6">
              {situations.map((situation) => (
                <div key={situation.title} className="py-5 first:pt-0 lg:first:pt-5">
                  <dt className="type-item-title text-grafite">{situation.title}</dt>
                  <dd className="mt-2 leading-7 text-grafite/80">{situation.context}</dd>
                  <dd className="mt-3 leading-7 text-azul-profundo">
                    <span className="block text-xs font-bold uppercase tracking-wider text-cobre-ink">Direção possível</span>
                    {situation.direction}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section
        className="section-space bg-[var(--color-paper-deep)]"
        aria-labelledby="solucoes-cta-heading"
      >
        <Container>
          <p className="editorial-kicker">
            Como começar
          </p>
          <h2
            id="solucoes-cta-heading"
            className="type-section-title mt-8 max-w-[68rem] text-balance text-grafite"
          >
            Tem mais de um caminho à vista?
          </h2>

          <div className="mt-8 grid sm:mt-12 lg:grid-cols-12 lg:gap-x-8">
            <p className="type-lead max-w-[40rem] text-grafite/70 lg:col-span-6">
              Conte o que já tentou, o que funcionou e onde a solução ainda falha. Isso ajuda a comparar o próximo passo sem descartar o que sua empresa já tem. Para uma equipe pequena, pode ser suficiente ajustar uma única rotina.
            </p>
            <div className="mt-8 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:flex lg:justify-end">
              <Button
                href="/contato"
                size="lg"
                variant="primary"
                className="w-full min-[375px]:w-auto"
                data-event="cta_solutions_click"
              >
                Comparar opções para minha empresa
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
