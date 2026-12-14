import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { OperationalFigure } from "@/components/sections/OperationalFigure";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { methodology } from "@/content/methodology";
import style from "./method.module.css";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site-config";

const pageTitle = "Como trabalhamos: da decisão à entrega tecnológica";
const pageDescription =
  "Conheça o método da Norte One para avaliar viabilidade, definir escopo e executar automação, integrações ou desenvolvimento de software.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/como-trabalhamos" },
  openGraph: {
    ...socialLocale,
    type: "website",
    url: "/como-trabalhamos",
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

const phases = [
  { name: "Diagnosticar", summary: "Observamos a rotina com a equipe e registramos o que acontece antes, durante e depois do problema.", tone: style.paper },
  { name: "Decidir", summary: "Comparamos impacto, viabilidade técnica, custo e o que a equipe terá de manter depois.", tone: style.stone },
  { name: "Executar e verificar", summary: "Desenvolvemos e integramos conforme o escopo, validamos com quem usa e planejamos a passagem para a operação.", tone: style.navy },
];

const decisionCriteria = [
  {
    title: "A evidência vem primeiro",
    description: "Se uma entrega atrasa, registramos em que etapa ela para. Só então avaliamos se a causa é falta de insumo, uma aprovação pendente ou outra dependência.",
  },
  {
    title: "O escopo tem limite",
    description: "Separe o que muda agora do que fica para depois. Se duas opções funcionam, compare esforço de implantação, adoção e manutenção antes de escolher.",
  },
  {
    title: "O aceite é verificável",
    description: "Antes da implantação, alinhamos o que comprova a entrega e como a equipe deve lidar com as exceções previstas no escopo.",
  },
];

export default function ComoTrabalhamosPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Início", url: siteConfig.url },
        { name: "Como trabalhamos", url: `${siteConfig.url}/como-trabalhamos` },
      ]} />
      <section aria-labelledby="metodo-abertura" className={`${style.hero} ${style.navy}`}>
        <Container className={style.opener}>
          <div>
            <p className={style.eyebrow}>Método Norte One</p>
            <h1 id="metodo-abertura">Clareza para investir. Método para executar.</h1>
            <p className={style.intro}>Observamos a rotina e avaliamos o que vale investir. Se a decisão for desenvolver, integrar ou automatizar, definimos o escopo e os critérios de implantação antes de executar.</p>
            <Link href="#metodologia-heading" className={style.link}>Ver as seis etapas <ArrowDown size={16} aria-hidden="true" /></Link>
          </div>
          <figure className={style.heroPhoto}>
            <div><Image src="/images/editorial-v5/metodo.webp" alt="Mãos traçam o percurso de um processo em um mapa de trabalho." fill preload sizes="(min-width: 1400px) 790px, (min-width: 900px) 54vw, calc(100vw - 40px)" /></div>
            <figcaption>Cena ilustrativa · Imagem gerada</figcaption>
          </figure>
        </Container>
      </section>
      <section aria-labelledby="metodologia-heading" className={style.paper}>
        <Container className={style.journeyHeader}>
          <p className={style.eyebrow}>Em seis etapas</p>
          <div>
            <h2 id="metodologia-heading">O que cada etapa ajuda a decidir.</h2>
            <p className={style.intro}>As etapas orientam da análise à implantação. As entregas e o acompanhamento são definidos no escopo contratado.</p>
            <OperationalFigure kind="method" />
          </div>
        </Container>
        {phases.map(({name, summary, tone}, index) => (
          <section key={name} aria-labelledby={`fase-metodo-${index + 1}`} className={`${style.phase} ${tone}`}>
            <Container className={style.phaseGrid}>
              <div>
                <p className={style.eyebrow}>Fase {index + 1}</p>
                <h3 id={`fase-metodo-${index + 1}`}>{name}</h3>
                <p className={style.intro}>{summary}</p>
                {index === 1 ? (
                  <dl className={style.decisionTrace} aria-label="Critérios do método">
                    <div><dt>Comparar</dt><dd>Impacto, custo e viabilidade</dd></div>
                    <div><dt>Decidir</dt><dd>O que fazer, o que adiar e por quê</dd></div>
                  </dl>
                ) : null}
              </div>
              <ol role="list" className={style.steps} start={index * 2 + 1}>
                {methodology.slice(index * 2, index * 2 + 2).map((step) => (
                  <li key={step.step}>
                    <span className={style.number} aria-hidden="true">{step.step}</span>
                    <div>
                      <h4>{step.title}</h4>
                      <p className={style.stepDescription}>{step.description}</p>
                      <p className={style.deliverable}><strong>Entrega possível</strong>{step.deliverable}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Container>
          </section>
        ))}
      </section>
      <section id="criterios" aria-labelledby="criterios-heading" className={`${style.criteria} ${style.paper}`}>
        <Container>
          <p className={style.eyebrow}>Critérios de decisão</p>
          <h2 id="criterios-heading">O que precisa estar claro antes do investimento.</h2>
          <div className={style.criteriaGrid}>
            {decisionCriteria.map((criterion) => (
              <article key={criterion.title}>
                <h3>{criterion.title}</h3>
                <p>{criterion.description}</p>
              </article>
            ))}
          </div>
          <p className={style.statement}>A mudança só passa para a rotina quando a equipe sabe operá-la e como agir fora do padrão.</p>
        </Container>
      </section>
      <section aria-labelledby="metodo-contato" className={`${style.close} ${style.stone}`}>
        <Container>
          <p className={style.eyebrow}>Próximo passo</p>
          <h2 id="metodo-contato">Comece por uma decisão que você precisa tomar.</h2>
          <div className={style.actions}>
            <Button href="/contato" size="lg" variant="primary">Conversar sobre o que precisamos resolver</Button>
            <Link href="/na-pratica" className={style.link}>Estime o custo do retrabalho <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </Container>
      </section>
    </>
  );
}
