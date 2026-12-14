import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

import { SolutionContact } from "../SolutionLink";
import styles from "./detail.module.css";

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

const checks = [
  { title: "Uma fonte por informação", detail: "Cada sistema tem um papel. A regra define de onde vêm dados como cliente, cobrança e status do pedido." },
  { title: "Cada operação conta uma vez", detail: "Identificadores e conferência evitam gerar dois registros quando a mesma notificação chega de novo." },
  { title: "Falhas com destino", detail: "Registros de execução ajudam a entender o que falhou. Reenvios controlados e uma fila de exceções mantêm a equipe informada." },
] as const;

export default function IntegrationsPage() {
  return (
    <div className={styles.page}>
      <BreadcrumbJsonLd items={[
        { name: "Início", url: siteConfig.url },
        { name: "Soluções", url: `${siteConfig.url}/solucoes` },
        { name: "Integrações", url: `${siteConfig.url}${pagePath}` },
      ]} />
      <section className={styles.hero} aria-labelledby="integracoes-heading">
        <Container className={styles.heroInner}>
          <p className={styles.label}>Integração de sistemas</p>
          <h1 id="integracoes-heading">Seus sistemas podem trabalhar juntos.</h1>
          <p>Conectamos ERP, CRM, atendimento e pagamentos para que a informação chegue a quem precisa, sem depender de planilhas paralelas ou digitação repetida.</p>
          <div className={styles.actions}>
            <SolutionContact front="integration" placement="hero" className={styles.button}>Conversar sobre integração</SolutionContact>
            <a className={styles.link} href="#fratura-heading">Ver como circulam os dados <span aria-hidden="true">↓</span></a>
          </div>
        </Container>
      </section>

      <section className={styles.map} aria-labelledby="fratura-heading">
        <Container>
          <div className={styles.mapHead}>
            <div><p className={styles.label}>Arquitetura ilustrativa</p><h2 id="fratura-heading">Da venda ao pedido, sem recadastrar.</h2></div>
            <p>Uma venda ganha no CRM gera um pedido no ERP após validação. O número do pedido volta para a negociação, onde comercial e operação podem acompanhá-lo.</p>
          </div>
          <figure className={styles.diagram}>
            <figcaption><span>Percurso do pedido</span><span>Exemplo fictício</span></figcaption>
            <ol className={styles.pipeline}>
              <li><small>01 · Origem</small><strong>CRM</strong><span>Venda marcada como ganha</span></li>
              <li><small>02 · Validação</small><strong>Integração</strong><span>Confere cliente, itens e duplicidade</span></li>
              <li><small>03 · Destino</small><strong>ERP</strong><span>Cria e devolve o número do pedido</span></li>
            </ol>
            <details>
              <summary>O que acontece se o ERP estiver indisponível?</summary>
              <p>A integração registra a falha e tenta novamente dentro da política definida. Se a falha persistir, o pedido fica sinalizado para revisão; ele não aparece como criado no CRM.</p>
            </details>
          </figure>
        </Container>
      </section>

      <section className={styles.rules} aria-labelledby="integracao-criterios-heading">
        <Container className={styles.rulesGrid}>
          <div>
            <h2 id="integracao-criterios-heading">O dado precisa chegar certo. E a falha, aparecer.</h2>
            <p id="alternativas-heading">APIs permitem consultar ou atualizar dados; webhooks avisam quando um evento acontece. A escolha depende do que cada fornecedor disponibiliza, das permissões e do volume do processo.</p>
          </div>
          <dl id="integracao-riscos-heading">
            {checks.map(({title, detail}) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}
          </dl>
        </Container>
      </section>

      <section className={styles.close} aria-labelledby="integracoes-cta-heading" data-whatsapp-hide>
        <Container className={styles.closeGrid}>
          <div>
            <h2 id="integracoes-cta-heading">Qual informação hoje precisa ser lançada duas vezes?</h2>
            <p>Se o gargalo está dentro de uma rotina, explore a <Link href="/solucoes/automacao-de-processos">automação de processos</Link>.</p>
          </div>
          <div>
            <SolutionContact front="integration" className={styles.button}>Conversar sobre meus sistemas</SolutionContact>
            <Link href="/contato#formulario-heading" className={styles.link} data-event="cta_integrations_click">Apresentar meu projeto <span aria-hidden="true">↗</span></Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
