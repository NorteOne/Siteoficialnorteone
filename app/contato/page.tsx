import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import { ArrowDown, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getWhatsAppLink, siteConfig } from "@/lib/site-config";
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
  {
    number: "01",
    title: "Entendemos a situação",
    description:
      "O relato mostra em que parte da empresa o trabalho perde ritmo e quem é afetado.",
  },
  {
    number: "02",
    title: "Esclarecemos o necessário",
    description:
      "Se faltar contexto, usamos o canal informado para entender melhor a situação.",
  },
  {
    number: "03",
    title: "Combinamos como seguir",
    description:
      "Se pudermos ajudar, conversamos sobre o próximo passo e o que seria necessário para definir um escopo.",
  },
];

export default function ContatoPage() {
  return (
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
            <p className={styles.kicker}>Primeira conversa</p>
            <h1 id="contato-hero-heading">Conte o que <span>precisa mudar.</span></h1>
            <p className={styles.heroLead}>
              Você pode começar com um exemplo da rotina. Use o WhatsApp para abrir a conversa
              ou o formulário se preferir deixar o contexto por escrito.
            </p>
          </div>

          <div className={styles.actions}>
            <Button
              href={getWhatsAppLink()}
              variant="accent"
              size="lg"
              data-measurement="contact-hero"
              className={styles.whatsapp}
            >
              Conversar no WhatsApp
            </Button>
            <a href="#formulario-heading" data-measurement="contact-hero" className={styles.jump}>
              Escrever pelo formulário <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </Container>
      </section>

      <section className={styles.formSection} aria-labelledby="formulario-heading" data-whatsapp-hide>
        <Container className={styles.formGrid}>
          <div className={styles.formIntro}>
            <p className={styles.kicker}>Seu contexto</p>
            <h2 id="formulario-heading" tabIndex={-1}>Um exemplo já ajuda.</h2>
            <p className={styles.copy}>
              Diga onde o problema acontece, com que frequência e o que ele impede a equipe de fazer.
              Para este primeiro contato, dispense dados de clientes ou documentos internos.
            </p>
            <div className={styles.mailChannel}>
              <p>Prefere escrever por e-mail?</p>
              <a href={`mailto:${siteConfig.contact.email}`} className={styles.mail}>
                <Mail size={18} aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
            </div>
          </div>

          <div className={styles.form}>
            <ContactForm />
          </div>
        </Container>
      </section>

      <section className={styles.after} aria-labelledby="depois-do-envio-heading">
        <Container className={styles.afterGrid}>
          <div>
            <p className={styles.kicker}>Depois do envio</p>
            <h2 id="depois-do-envio-heading">O que acontece depois do contato?</h2>
          </div>
          <ol className={styles.steps} role="list">
            {nextSteps.map((step) => (
              <li key={step.number}>
                <span aria-hidden="true">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </div>
  );
}
