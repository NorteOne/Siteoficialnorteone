import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OperationalFigure } from "@/components/sections/OperationalFigure";
import styles from "./interventions.module.css";

const diagrams = {
  portfolio: { label: "Escala de intervenção", nodes: ["Aproveitar", "Conectar", "Construir"] },
  connection: { label: "Um registro atravessa o fluxo", nodes: ["Origem", "Validação", "Destino"] },
  software: { label: "O que sustenta o investimento", nodes: ["Regra própria", "Volume", "Manutenção"] },
  mapping: { label: "Integração", nodes: ["Campo de origem", "Regra de validação", "Registro de destino"] },
  routine: { label: "Automação", nodes: ["Ocorrência", "Regra", "Ação"] },
  ownership: { label: "Software próprio", nodes: ["Escopo", "Aceite", "Evolução"] },
  cases: { label: "Ponto de partida", nodes: ["Observar", "Priorizar", "Intervir"] },
  exception: { label: "Controle das exceções", nodes: ["Identificar", "Encaminhar", "Confirmar"] },
  reconcile: { label: "Conciliação", nodes: ["Comparar", "Sinalizar", "Corrigir"] },
  criteria: { label: "Escolha de arquitetura", nodes: ["Alternativas", "Custo total", "Responsáveis"] },
} as const;

export type EditorialDiagram = keyof typeof diagrams;

export function InterventionDiagram({ tone, compact = false }: { tone: EditorialDiagram; compact?: boolean }) {
  const { label, nodes } = diagrams[tone];
  return (
    <figure className={`${styles.diagram} ${styles[tone]} ${compact ? styles.compact : ""}`}>
      <figcaption>{label}</figcaption>
      <ol role="list">
        {nodes.map((label, index) => (
          <li key={label}><span aria-hidden="true">0{index + 1}</span>{label}</li>
        ))}
      </ol>
    </figure>
  );
}

function AutomationPhoto() {
  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>
        <Image src="/images/editorial-v5/automacao.webp" alt="Profissional usa um leitor portátil para confirmar uma etapa da operação." fill
          sizes="(min-width: 1400px) 590px, (min-width: 900px) 40vw, calc(100vw - 40px)"
          preload style={{ objectPosition: "53% 52%" }} />
      </div>
      <figcaption>Cena ilustrativa · Imagem gerada</figcaption>
    </figure>
  );
}

type InterventionHeroProps = {
  id: string; eyebrow: string; title: string; description: string; decisionTitle: string;
  decisions: readonly (readonly [string, string])[]; breadcrumb?: string;
  edition: "portfolio" | "automation" | "connection" | "software";
  children?: ReactNode;
};

export function InterventionHero({
  id, eyebrow, title, description, decisionTitle, decisions, breadcrumb, edition, children,
}: InterventionHeroProps) {
  return (
    <>
      <section aria-labelledby={id} className={`${styles.hero} ${styles[edition]}`}>
        <Container>
          {breadcrumb ? (
            <nav className={styles.breadcrumb} aria-label="Navegação estrutural">
              <ol role="list">
                <li><Link href="/">Início</Link></li>
                <li><Link href="/solucoes">Soluções</Link></li>
                <li aria-current="page">{breadcrumb}</li>
              </ol>
            </nav>
          ) : null}
          <div className={styles.spread}>
            <div className={styles.copy}>
              <p className={styles.label}>{eyebrow}</p>
              <h1 id={id}>{title}</h1>
              <p className={styles.lead}>{description}</p>
              <div className={styles.actions}>
                {children ?? <Button href="/contato" size="lg" variant="accent">Conversar sobre a operação</Button>}
              </div>
            </div>
            {edition === "automation" ? <AutomationPhoto /> : <OperationalFigure kind={edition} tone="night" />}
          </div>
        </Container>
      </section>
      <section aria-label={decisionTitle} className={`${styles.readout} ${styles[edition]}`}>
        <Container className={styles.readoutInner}>
          <h2 className={styles.label}>{decisionTitle}</h2>
          <dl>
            {decisions.map(([label, detail], index) => (
              <div key={label}>
                <dt><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{label}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  );
}

export function PathLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className={styles.pathLink}>{children}<ArrowUpRight size={16} aria-hidden="true" /></Link>;
}
