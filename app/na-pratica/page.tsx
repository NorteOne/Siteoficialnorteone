import Link from "next/link";
import { getImageProps } from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import { Container } from "@/components/ui/Container";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { ReworkCalculator } from "@/components/sections/ReworkCalculator";
import { siteConfig } from "@/lib/site-config";
import "./editorial.css";

const title = "Na prática: retrabalho em pedidos e orçamentos";
const description =
  "Estime o custo da redigitação de pedidos. Entenda quando ajustar processos, automatizar, integrar sistemas ou desenvolver software pode fazer sentido.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/na-pratica" },
  openGraph: {
    ...socialLocale,
    type: "website",
    url: "/na-pratica",
    title: `Norte One — ${title}`,
    description,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `Norte One — ${title}`,
    description,
    images: [{ url: socialImage.url, alt: socialImage.alt }],
  },
};

const flow = ["Comercial", "Estoque", "Financeiro", "Expedição"];

const diagnosis = [
  {
    step: "01",
    title: "Rastreie cinco pedidos",
    description: "Escolha cinco pedidos recentes e siga os dados do primeiro registro à expedição. Marque em quais passagens a equipe redigita informações.",
  },
  {
    step: "02",
    title: "Separe cópia de conferência",
    description: "Cronometre apenas a redigitação e correções evitáveis. Validar preço, estoque ou condição comercial pode ser necessário; não conte essas verificações como desperdício.",
  },
  {
    step: "03",
    title: "Compare dias comuns e de pico",
    description: "Meça minutos repetidos por pedido, divergências e tempo até a expedição. Compare os mesmos indicadores depois de testar uma mudança.",
  },
];

const decisions = [
  { when: "Dados se perdem na passagem", action: "Padronize o registro, os campos e a responsabilidade pela conferência." },
  { when: "A ferramenta atual já tem o recurso", action: "Configure uma importação, uma regra de validação ou um fluxo já disponível." },
  { when: "A cópia persiste entre sistemas ou etapas", action: "Compare o custo de integrar ou automatizar com o esforço medido. Se ainda faltar uma regra central, avalie software sob medida." },
];

const mobilePhotoSizes = "calc(100vw - 40px)";
const mobilePhoto = (format: "avif" | "webp") =>
  [400, 720, 900].map((width) => `/images/editorial-v5/pratica-${width}.${format} ${width}w`).join(", ");

const desktopPhoto = getImageProps({
  src: "/images/editorial-v5/pratica.webp",
  alt: "",
  width: 1120,
  height: 840,
  sizes: "(min-width: 1100px) 46vw, 48vw",
  loading: "eager",
  fetchPriority: "high",
}).props;

export default function NaPraticaPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Início", url: siteConfig.url },
        { name: "Na prática", url: `${siteConfig.url}/na-pratica` },
      ]} />

      <link rel="preload" as="image" type="image/avif" media="(max-width: 719px)"
        imageSrcSet={mobilePhoto("avif")} imageSizes={mobilePhotoSizes} fetchPriority="high" />
      <link rel="preload" as="image" media="(min-width: 720px)"
        imageSrcSet={desktopPhoto.srcSet} imageSizes={desktopPhoto.sizes} fetchPriority="high" />

      <div className="practice-editorial">
        <section aria-labelledby="na-pratica-titulo" className="practice-opening">
          <Container className="practice-opening-grid">
            <div>
              <p className="practice-kicker">Na prática / Pedidos e orçamentos</p>
              <h1 id="na-pratica-titulo" className="practice-title">
                O mesmo pedido. <em>Mais tempo a cada cópia.</em>
              </h1>
              <p className="practice-lead">
                Quando os dados de um pedido são digitados em várias áreas, o custo se acumula em minutos que raramente entram na conta. Estime quantas horas o processo ocupa, do comercial à expedição.
              </p>
              <a href="#calculadora-retrabalho" className="practice-jump">
                Calcular horas e custo <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
            <figure className="practice-photo">
              <div>
                <picture>
                  <source media="(max-width: 719px)" type="image/avif" srcSet={mobilePhoto("avif")} sizes={mobilePhotoSizes} />
                  <source media="(max-width: 719px)" type="image/webp" srcSet={mobilePhoto("webp")} sizes={mobilePhotoSizes} />
                  {/* getImageProps mantém a otimização Next no desktop; picture seleciona os derivados locais no celular. */}
                  <img {...desktopPhoto} alt="" />
                </picture>
              </div>
              <figcaption>Cena ilustrativa · Imagem gerada</figcaption>
            </figure>
          </Container>
        </section>

        <section className="practice-case" aria-labelledby="practice-case-title">
          <Container className="practice-case-grid">
            <div>
              <p className="practice-kicker">Cenário ilustrativo</p>
              <h2 id="practice-case-title" className="practice-display">O custo de repetir 15 minutos.</h2>
              <ol role="list" aria-label="Passagens do pedido no cenário ilustrativo" className="practice-flow">
                {flow.map((label, index) => (
                  <li key={label}>
                    <span aria-hidden="true">{`0${index + 1}`}</span>
                    {label}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <dl className="practice-case-numbers">
                <div><dt>Tempo por mês</dt><dd>22 h</dd></div>
                <div><dt>Custo estimado por mês</dt><dd>R$ 990</dd></div>
              </dl>
              <p className="practice-note">
                Quatro pessoas redigitam dados por 15 minutos por dia cada uma, a R$ 45 por hora, em um mês com 22 dias de trabalho. Se o ritmo se mantiver por 12 meses, são 264 horas e R$ 11.880 em custo de tempo. O cenário é ilustrativo.
              </p>
            </div>
          </Container>
        </section>

        <section id="calculadora-retrabalho" aria-labelledby="calculadora-titulo" className="practice-calculator">
          <Container>
            <div className="practice-section-intro">
              <div>
                <p className="practice-kicker">Calculadora de retrabalho</p>
                <h2 id="calculadora-titulo" className="practice-display">Quanto tempo entra na sua conta?</h2>
              </div>
              <p className="practice-note">Use uma média de minutos perdidos por pessoa, já somando toda a redigitação ao longo do dia. Não conte o mesmo tempo novamente em cada área.</p>
            </div>
            <ReworkCalculator />
            <div className="practice-formula">
              <h3>Como a conta funciona</h3>
              <div className="practice-note">
                <p><strong>Horas por mês</strong> = pessoas × minutos perdidos por dia × dias trabalhados ÷ 60.</p>
                <p><strong>Horas por ano</strong> = horas por mês × 12. O custo estimado de cada período é o total de horas × custo por hora.</p>
              </div>
            </div>
          </Container>
        </section>

        <section aria-labelledby="diagnostico-pedido-titulo" className="practice-diagnosis">
          <Container className="practice-diagnosis-grid">
            <div>
              <p className="practice-kicker">Diagnóstico antes da tecnologia</p>
              <h2 id="diagnostico-pedido-titulo" className="practice-display">A duplicação está no processo ou na ferramenta?</h2>
              <p className="practice-note">O valor estima o custo do tempo empregado. Se o trabalho for eliminado, a equipe pode ganhar capacidade sem que a folha diminua. Para decidir se vale intervir, veja onde as horas seriam mais bem usadas e quanto custa mudar o processo.</p>
            </div>
            <ol className="practice-track" role="list">
              {diagnosis.map(({ step, title, description }) => (
                <li key={step}>
                  <span aria-hidden="true">{step}</span>
                  <div><h3>{title}</h3><p className="practice-note">{description}</p></div>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section aria-labelledby="intervencao-pedido-titulo" className="practice-decision">
          <Container>
            <p className="practice-kicker">Alternativas</p>
            <h2 id="intervencao-pedido-titulo" className="practice-display">Transforme a estimativa em uma decisão de investimento.</h2>
            <dl>
              {decisions.map(({ when, action }) => (
                <div key={when}><dt>{when}</dt><dd className="practice-note">{action}</dd></div>
              ))}
            </dl>
            <div className="practice-decision-action">
              <Link
                href="/contato"
                data-measurement="calculator-contact"
                className="inline-flex min-h-11 items-center gap-3 rounded-[4px] border border-cobre bg-cobre px-5 py-2.5 text-sm font-semibold text-azul-noturno transition-colors hover:border-cobre-claro hover:bg-cobre-claro focus-visible:outline-cobre-claro"
              >
                Avaliar opções para a minha empresa <ArrowRight className="shrink-0" aria-hidden="true" size={16} />
              </Link>
              <p className="practice-note">Conte onde os dados são repetidos. Podemos avaliar uma integração, uma automação ou um sistema sob medida, sem tratar o custo estimado como economia garantida.</p>
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}
