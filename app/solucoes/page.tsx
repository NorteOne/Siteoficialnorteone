import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, Plus } from "lucide-react";
import { socialImage, socialLocale } from "@/app/social-metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";
import { SolutionContact } from "./SolutionLink";
import { SolutionFragments } from "./SolutionFragments";
import { fronts, transformationScenarios } from "./solution-content";
import styles from "./solutions-gold.module.css";

const title = "Software sob medida, automação e integração de sistemas";
const description = "Conheça as soluções da Norte One em software sob medida, automação, integração de sistemas, inteligência artificial, CRM e dados. Estratégia e tecnologia empresarial em Sinop, MT.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/solucoes" },
  openGraph: { ...socialLocale, type: "website", url: "/solucoes", title: `Norte One — ${title}`, description, images: [socialImage] },
  twitter: { card: "summary_large_image", title: `Norte One — ${title}`, description, images: [{ url: socialImage.url, alt: socialImage.alt }] },
};

function HeroDiagram() {
  return <figure className={styles.heroFigure} aria-hidden="true">
    <svg viewBox="0 0 570 418" focusable="false">
      <defs>
        <linearGradient id="sol-plane" x1="0" y1="0" x2=".95" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#20394b" /><stop offset="1" stopColor="#102334" />
        </linearGradient>
      </defs>
      <path d="M56 273 255 380 517 238 317 132Z" fill="#0b1e2d" stroke="#627280" />
      <path d="M56 273v15l199 107 262-142v-15M255 380v15" fill="none" stroke="#627280" />
      <path d="M99 251 291 148m-140 132 192-103m-139 131 192-103m-139 131 192-103m-139 132 146-79M112 244l201 107m-144-136 200 106m-142-137 200 107m-142-137 200 106" stroke="#335063" fill="none" />
      <path d="M56 227 255 334 517 192 317 86Z" fill="#152b3b" fillOpacity=".79" stroke="#8299a8" />
      <path d="M56 227v10l199 107 262-142v-10M255 334v10" fill="none" stroke="#547082" />
      <path d="m119 217 91-48 52 28 51-27 62 33 61-33m-226-1v-30m103 31v-35m62 68v-32" fill="none" stroke="#d9a078" strokeWidth="1.7" />
      <path d="M56 179 255 286 517 144 317 38Z" fill="url(#sol-plane)" fillOpacity=".7" stroke="#9fb1be" />
      <path d="M56 179v11l199 107 262-142v-11M255 286v11" fill="none" stroke="#6b8597" />
      <path d="m128 172 49 27 130-70 86 46 58-31" fill="none" stroke="#f0b88c" strokeWidth="2.6" />
      <path d="m177 199 53 29 42-23" fill="none" stroke="#f0b88c" strokeWidth="2" strokeDasharray="4 5"/>
      <path d="m271 203 23 12 34-18-23-12zM275 128l33 18 33-18-33-18z" fill="#304b5e" stroke="#c7d7e0"/>
      <g fill="#ecc09c"><circle cx="128" cy="172" r="4"/><circle cx="177" cy="199" r="4"/><circle cx="393" cy="175" r="4"/><circle cx="451" cy="144" r="4"/></g>
      <path d="M58 106h72l62 35M470 291h58" fill="none" stroke="#b9a28e" strokeDasharray="2 6" />
    </svg>
    <figcaption><span>Estratégia</span><span>Engenharia</span><span>Operação</span></figcaption>
  </figure>;
}

export default function SolucoesPage() {
  return <div className={styles.page}>
    <BreadcrumbJsonLd items={[{name:"Início",url:siteConfig.url},{name:"Soluções",url:`${siteConfig.url}/solucoes`}]} />
    <SolutionFragments />

    <section className={styles.hero} aria-labelledby="solucoes-hero-heading">
      <Container className={styles.heroGrid}>
        <div className={styles.heroMain}>
          <p className={styles.kicker}>Soluções empresariais</p>
          <h1 id="solucoes-hero-heading">Mais capacidade para operar. <em>Novos caminhos para crescer.</em></h1>
          <p className={styles.lead}>Desenvolvemos software, conectamos sistemas e aplicamos automação, dados e inteligência artificial à estratégia da sua empresa.</p>
          <div className={styles.actions}>
            <SolutionContact className={styles.primary} placement="hero">Conversar pelo WhatsApp</SolutionContact>
            <a href="#respostas-heading" className={styles.lightLink}>Explorar soluções <ArrowDown size={16} aria-hidden="true"/></a>
          </div>
        </div>
        <HeroDiagram />
      </Container>
    </section>

    <section className={styles.recognize} aria-labelledby="areas-heading">
      <Container className={styles.recognizeGrid}>
        <div>
          <p className={styles.kicker}>O custo que passa despercebido</p>
          <h2 id="areas-heading">Quanto da operação para quando você não está?</h2>
        </div>
        <div>
          <p>Uma aprovação aguarda o dono. Uma proposta fica sem retorno. O mesmo pedido precisa ser digitado em dois sistemas. São perdas diferentes, mas todas ocupam tempo que a empresa poderia usar para atender, vender ou crescer.</p>
          <Link href="/na-pratica#calculadora-retrabalho" data-solutions-link="calculator" className={styles.darkLink}>Estimar o custo do retrabalho <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </Container>
    </section>

    <section className={styles.portfolio} aria-labelledby="respostas-heading">
      <Container>
        <p className={styles.kicker}>Sete frentes de atuação</p>
        <h2 id="respostas-heading">O que podemos construir com você.</h2>
        <div className={styles.fronts} data-solution-portfolio>
          {fronts.map((entry, index) => <details key={entry.id} name="solution-front" data-front={entry.id}
            id={entry.id === "commercial" ? "atendimento-inteligente" : entry.id} open={index === 0 ? true : undefined} className={styles.front}>
            <summary className={styles.indexRow}>
              <span className={styles.rowNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span>{entry.name}</span>
              <Plus className={styles.plus} size={18} aria-hidden="true"/>
            </summary>
            <div className={styles.frontContent}>
              <p className={styles.frontLabel}>{entry.label}</p>
              <h3>{entry.headline}</h3>
              <p>{entry.intro}</p>
              <figure className={styles.miniFlow}>
                <figcaption>Fluxo ilustrativo</figcaption>
                <ol>{entry.signature.map(step => <li key={step}>{step}</li>)}</ol>
              </figure>
              <dl className={styles.frontNotes}>
                <div><dt>Aplicações</dt><dd>{entry.applications}</dd></div>
                <div><dt>Na prática</dt><dd>{entry.example}</dd></div>
                <div><dt>Valor possível</dt><dd>{entry.value}</dd></div>
              </dl>
              <div className={styles.panelActions}>
                <SolutionContact front={entry.id} className={styles.darkLink}>{entry.cta}</SolutionContact>
                {entry.detail && <Link href={entry.detail} className={styles.detailLink} data-solutions-link={entry.id}>Ver solução em detalhe</Link>}
              </div>
            </div>
          </details>)}
          <p className={styles.panelIdle}>Escolha uma frente para explorar aplicações e ver um exemplo.</p>
        </div>
      </Container>
    </section>

    <section className={styles.transform} aria-labelledby="situacoes-heading">
      <Container>
        <div className={styles.sectionHead}>
          <div><p className={styles.kicker}>Da rotina de hoje à operação possível</p>
          <h2 id="situacoes-heading">Imagine sua empresa operando assim.</h2></div>
          <p>Cenários ilustrativos para explorar o que muda no trabalho e o que vale medir depois.</p>
        </div>
        <div className={styles.scenes}>
          {transformationScenarios.map((scene, i) => <details key={scene.id} data-scenario={scene.id}
            id={scene.id} name="solution-scenario" open={i === 0 ? true : undefined}>
            <summary className={styles.indexRow}><span className={styles.rowNumber} aria-hidden="true">0{i+1}</span>{scene.title}<Plus className={styles.plus} size={18} aria-hidden="true"/></summary>
            <div className={styles.beforeAfter}>
              <div><p className={styles.kicker}>Hoje</p><p>{scene.before}</p><p className={styles.effect}>{scene.impact}</p></div>
              <div><p className={styles.kicker}>Com a solução</p><p>{scene.after}</p><p className={styles.effect}>{scene.gain}</p></div>
            </div>
          </details>)}
        </div>
      </Container>
    </section>

    <section className={styles.closing} data-whatsapp-hide aria-labelledby="solucoes-cta-heading">
      <Container className={styles.recognizeGrid}>
        <div><p className={styles.kicker}>Seu próximo projeto</p>
          <h2 id="solucoes-cta-heading">O que merece mudar primeiro na sua empresa?</h2></div>
        <div><p>Traga um gargalo, uma meta de expansão ou uma ideia de produto. A primeira conversa serve para entender sua prioridade e combinar o próximo passo.</p>
        <div className={styles.actions}>
          <SolutionContact className={styles.primary}>Conversar com a Norte One</SolutionContact>
          <Link href="/contato#formulario-heading" className={styles.lightLink} data-solutions-link="form">Apresentar meu projeto <ArrowRight size={16} aria-hidden="true"/></Link>
        </div></div>
      </Container>
    </section>
  </div>;
}
