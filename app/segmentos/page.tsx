import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { socialImage, socialLocale } from "@/app/social-metadata";
import { ContextosCinematicHero } from "@/components/sections/ContextosCinematicHero";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";
import "./contextos.css";
import "./cinematic-contextos.css";

const pageTitle = "Contextos operacionais em que podemos ajudar";
const pageDescription =
  "Conheça situações em que a Norte One pode ajudar empresas: atendimento fragmentado, processos manuais, ferramentas desconectadas e operação dependente de pessoas.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/segmentos" },
  openGraph: {
    ...socialLocale,
    type: "website",
    url: "/segmentos",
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

const scenes = {
  gestao: {
    name: "Gestão",
    flow: "Solicitação → regra → decisão",
    title: "O que fica parado quando o dono não está?",
    detail: "Se compras, exceções e descontos exigem a mesma aprovação, a equipe espera até para decidir o que é rotina. Revise uma semana de aprovações e separe as decisões que podem ter regra clara das que precisam da direção.",
  },
  comercio: {
    name: "Comércio",
    flow: "Venda → reposição → compra",
    title: "O dinheiro está na prateleira certa?",
    detail: "Um item muito procurado falta enquanto outros ficam meses na prateleira. Compare giro, faltas e prazo de reposição de uma família de produtos antes de reforçar o estoque ou mudar a regra de compra.",
  },
  financeiro: {
    name: "Serviços",
    flow: "Serviço concluído → revisão → renovação",
    title: "A entrega terminou. O relacionamento não.",
    detail: "Uma empresa de manutenção pode concluir um serviço sem registrar quando o equipamento precisará de revisão. A ordem encerrada é um bom lugar para registrar a próxima ação e combinar o contato com o cliente, sem depender da memória de quem fez a visita.",
  },
  saude: {
    name: "Saúde",
    flow: "Orientação → acompanhamento → retorno",
    title: "O retorno orientado chegou à agenda?",
    detail: "A consulta termina, mas a orientação de retorno pode não chegar à recepção. Separe a decisão clínica do acompanhamento administrativo e defina quem acompanha os retornos pendentes, com acesso apenas às informações necessárias.",
  },
  logistica: {
    name: "Logística",
    flow: "Separação → consolidação → saída",
    title: "A rota fez duas viagens quando bastava uma.",
    detail: "Cargas incompletas podem multiplicar saídas e encarecer o frete, mas consolidar tudo também pode atrasar entregas. Compare ocupação, distância e prazo por rota para decidir quando agrupar e quando despachar.",
  },
  agro: {
    name: "Agronegócio",
    flow: "Aplicação → talhão → custo",
    title: "O custo por talhão some na média.",
    detail: "O total de insumos pode estar correto e ainda esconder onde o consumo destoou do plano. Registre a aplicação por talhão, com a unidade de medida e a data, para comparar áreas e investigar desvios antes da próxima compra.",
  },
  industria: {
    name: "Indústria",
    flow: "Insumo → lote → liberação",
    title: "Quanto tempo leva para rastrear um lote?",
    detail: "Quando um lote fica retido por uma divergência, buscar a origem em etiquetas e registros separados prolonga a parada. Meça o tempo de rastreio antes de rever como insumo, ordem e liberação são associados.",
  },
} as const;

type SceneKey = keyof typeof scenes;

function ContextFolio({ index }: { index: string }) {
  return <span className="ctx-folio" aria-hidden="true">{index}</span>;
}

function ContextText({ sector }: { sector: SceneKey }) {
  const scene = scenes[sector];
  return (
    <div className="ctx-subject">
      <p className="ctx-label">{scene.name}</p>
      <h3 id={`contexto-${sector}`}>{scene.title}</h3>
      <p className="ctx-flow">
        {scene.flow.split(" → ").map((step, index) => (
          <span key={step}>
            {index > 0 ? <><ArrowRight aria-hidden="true" className="ctx-arrow" size={13} /><span className="sr-only">, depois </span></> : null}
            {step}
          </span>
        ))}
      </p>
      <p className="ctx-body">{scene.detail}</p>
    </div>
  );
}

export default function SegmentosPage() {
  return (
    <div className="ctx-page">
      <BreadcrumbJsonLd
        items={[
          { name: "Início", url: siteConfig.url },
          {
            name: "Contextos operacionais",
            url: `${siteConfig.url}/segmentos`,
          },
        ]}
      />

      <ContextosCinematicHero />

      <section className="ctx-section ctx-paper" aria-labelledby="variacoes-heading" data-whatsapp-hide>
        <Container>
          <header className="ctx-intro">
            <div>
              <p className="ctx-label">Contexto, não categoria</p>
              <h2 id="variacoes-heading" tabIndex={-1} className="ctx-display">Da decisão ao atendimento.</h2>
            </div>
            <p className="ctx-lead">Os cenários e as imagens são ilustrativos. Use os exemplos para reconhecer situações semelhantes na sua empresa.</p>
          </header>

          <article className="ctx-management" aria-labelledby="contexto-gestao">
            <p className="ctx-folio" aria-hidden="true">01</p>
            <ContextText sector="gestao" />
          </article>

          <article className="ctx-market" aria-labelledby="contexto-comercio">
            <ContextFolio index="02" />
            <ContextText sector="comercio" />
          </article>

          <div className="ctx-duo ctx-relationships">
            <article aria-labelledby="contexto-financeiro">
              <ContextFolio index="03" />
              <ContextText sector="financeiro" />
            </article>
            <article aria-labelledby="contexto-saude">
              <ContextFolio index="04" />
              <ContextText sector="saude" />
            </article>
          </div>
        </Container>
      </section>

      <section className="ctx-section ctx-dark ctx-operations" aria-labelledby="operacoes-heading" data-whatsapp-hide>
        <Container>
          <header className="ctx-ops-heading">
            <p className="ctx-label">Fluxos operacionais</p>
            <h2 id="operacoes-heading" className="ctx-display">Da expedição ao campo e à linha de produção.</h2>
          </header>
          <article className="ctx-dispatch" aria-labelledby="contexto-logistica">
            <ContextFolio index="05" />
            <ContextText sector="logistica" />
          </article>
          <div className="ctx-duo ctx-production">
            <article aria-labelledby="contexto-agro">
              <ContextFolio index="06" />
              <ContextText sector="agro" />
            </article>
            <article aria-labelledby="contexto-industria">
              <ContextFolio index="07" />
              <ContextText sector="industria" />
            </article>
          </div>
        </Container>
      </section>

      <section className="ctx-section ctx-stone" aria-labelledby="contextos-heading">
        <Container className="ctx-diagnostic">
          <div>
            <p className="ctx-label">O que observar na sua operação</p>
            <h2 id="contextos-heading" className="ctx-display">Leve três pistas para o diagnóstico.</h2>
            <Link href="/como-trabalhamos" className="ctx-link">
              Conhecer o método <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
          <dl>
            <div>
              <dt>Um episódio recente</dt>
              <dd>Escolha uma ocorrência concreta. Onde começou e em que ponto o fluxo saiu do esperado?</dd>
            </div>
            <div>
              <dt>Um registro para conferir</dt>
              <dd>Separe o que mostra o problema: uma decisão aguardando aprovação, um registro de ruptura ou uma liberação pendente.</dd>
            </div>
            <div>
              <dt>Uma medida de impacto</dt>
              <dd>Estime a frequência e anote o que se perde na prática: horas, espaço, prazo ou capacidade de atendimento.</dd>
            </div>
          </dl>
        </Container>
      </section>

      <section className="ctx-section ctx-dark" aria-labelledby="segmentos-cta-heading">
        <Container className="ctx-closing">
          <div>
            <p className="ctx-label">Seu contexto</p>
            <h2 id="segmentos-cta-heading" className="ctx-display">Qual cenário mais se parece com o seu?</h2>
          </div>
          <div>
            <p className="ctx-lead">Conte qual situação se repete e o que ela custa à empresa. Basta descrever o processo que você quer entender melhor.</p>
            <Button
              href="/contato"
              size="lg"
              variant="accent"
              className="w-full min-[375px]:w-auto"
              data-event="cta_segments_click"
            >
              Falar sobre meu contexto
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
