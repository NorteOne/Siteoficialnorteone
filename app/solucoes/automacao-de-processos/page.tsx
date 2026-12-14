import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

import { SolutionContact } from "../SolutionLink";
import styles from "./detail.module.css";

const pageTitle = "Automação de processos e atendimento empresarial";
const pageDescription =
  "A Norte One implementa automação para tarefas administrativas, atendimento, agendamento e acompanhamento comercial, com regras claras e supervisão humana.";
const pagePath = "/solucoes/automacao-de-processos";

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

const uses = [
  { title: "Aprovações e documentos", text: "Encaminhe solicitações pela alçada correta. Registre decisões e gere documentos aprovados sem refazer o trabalho." },
  { title: "Atendimento e rotina comercial", text: "Organize triagem, agenda, propostas e lembretes. Encaminhe negociações delicadas à equipe, com histórico." },
  { title: "Financeiro e operação", text: "Sinalize vencimentos e inconsistências, distribua tarefas e preserve a revisão humana para valores fora de regra." },
] as const;

export default function AutomationPage() {
  return (
    <div className={styles.page}>
      <BreadcrumbJsonLd items={[
        { name: "Início", url: siteConfig.url },
        { name: "Soluções", url: `${siteConfig.url}/solucoes` },
        { name: "Automação de processos", url: `${siteConfig.url}${pagePath}` },
      ]} />
      <section className={styles.hero} aria-labelledby="automacao-heading">
        <Container className={styles.heroGrid}>
          <div>
            <p className={styles.label}>Automação de processos</p>
            <h1 id="automacao-heading">Sua equipe pode entregar mais sem repetir o mesmo trabalho.</h1>
          </div>
          <div className={styles.heroSide}>
            <p>Transformamos rotinas manuais em fluxos com regras, responsáveis e histórico. A equipe assume as exceções, em vez de acompanhar cada etapa.</p>
            <SolutionContact front="automation" placement="hero" className={styles.button}>Conversar sobre automação</SolutionContact>
            <a className={styles.link} href="#antes-heading">Ver uma rotina em funcionamento <span aria-hidden="true">↓</span></a>
          </div>
        </Container>
      </section>

      <section className={styles.demo} aria-labelledby="antes-heading">
        <Container className={styles.demoGrid}>
          <div>
            <p className={styles.label}>Demonstração ilustrativa</p>
            <h2 id="antes-heading">Uma aprovação sem interromper a operação.</h2>
            <p>Regras de prazo e alçada tiram o acompanhamento da caixa de mensagens. O gestor continua no controle do que exige julgamento.</p>
          </div>
          <figure className={styles.swimlanes}>
            <figcaption>Pedido de compra <span>Fluxo de exemplo</span></figcaption>
            <div className={styles.lane}>
              <h3>Hoje · dependente de pessoas</h3>
              <ol>
                <li>Pedido no chat</li><li>Alguém cobra retorno</li><li>Decisão fica na conversa</li>
              </ol>
            </div>
            <div className={styles.lane}>
              <h3>Com automação · regras e responsáveis</h3>
              <ol>
                <li>Pedido registrado</li><li>Alçada define quem aprova</li><li>Decisão e aviso registrados</li>
              </ol>
            </div>
            <details className={styles.explain}>
              <summary>E se o pedido fugir da regra?</summary>
              <p>O pedido vai para revisão, com motivo, responsável e prazo. Nada é aprovado automaticamente nesse caminho.</p>
            </details>
          </figure>
        </Container>
      </section>

      <section className={styles.use} aria-labelledby="sinais-heading">
        <Container className={styles.useGrid}>
          <div>
            <h2 id="sinais-heading">Onde a automação libera capacidade.</h2>
            <p>Compare tempo por ocorrência, retrabalho e volume de exceções. Horas liberadas aumentam capacidade; não são automaticamente redução de despesas.</p>
            <Link className={styles.link} href="/na-pratica#calculadora-retrabalho">Estimar o custo do retrabalho <span aria-hidden="true">↗</span></Link>
          </div>
          <div className={styles.useList} id="criterios-heading">
            {uses.map(({ title, text }, index) => (
              <details key={title}>
                <summary><span aria-hidden="true">0{index + 1}</span> {title}</summary>
                <p>{text}</p>
              </details>
            ))}
            <details id="riscos-heading">
              <summary><span aria-hidden="true">04</span> Quando entra inteligência artificial?</summary>
              <p>IA pode classificar mensagens e resumir solicitações. Quando a resposta pede interpretação ou envolve dados sensíveis, o fluxo encaminha para revisão humana com acesso restrito.</p>
            </details>
          </div>
        </Container>
      </section>

      <section className={styles.close} aria-labelledby="automacao-cta-heading" data-whatsapp-hide>
        <Container className={styles.closeGrid}>
          <div>
            <h2 id="automacao-cta-heading">Qual rotina mais consome a atenção da sua equipe?</h2>
            <p id="exemplo-heading">Se o gargalo for a passagem de dados, veja como <Link href="/solucoes/integracoes">conectar sistemas</Link>.</p>
          </div>
          <div>
            <SolutionContact front="automation" className={styles.button}>Conversar sobre uma rotina</SolutionContact>
            <Link href="/contato#formulario-heading" className={styles.link} data-event="cta_automation_click">Apresentar meu projeto <span aria-hidden="true">↗</span></Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
