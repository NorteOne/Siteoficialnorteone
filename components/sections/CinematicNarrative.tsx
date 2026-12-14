import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

const frictions = [
  { name: "Faturar mais não é ganhar mais", detail: "A venda cresce, mas a entrega passa a exigir horas extras e correções. Antes de aumentar o volume, vale localizar em qual etapa a margem diminui." },
  { name: "A demanda sobe. A entrega não.", detail: "A equipe está ocupada, mas as entregas se acumulam em uma etapa. Medir o tempo de espera ajuda a decidir entre ajustar a rotina e ampliar a estrutura." },
  { name: "Vender bem não garante caixa no dia certo.", detail: "O mês vende bem, mas recebimentos e despesas não chegam nas datas esperadas. Separar previsão de realização ajuda a planejar os próximos compromissos." },
];

const interventions = [
  { title: "Automação de processos", href: "/solucoes/automacao-de-processos", detail: "Automatizar tarefas previsíveis e usar IA para apoiar triagens, com pessoas decidindo as exceções." },
  { title: "Integração de sistemas", href: "/solucoes/integracoes", detail: "Conectar sistemas que já funcionam bem para que pedidos, cadastros e informações circulem sem redigitação." },
  { title: "Software sob medida", href: "/solucoes/solucoes-sob-medida", detail: "Projetar e desenvolver sistemas quando as ferramentas disponíveis não atendem uma necessidade central." },
];

const stages = [
  ["Investigar", "Acompanhar o trabalho onde a dificuldade aparece."],
  ["Projetar e executar", "Comparar alternativas e planejar o que integrar, automatizar ou desenvolver."],
  ["Verificar", "Observar se o resultado mudou na rotina."],
];

export function CinematicNarrative() {
  return (
    <div className="cine-narrative">
      <section id="como-pensamos" className="cine-scene cine-paper" aria-labelledby="gold-problem-heading">
        <Container className="cine-editorial-grid">
          <div>
            <p className="cine-caption">O custo de crescer sem ajustar</p>
            <h2 id="gold-problem-heading" className="cine-display">Seu faturamento cresceu. Seu lucro acompanhou?</h2>
            <p className="cine-lead">Mais vendas podem expor limites que a rotina escondia. Entender onde o esforço deixa de virar resultado vem antes de contratar mais gente ou comprar um sistema.</p>
          </div>
          <dl className="cine-frictions">
            {frictions.map(({ name, detail }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="cine-scene cine-deep cine-interventions" aria-labelledby="gold-decisions-heading">
        <Container className="cine-spread">
          <div className="cine-index-spread" aria-hidden="true">
            <span>01 / Antes de investir</span>
            <strong>Use melhor<br />o que já tem.</strong>
            <i />
          </div>
          <div>
            <h2 id="gold-decisions-heading" className="cine-display">Sua estrutura pode entregar mais.</h2>
            <p className="cine-lead">Às vezes, basta ajustar o processo ou configurar melhor o que já existe. Quando isso não resolve, integramos, automatizamos ou desenvolvemos o que falta.</p>
            <ul role="list" className="cine-solution-list">
              {interventions.map(({ title, href, detail }) => (
                <li key={href}>
                  <Link href={href} className="cine-solution-link">
                    <span>
                      <span className="cine-solution-title">{title}</span>
                      <span className="cine-solution-detail">{detail}</span>
                    </span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/solucoes" className="cine-link">Comparar caminhos <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </Container>
      </section>

      <section id="metodo" className="cine-scene cine-paper" aria-labelledby="metodo-home-heading">
        <Container>
          <div className="cine-editorial-grid cine-method">
            <div>
              <p className="cine-caption">Método</p>
              <h2 id="metodo-home-heading" className="cine-display">A recomendação é só o começo.</h2>
              <Link href="/como-trabalhamos#metodologia-heading" className="cine-link">
                Ver as entregas de cada etapa <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <ol role="list" className="cine-stages" aria-label="Fluxo do método">
              {stages.map(([title, detail], index) => (
                <li key={title}>
                  <span aria-hidden="true" className="cine-stage-index">0{index + 1}</span>
                  <div><h3>{title}</h3><p>{detail}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div id="na-pratica" className="cine-illustration" role="region" aria-labelledby="pratica-home-heading">
            <figure className="cine-measure">
              <figcaption className="cine-caption">Uma medida para começar</figcaption>
              <p className="sr-only">Tempo da tarefa multiplicado pela frequência mensal e pelo número de pessoas envolvidas dá a estimativa de horas por mês.</p>
              <div className="cine-equation" aria-hidden="true">
                <div className="cine-equation-factors">
                  <span>Tempo da tarefa</span><b>×</b><span>Frequência mensal</span><b>×</b><span>Pessoas envolvidas</span>
                </div>
                <p className="cine-measure-value">Horas<span> / mês</span></p>
              </div>
            </figure>
            <div className="cine-proof-copy">
              <h3 id="pratica-home-heading">O trabalho repetido tem um custo: meça antes de decidir.</h3>
              <p>A estimativa dá uma ordem de grandeza para comparar alternativas. Liberar horas não significa, por si só, reduzir despesas.</p>
              <Link href="/na-pratica" className="cine-link">
                Estimar com os dados da sua equipe <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="cine-scene cine-stone" aria-labelledby="gold-sobre-heading">
        <Container className="cine-founder">
          <div className="cine-place-mark" aria-hidden="true">
            <span>Norte de Mato Grosso</span>
            <strong>Sinop<span> / MT</span></strong>
          </div>
          <div>
            <p className="cine-caption">Norte One · Sinop, MT</p>
            <h2 id="gold-sobre-heading" className="cine-display">Negócio e tecnologia na mesma conversa.</h2>
            <p className="cine-lead">Em Sinop, a Norte One trabalha com empresários que precisam tomar uma decisão e colocá-la em prática, sem separar quem recomenda de quem executa.</p>
            <div className="cine-links">
              <Link href="/sobre" className="cine-link">Conhecer a Norte One <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link href="/segmentos" className="cine-link">Explorar contextos de negócio <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </Container>
      </section>

      <section id="cta-final" className="cine-scene cine-deep cine-closing" aria-labelledby="cta-final-heading" data-whatsapp-hide>
        <Container className="cine-editorial-grid">
          <h2 id="cta-final-heading" className="cine-display">Traga uma situação que está travando a operação.</h2>
          <div>
            <p className="cine-lead">Diga o que acontece, quando acontece e o que isso atrasa. Você não precisa chegar com uma solução pronta.</p>
            <Button href="/contato" size="lg" variant="accent" className="cine-contact" data-event="cta_final_click">
              {siteConfig.primaryCta}
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
