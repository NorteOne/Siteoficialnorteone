import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

import { SolutionContact } from "../SolutionLink";
import styles from "./detail.module.css";

const pageTitle = "Engenharia de software e sistemas sob medida";
const pageDescription =
  "Desenvolvemos sistemas web e plataformas sob medida. A Norte One avalia alternativas e define arquitetura, escopo e critérios de entrega com foco na operação.";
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

const delivery = [
  { key: "01", title: "Escopo e protótipo", text: "Definimos os fluxos e critérios de aceite. Um protótipo ajuda a validar as decisões antes de investir na versão completa." },
  { key: "02", title: "Engenharia e homologação", text: "Conforme o projeto, organizamos a aplicação em módulos, definimos permissões e validamos jornadas críticas em ambiente separado, com testes automatizados quando aplicáveis." },
  { key: "03", title: "Implantação e evolução", text: "Planejamos versão, publicação e reversão. Documentação, monitoramento e manutenção entram no escopo conforme o contrato." },
] as const;

export default function CustomSoftwarePage() {
  return (
    <div className={styles.page}>
      <BreadcrumbJsonLd items={[
        { name: "Início", url: siteConfig.url },
        { name: "Soluções", url: `${siteConfig.url}/solucoes` },
        { name: "Software próprio", url: `${siteConfig.url}${pagePath}` },
      ]} />
      <section className={styles.hero} aria-labelledby="software-heading">
        <Container className={styles.heroGrid}>
          <div>
            <p className={styles.label}>Engenharia de software</p>
            <h1 id="software-heading">Seu negócio tem regras próprias. Seu software também pode ter.</h1>
            <p>Desenvolvemos sistemas sob medida, aplicativos e plataformas digitais para operar de um jeito que ferramentas prontas não atendem ou para colocar um novo produto em operação.</p>
            <SolutionContact front="software" placement="hero" className={styles.button}>Conversar sobre meu projeto</SolutionContact>
          </div>
          <dl className={styles.index}>
            <div><dt>01</dt><dd>Sistemas internos e portais</dd></div>
            <div><dt>02</dt><dd>Aplicativos e novos produtos</dd></div>
            <div><dt>03</dt><dd>Modernização de sistemas</dd></div>
          </dl>
        </Container>
      </section>
      <section className={styles.demo} aria-labelledby="quando-sim-heading">
        <Container className={styles.demoGrid}>
          <div>
            <p className={styles.label}>Protótipo ilustrativo</p>
            <h2 id="quando-sim-heading">Cada equipe vê a próxima decisão.</h2>
            <p>Imagine um portal de pedidos sob encomenda. O time comercial precisa confirmar o prazo; a produção precisa reservar capacidade. O sistema reúne essas etapas com regras e acessos próprios.</p>
          </div>
          <figure className={styles.prototype}>
            <figcaption><span>Portal de encomendas</span><span>Dados fictícios</span></figcaption>
            <div className={styles.protoBody}>
              <div className={styles.ticket}><span>Pedido EX-104</span><strong>Revisar prazo</strong><p>A data solicitada exige conferência da produção.</p></div>
              <div className={styles.roles}>
                <details><summary>Visão do comercial</summary><p>Consulte a situação do pedido antes de confirmar o prazo com o cliente.</p></details>
                <details><summary>Visão da produção</summary><p>Confirme a capacidade e registre uma data alternativa, se necessário.</p></details>
              </div>
            </div>
          </figure>
        </Container>
      </section>
      <section className={styles.delivery} aria-labelledby="quando-nao-heading">
        <Container>
          <div className={styles.deliveryHead}><h2 id="quando-nao-heading">Da regra de negócio à entrega verificável.</h2><p id="nao-construir-heading">O projeto começa pelo fluxo que precisa funcionar. Escopo, critérios de aceite e fases de implantação são definidos antes da execução.</p></div>
          <ol className={styles.route} id="custo-heading">
            {delivery.map(({ key, title, text }) => <li key={key}><span aria-hidden="true">{key}</span><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
          <p id="perguntas-heading">Se os sistemas já cobrem as regras e o problema é a troca de dados, veja <Link href="/solucoes/integracoes">integração de sistemas</Link>.</p>
        </Container>
      </section>
      <section className={styles.close} aria-labelledby="software-cta-heading" data-whatsapp-hide>
        <Container className={styles.closeGrid}>
          <h2 id="software-cta-heading">O que sua plataforma precisa fazer que hoje não é possível?</h2>
          <div>
            <SolutionContact front="software" className={styles.button}>Conversar sobre software sob medida</SolutionContact>
            <Link href="/contato#formulario-heading" className={styles.link} data-event="cta_custom_software_click">Apresentar meu projeto <span aria-hidden="true">↗</span></Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
