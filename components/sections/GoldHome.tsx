import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

const stages = [
  { name: "Entrada", detail: "Entender como a operação funciona." },
  { name: "Decisão", detail: "Priorizar pelo impacto no negócio." },
  { name: "Execução", detail: "Implementar, medir e ajustar." },
];
const frictions = [
  ["Tempo", "O mesmo trabalho volta à fila.", "Uma informação passa por planilha, conversa e sistema. Alguém redigita; outra pessoa precisa conferir."],
  ["Margem", "O custo existe, mas aparece tarde.", "Correções, espera e retrabalho entram na rotina sem que a empresa enxergue seu peso no resultado."],
  ["Controle", "A operação depende de quem sabe.", "Quando a informação está espalhada, decidir, orientar a equipe e acompanhar o fluxo fica mais difícil."],
];
const interventions = [
  { title: "Automação de processos", cue: "Tarefas repetidas", href: "/solucoes/automacao-de-processos", text: "Simplificar a rotina e automatizar os passos que já têm regras claras." },
  { title: "Integração de sistemas", cue: "Ferramentas desconectadas", href: "/solucoes/integracoes", text: "Fazer o dado circular sem redigitação, com uma fonte confiável." },
  { title: "Software sob medida", cue: "Necessidade específica", href: "/solucoes/solucoes-sob-medida", text: "Desenvolver quando as soluções existentes não atendem a operação." },
];

function Marker({ children }: { children: React.ReactNode }) {
  return <p className="gold-kicker">{children}</p>;
}

export function GoldHero() {
  return (
    <section className="gold-page gold-hero" aria-labelledby="gold-home-heading">
      <Container>
        <div className="gold-hero-grid">
          <div className="gold-hero-copy">
            <Marker>Estratégia &amp; tecnologia · Sinop, MT</Marker>
            <h1 id="gold-home-heading" className="gold-hero-title">
              <span>Decisões mais inteligentes.</span>{" "}
              <span>Operações mais fortes.</span>
            </h1>
            <p className="gold-hero-lead">
              Identificamos onde sua empresa perde tempo, margem e controle.
              Do diagnóstico à execução, melhoramos processos, integramos
              sistemas e desenvolvemos quando faz sentido.
            </p>
            <div className="gold-actions">
              <Button href="/contato" size="lg" variant="accent" className="w-full min-[460px]:w-auto" data-event="cta_hero_click">
                {siteConfig.primaryCta}
              </Button>
              <Link href="/como-trabalhamos" className="gold-link">
                Conhecer o método <ArrowDownRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
          <figure className="gold-hero-figure">
            <div className="gold-hero-image">
              <Image
                src="/images/gold/gestao.webp"
                alt="Duas pessoas conferem uma ficha de operação em um comércio. Cena ilustrativa."
                fill preload quality={75}
                sizes="(min-width: 1440px) 600px, (min-width: 1024px) 46vw, calc(100vw - 40px)"
                className="object-cover object-[56%_51%]"
              />
            </div>
            <figcaption>
              <span>Visão de operação <span aria-hidden="true">/ 01</span></span>
              <span>Cena ilustrativa · imagem gerada</span>
            </figcaption>
          </figure>
        </div>
        <ol className="gold-stage-rail" aria-label="Como a Norte One atua">
          {stages.map((stage, index) => (
            <li key={stage.name}>
              <span className="gold-index" aria-hidden="true">0{index + 1}</span>
              <div><strong>{stage.name}</strong><p>{stage.detail}</p></div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function GoldHomeBody() {
  return (
    <>
      <section id="como-pensamos" className="gold-section bg-off-white" aria-labelledby="gold-problem-heading">
        <Container>
          <div className="gold-section-head">
            <div>
              <Marker>01 / Leitura do negócio</Marker>
              <h2 id="gold-problem-heading" className="gold-display">Onde a operação perde força.</h2>
            </div>
            <p>Antes de escolher uma ferramenta, é preciso entender o que já custa tempo, margem ou controle.</p>
          </div>
          <div className="gold-frictions">
            {frictions.map(([tag, heading, detail], i) => (
              <article key={tag}>
                <p className="gold-light-tag"><span aria-hidden="true">0{i + 1} / </span>{tag}</p>
                <h3>{heading}</h3><p>{detail}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="gold-section gold-page" aria-labelledby="gold-decisions-heading">
        <Container>
          <div className="gold-decision-grid">
            <div>
              <Marker>02 / Soluções</Marker>
              <h2 id="gold-decisions-heading" className="gold-display">A solução depende do que o diagnóstico mostra.</h2>
              <p className="gold-body-copy">Nem toda melhoria começa com um sistema novo. Primeiro, organizamos o que já existe. Depois, decidimos o que automatizar, integrar ou criar.</p>
              <Link href="/solucoes" className="gold-link">Ver soluções <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <ul className="gold-decision-list">
              {interventions.map((item, index) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <span className="gold-index" aria-hidden="true">0{index + 1}</span>
                    <div><p>{item.cue}</p><h3>{item.title}</h3><p>{item.text}</p></div>
                    <ArrowRight size={19} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section id="metodo" className="gold-section bg-off-white" aria-labelledby="metodo-home-heading">
        <Container>
          <div className="gold-section-head">
            <div>
              <Marker>03 / Método</Marker>
              <h2 id="metodo-home-heading" className="gold-display">Da primeira pergunta à rotina da equipe.</h2>
            </div>
            <Link href="/como-trabalhamos#metodologia-heading" className="gold-link gold-link-light">
              Ver as entregas de cada etapa <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <ol className="gold-process" aria-label="Fluxo do método">
            {[["Diagnosticar","Mapa da rotina e evidência do problema."],["Executar","Alternativa implantada e validada com a equipe."],["Verificar","Indicador inicial, efeito observado e ajustes."]].map(([title,detail],i)=>(
              <li key={title}><span className="gold-light-tag">Etapa 0{i+1}</span><h3>{title}</h3><p>{detail}</p></li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="na-pratica" className="gold-section bg-paper-deep" aria-labelledby="pratica-home-heading">
        <Container>
          <div className="gold-practice-grid">
            <div>
              <Marker>04 / Na prática</Marker>
              <h2 id="pratica-home-heading" className="gold-display">Quanto custa digitar o mesmo pedido de novo?</h2>
              <p className="gold-body-copy">Separe a redigitação da conferência necessária e estime o tempo antes de tomar qualquer decisão de investimento.</p>
              <Button href="/na-pratica" variant="primary" size="lg" className="mt-6 w-full sm:w-auto">Explorar o cenário e calcular</Button>
            </div>
            <aside className="gold-page gold-proof" aria-label="Exemplo ilustrativo de retrabalho">
              <Marker>Cenário ilustrativo</Marker>
              <p className="gold-time">22 h <span>/ mês</span></p>
              <p>4 pessoas × 15 minutos por dia × 22 dias ÷ 60.</p>
              <p className="gold-proof-note">Estimativa de trabalho. Não é caso de cliente nem economia garantida.</p>
            </aside>
          </div>
        </Container>
      </section>

      <section className="gold-section bg-off-white" aria-labelledby="gold-sobre-heading">
        <Container>
          <div>
              <Marker>05 / Norte One</Marker>
              <h2 id="gold-sobre-heading" className="gold-display">Direção próxima de quem executa.</h2>
              <p className="gold-body-copy">A Norte One une leitura de negócio e execução técnica. A direção acompanha o diagnóstico e as decisões que definem o trabalho.</p>
              <Link href="/sobre" className="gold-link gold-link-light">Conhecer a Norte One <ArrowRight aria-hidden="true" size={16} /></Link>
              <Link href="/segmentos" className="gold-link gold-link-light gold-context-link">Explorar contextos de negócio <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        </Container>
      </section>

      <section id="cta-final" className="gold-section gold-page" aria-labelledby="cta-final-heading" data-whatsapp-hide>
        <Container>
          <div className="gold-section-head gold-closing">
            <div>
              <Marker>06 / Próximo passo</Marker>
              <h2 id="cta-final-heading" className="gold-display">Qual gargalo merece atenção primeiro?</h2>
              <p className="gold-body-copy">Conte o que se repete, atrasa ou sai do controle. Começamos pelo problema, sem exigir uma solução pronta.</p>
            </div>
            <Button href="/contato" size="lg" variant="accent" className="w-full sm:w-auto" data-event="cta_final_click">{siteConfig.primaryCta}</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
