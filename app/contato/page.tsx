import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { ContactWhatsApp, ContactWhatsAppContext } from "./ContactWhatsApp";
import { contactChallenges, contactGeneralMessage } from "./contact-content";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site-config";
import styles from "./contato.module.css";

const pageTitle = "Converse sobre sua operação";
const pageDescription =
  "Converse com a Norte One sobre gargalos, trabalho manual e oportunidades de melhoria. Conte o cenário por formulário, WhatsApp ou e-mail corporativo.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/contato" },
  openGraph: {
    ...socialLocale,
    type: "website",
    url: "/contato",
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

const nextSteps = [
  { number: "01", title: "Entendemos sua realidade", description: "Conhecemos o contexto da empresa e o que motivou a conversa." },
  { number: "02", title: "Identificamos as necessidades iniciais", description: "Esclarecemos onde o problema acontece e o que precisa melhorar primeiro." },
  { number: "03", title: "Combinamos os próximos passos", description: "Se houver compatibilidade, conversamos sobre como seguir e o que precisa ser avaliado." },
];

export default function ContatoPage() {
  return (
    <ContactWhatsAppContext>
      <div className={styles.page}>
        <BreadcrumbJsonLd
          items={[
            { name: "Início", url: siteConfig.url },
            { name: "Contato", url: `${siteConfig.url}/contato` },
          ]}
        />

        <section className={styles.hero} aria-labelledby="contato-hero-heading">
          <Container className={styles.heroGrid}>
            <div>
              <p className={styles.kicker}>Contato · Norte One</p>
              <h1 id="contato-hero-heading">Sua empresa pode operar melhor. <span>Por onde começar?</span></h1>
              <p className={styles.heroLead}>
                Processos manuais, oportunidades perdidas ou decisões que só andam quando você está por perto.
                Conte o que está travando a operação. A Norte One ajuda a avaliar o que vale mudar primeiro.
              </p>
            </div>
            <div className={styles.actions}>
              <ContactWhatsApp message={contactGeneralMessage} placement="contact-hero" className={styles.whatsapp}>
                Conversar pelo WhatsApp <ArrowUpRight size={18} aria-hidden="true" />
              </ContactWhatsApp>
              <a className={styles.jump} href="#desafios-heading">
                Identificar meu desafio <ArrowDown size={16} aria-hidden="true" />
              </a>
              <a className={styles.subtle} href="#formulario-heading" data-measurement="contact-hero">
                Prefiro preencher o formulário
              </a>
            </div>
          </Container>
        </section>

        <section className={styles.challenges} aria-labelledby="desafios-heading">
          <Container className={styles.splitGrid}>
            <div>
              <p className={styles.kicker}>Escolha seu ponto de partida</p>
              <h2 id="desafios-heading" tabIndex={-1}>Qual destes desafios faz parte da sua realidade?</h2>
              <p className={styles.copy}>
                Escolha a situação que mais se parece com a rotina da sua empresa. O WhatsApp abre com uma mensagem
                que você pode revisar antes de enviar.
              </p>
            </div>
            <ol className={styles.challengeList} role="list">
              {contactChallenges.map((item, i) => (
                <li key={item.id}>
                  <ContactWhatsApp
                    message={item.message}
                    placement="contact-challenge"
                    challenge={item.id}
                    className={styles.challengeLink}
                  >
                    <span className={styles.index} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <span>{item.label}<span className="sr-only"> Abrir no WhatsApp</span></span>
                    <ArrowUpRight size={19} className={styles.challengeArrow} aria-hidden="true" />
                  </ContactWhatsApp>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className={styles.objections} aria-labelledby="antes-de-decidir">
          <Container className={styles.splitGrid}>
            <div>
              <p className={styles.kicker}>Antes de investir</p>
              <h2 id="antes-de-decidir">Você não precisa saber qual tecnologia contratar.</h2>
            </div>
            <div className={styles.objectionCopy}>
              <p>Mesmo que sua empresa seja pequena ou já tenha um sistema, podemos começar por uma dificuldade específica da rotina.</p>
              <p>Às vezes, ajustar um processo ou aproveitar melhor o que você já usa é suficiente. Só faz sentido falar em uma nova solução quando ela resolve um problema que vale o investimento.</p>
            </div>
          </Container>
        </section>

        <section className={styles.formSection} aria-labelledby="formulario-heading" data-whatsapp-hide>
          <Container className={styles.formGrid}>
            <div className={styles.formIntro}>
              <p className={styles.kicker}>Prefere escrever?</p>
              <h2 id="formulario-heading" tabIndex={-1}>Vamos entender sua realidade.</h2>
              <p className={styles.copy}>
                Conte onde o problema acontece e o que ele impede sua equipe de fazer. Não inclua dados de clientes
                nem envie documentos internos.
              </p>
              <div className={styles.mailChannel}>
                <p>Prefere escrever por e-mail?</p>
                <a href={`mailto:${siteConfig.contact.email}`} className={styles.mail}>
                  <Mail size={18} aria-hidden="true" />{siteConfig.contact.email}
                </a>
              </div>
            </div>
            <div className={styles.form}><ContactForm /></div>
          </Container>
        </section>

        <section className={styles.next} aria-labelledby="depois-do-envio-heading">
          <Container className={styles.splitGrid}>
            <div>
              <p className={styles.kicker}>Depois do contato</p>
              <h2 id="depois-do-envio-heading">Como funciona o primeiro contato?</h2>
            </div>
            <ol className={styles.steps} role="list">
              {nextSteps.map((step) => (
                <li key={step.number}>
                  <span aria-hidden="true">{step.number}</span>
                  <div><h3>{step.title}</h3><p>{step.description}</p></div>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className={styles.closing} aria-labelledby="operar-de-outro-jeito">
          <Container className={styles.heroGrid}>
            <div>
              <p className={styles.kicker}>O próximo passo</p>
              <h2 id="operar-de-outro-jeito">Quanto custa continuar operando da mesma maneira?</h2>
              <p className={styles.heroLead}>Uma conversa ajuda a identificar onde tempo, margem ou oportunidades estão se perdendo.</p>
            </div>
            <ContactWhatsApp message={contactGeneralMessage} placement="contact-closing" className={styles.whatsapp}>
              Conversar com a Norte One <span className="sr-only"> pelo WhatsApp</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </ContactWhatsApp>
          </Container>
        </section>
      </div>
    </ContactWhatsAppContext>
  );
}
