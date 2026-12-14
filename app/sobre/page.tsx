import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";
import styles from "./sobre.module.css";

const pageTitle = "A Norte One | Tecnologia empresarial em Sinop, MT";
const pageDescription =
  "A Norte One é uma empresa de tecnologia empresarial de Sinop (MT) que conecta visão de negócio, engenharia de software e inteligência artificial aplicada.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "/sobre" },
  openGraph: {
    ...socialLocale,
    type: "website",
    url: "/sobre",
    title: pageTitle,
    description: pageDescription,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [{ url: socialImage.url, alt: socialImage.alt }],
  },
};

const companyPrinciples = [
  {
    title: "O negócio define a prioridade",
    description: "O investimento deve responder a um problema concreto, com uma razão clara para acontecer agora.",
  },
  {
    title: "A tecnologia acompanha o contexto",
    description: "Melhorar uma ferramenta, integrar plataformas ou desenvolver software são escolhas do projeto. A IA entra quando tem uma função definida e supervisão adequada.",
  },
  {
    title: "O escopo torna a decisão explícita",
    description: "Entregas, prazos e responsabilidades são definidos na proposta e no contrato. Se houver suporte após a entrega, suas condições também são definidas nesses documentos.",
  },
];

export default function SobrePage() {
  return (
    <div className={styles.page}>
      <BreadcrumbJsonLd
        items={[
          { name: "Início", url: siteConfig.url },
          { name: "A Norte One", url: `${siteConfig.url}/sobre` },
        ]}
      />

      <section className={styles.hero} aria-labelledby="sobre-hero-heading">
        <Container className={styles.front}>
          {/* Preserve inbound references to the former founder section. */}
          <div id="fundador" className={styles.intro}>
            <p className={styles.kicker}>A Norte One · Sinop, MT</p>
            <h1 id="sobre-hero-heading">O negócio orienta <span>a tecnologia.</span></h1>
            <p>
              A Norte One é uma empresa de tecnologia empresarial com sede em Sinop, Mato Grosso.
              Reunimos visão de negócio, engenharia de software e inteligência artificial aplicada para melhorar operações de diferentes setores.
            </p>
          </div>

          <figure className={styles.architecture}>
            <div className={styles.image}>
              <Image
                src="/images/editorial-v7/estrutura-norte-one.webp"
                alt=""
                fill
                preload
                sizes="(max-width: 799px) calc(100vw - 40px), (max-width: 1399px) 47vw, 650px"
              />
            </div>
            <figcaption>Imagem conceitual gerada · Não representa instalações da Norte One.</figcaption>
          </figure>
        </Container>
      </section>

      <section className={styles.origin} aria-labelledby="origem-heading" data-whatsapp-hide>
        <Container className={styles.pair}>
          <div>
            <p className={styles.kicker}>Visão empresarial</p>
            <h2 id="origem-heading">Empresas diferentes. A mesma pergunta antes de investir.</h2>
          </div>
          <div className={styles.text}>
            <p>
              O que precisa mudar para o negócio funcionar melhor? A resposta é diferente no comércio, nos serviços,
              na saúde, na logística, no campo ou na indústria. Nenhum setor é tratado como se tivesse a mesma operação.
            </p>
            <p>
              Avaliamos a situação, comparamos alternativas e executamos o que o projeto exige: automação de processos, integração entre sistemas ou desenvolvimento de uma solução própria.
            </p>
          </div>
        </Container>
      </section>

      <section className={styles.principles} aria-labelledby="visao-heading">
        <Container className={styles.principleGrid}>
          <div>
            <p className={styles.kicker}>Princípios de atuação</p>
            <h2 id="visao-heading">Discernimento na escolha. Precisão na execução.</h2>
          </div>
          <ol className={styles.principleList} role="list">
            {companyPrinciples.map((principle, index) => (
              <li key={principle.title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{principle.title}</h3><p>{principle.description}</p></div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className={styles.close} aria-labelledby="construcao-heading">
        <Container className={styles.pair}>
          <div>
            <p className={styles.kicker}>Presença no norte de Mato Grosso</p>
            <h2 id="construcao-heading">A Norte One é de Sinop.</h2>
          </div>
          <div className={styles.text}>
            <p>
              Nossa sede está em uma região onde comércio, serviços, agronegócio e logística convivem.
              Essa diversidade ajuda a entender operações diferentes, sem limitar nossa atuação.
            </p>
            <p><strong>Estratégia aplicada. Tecnologia com direção.</strong></p>
            <div className={styles.actions}>
              <Link href="/como-trabalhamos" className={styles.approach}>
                Conhecer a abordagem <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <Button href="/contato" size="lg" variant="accent" data-event="cta_about_click">
                Falar com a Norte One
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
