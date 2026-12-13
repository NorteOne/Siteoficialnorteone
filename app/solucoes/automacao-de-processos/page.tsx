import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { InterventionHero } from "../CinematicIntervention";
import { OperationalFigure } from "@/components/sections/OperationalFigure";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

const pageTitle = "Automação de processos para reduzir trabalho manual";
const pageDescription =
  "Libere capacidade da equipe com automação de processos. A Norte One mapeia tarefas repetitivas e implementa fluxos com regras, alertas e controle de exceções.";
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

const signals = [
  {
    title: "O próximo passo é sempre o mesmo.",
    description:
      "A regra de encaminhamento é conhecida, mas cada solicitação ainda depende de alguém abrir e mover o registro.",
  },
  {
    title: "Os picos congestionam o atendimento.",
    description:
      "Nos períodos de maior demanda, a equipe cuida das confirmações e deixa menos tempo para resolver dúvidas e exceções.",
  },
  {
    title: "O retorno depende da memória.",
    description:
      "O retorno combinado no pós-venda fica na conversa de quem atendeu, sem data ou responsável visível para a equipe.",
  },
  {
    title: "A fila não tem aviso de atraso.",
    description:
      "Uma tarefa pode ficar parada até alguém conferir a fila. Um alerta por prazo pode resolver melhor do que automatizar toda a tarefa.",
  },
];

const prerequisites = [
  {
    number: "01",
    title: "Entender a finalidade",
    description:
      "Saber qual resultado a rotina precisa produzir e para quem ele importa.",
  },
  {
    number: "02",
    title: "Reduzir etapas desnecessárias",
    description:
      "Retire uma aprovação ou conferência somente se ela não cumprir uma função de controle.",
  },
  {
    number: "03",
    title: "Definir regras e exceções",
    description:
      "Defina os casos que seguem sozinhos e aqueles que exigem confirmação de uma pessoa.",
  },
  {
    number: "04",
    title: "Atribuir responsabilidade",
    description:
      "Toda automação precisa de alguém capaz de acompanhar, corrigir e interromper o fluxo.",
  },
];

const risks = [
  {
    title: "Escalar o erro",
    description:
      "Uma regra mal definida pode repetir a mesma falha em muito mais registros.",
  },
  {
    title: "Esconder exceções",
    description:
      "Casos fora do padrão podem desaparecer se não houver fila, alerta ou revisão humana.",
  },
  {
    title: "Criar uma dependência sem dono",
    description:
      "Quando ninguém acompanha mudanças no processo, a automação fica correta apenas no dia em que foi criada.",
  },
];

export default function AutomacaoDeProcessosPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Início", url: siteConfig.url },
          { name: "Soluções", url: `${siteConfig.url}/solucoes` },
          { name: "Automação de processos", url: `${siteConfig.url}${pagePath}` },
        ]}
      />

      <InterventionHero
        edition="automation"
        id="automacao-heading"
        eyebrow="Automação de processos"
        breadcrumb="Automação"
        title="Automatize o que se repete. Preserve o julgamento."
        description="Confirmações, encaminhamentos e retornos tiram tempo de quem deveria atender. Medimos frequência, duração e exceções para decidir o que pode avançar sem intervenção humana."
        decisionTitle="Onde a rotina muda"
        decisions={[
          ["Entrada", "Receber a solicitação uma vez, com dados suficientes para encaminhar."],
          ["Regra", "Direcionar a tarefa de acordo com critérios claros e responsáveis definidos."],
          ["Exceção", "Alertar a pessoa certa se uma situação pedir análise humana."],
        ]}
      />

      <section
        className="section-space-generous bg-[var(--color-paper)]"
        aria-labelledby="sinais-heading"
        data-whatsapp-hide
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase text-cobre-ink sm:text-sm">Sinais</p>
              <h2 id="sinais-heading" className="type-section-title mt-5 max-w-[49rem] text-balance text-grafite">
                Onde o tempo da equipe se perde.
              </h2>
            </div>
            <p className="type-lead max-w-[31rem] self-end text-grafite/70 lg:col-span-4 lg:col-start-9">
              Some o tempo das repetições e separe as exceções. A conta ajuda a comparar o custo do esforço manual com o de implantar e manter a automação.
            </p>
          </div>

          <ol className="mt-10 grid bg-azul-profundo/20 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 gap-y-5 gap-x-8">
            {signals.map((signal, index) => (
              <li key={signal.title} className="min-w-0">
                <span aria-hidden="true" className="text-2xl font-semibold tabular-nums text-cobre-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="type-item-title mt-3 text-grafite">
                  {signal.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-grafite/80 sm:text-base sm:leading-7">
                  {signal.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section-space bg-azul-profundo text-off-white" aria-labelledby="antes-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase text-cobre-claro sm:text-sm">Antes de automatizar</p>
              <h2 id="antes-heading" className="type-section-title mt-5 max-w-[52rem] text-balance">
                Desenhe a rotina antes de automatizá-la.
              </h2>
            </div>
            <p className="type-lead max-w-[31rem] self-end text-azul-nevoa/80 lg:col-span-4 lg:col-start-9">
              Comece com um fluxo pequeno. Registre o que deve acontecer, quando interromper e quem assume os casos fora do padrão.
            </p>
          </div>

          <ol className="mt-10 grid bg-azul-nevoa/20 sm:grid-cols-2 lg:mt-14 gap-y-5 gap-x-8">
            {prerequisites.map((item) => (
              <li key={item.number} className="min-w-0">
                <span aria-hidden="true" className="text-xl font-bold tabular-nums text-cobre-claro">{item.number}</span>
                <h3 className="type-item-title mt-4">{item.title}</h3>
                <p className="mt-4 max-w-[29rem] text-sm leading-6 text-azul-nevoa/80 sm:text-base sm:leading-7">{item.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section-space bg-[var(--color-paper)]" aria-labelledby="criterios-heading">
        <Container>
          <p className="text-xs font-semibold uppercase text-cobre-ink sm:text-sm">Critérios de decisão</p>
          <h2 id="criterios-heading" className="type-section-title mt-5 max-w-[54rem] text-balance text-grafite">
            Compare frequência, exceções e custo de manter.
          </h2>

          <div className="mt-14 grid sm:mt-16 lg:grid-cols-2">
            <div className="py-9 lg:pr-12 lg:py-12">
              <p className="text-xs font-semibold uppercase text-azul-profundo/75">Faz sentido quando</p>
              <ul className="mt-7 space-y-5 text-base leading-7 text-grafite">
                <li>o fluxo é estável, previsível e ocorre com frequência;</li>
                <li>as regras e as exceções podem ser identificadas;</li>
                <li>o volume ou o risco de erro justifica o custo da automação.</li>
              </ul>
            </div>
            <div className="py-9 lg:pl-12 lg:py-12">
              <p className="text-xs font-semibold uppercase text-azul-profundo/75">Não faz sentido quando</p>
              <ul className="mt-7 space-y-5 text-base leading-7 text-grafite">
                <li>o processo ainda muda com frequência ou não tem finalidade clara;</li>
                <li>a tarefa é rara e mais simples de executar manualmente;</li>
                <li>cada caso exige julgamento ou falta uma decisão, responsabilidade ou informação.</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-space-generous bg-[var(--color-paper-deep)]" aria-labelledby="riscos-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase text-cobre-ink sm:text-sm">Riscos</p>
              <h2 id="riscos-heading" className="type-section-title mt-5 text-balance text-grafite">
                Exceções precisam continuar visíveis.
              </h2>
            </div>
            <dl className="lg:col-span-7 lg:col-start-6">
              {risks.map((risk) => (
                <div key={risk.title} className="grid gap-3 py-7 sm:grid-cols-5 sm:gap-x-8">
                  <dt className="type-item-title text-grafite sm:col-span-2">{risk.title}</dt>
                  <dd className="text-sm leading-6 text-grafite/70 sm:col-span-3 sm:text-base sm:leading-7">{risk.description}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-16 grid pt-10 lg:grid-cols-12 lg:gap-x-8">
            <h2 className="type-item-title text-grafite lg:col-span-4">Automação não é sinônimo de IA.</h2>
            <div className="mt-5 max-w-[44rem] text-base leading-7 text-grafite/70 lg:col-span-7 lg:col-start-6 lg:mt-0">
              <p>Automação executa um fluxo definido. IA pode apoiar tarefas como classificar ou resumir informações, desde que existam limites, dados confiáveis, tolerância ao erro e revisão humana.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-space bg-[var(--color-paper)]" aria-labelledby="exemplo-heading">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-x-10">
            <div className="min-w-0 lg:col-span-6">
              <p className="text-xs font-semibold uppercase text-cobre-ink sm:text-sm">Situação hipotética</p>
              <h2 id="exemplo-heading" className="type-section-title mt-5 text-grafite">Um cancelamento pode virar um horário ocioso.</h2>
              <div className="mt-5 text-base leading-7 text-grafite/80">
              <p>Uma empresa de serviços tem horários marcados via WhatsApp. Quando alguém cancela, a equipe precisa encontrar a primeira pessoa da lista de espera e confirmar se ainda pode comparecer.</p>
              <p className="mt-5">A equipe pode testar lembretes de confirmação e avisos à lista de espera, mantendo o encaixe sob controle humano. Para avaliar, compare cancelamentos sem reposição e tempo de atendimento antes e depois. Se a dificuldade for conciliar os registros, veja <Link href="/solucoes/integracoes" className="font-semibold text-azul-profundo underline decoration-cobre/50 underline-offset-4 hover:decoration-cobre">quando integrar sistemas faz sentido</Link>.</p>
              </div>
            </div>
            <div className="min-w-0 lg:col-span-6"><OperationalFigure kind="automation" /></div>
          </div>
        </Container>
      </section>

      <section className="section-space bg-[var(--color-paper-deep)]" aria-labelledby="automacao-cta-heading">
        <Container>
          <p className="text-xs font-semibold uppercase text-cobre-ink sm:text-sm">Conversa</p>
          <h2 id="automacao-cta-heading" className="type-section-title mt-6 max-w-[67rem] text-balance text-grafite">
            Qual tarefa repetida vale medir primeiro?
          </h2>
          <div className="mt-8 grid sm:mt-12 lg:grid-cols-12 lg:gap-x-8">
            <p className="type-lead max-w-[40rem] text-grafite/70 lg:col-span-6">Traga uma tarefa, a frequência e uma exceção comum. Assim, dá para avaliar o que vale automatizar e o que precisa ficar com a equipe.</p>
            <div className="mt-8 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:flex lg:justify-end">
              <Button href="/contato" size="lg" variant="primary" className="w-full min-[375px]:w-auto" data-event="cta_automation_click">Avaliar uma rotina repetitiva</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
