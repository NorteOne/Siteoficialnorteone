import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site-config";
import { ContactEngagement } from "./ContactEngagement";
import { ContactWhatsApp, ContactWhatsAppContext } from "./ContactWhatsApp";
import { contactGeneralMessage } from "./contact-content";
import styles from "./contato.module.css";

const pageTitle = "Apresente seu projeto de tecnologia empresarial";
const pageDescription = "Converse com a Norte One, em Sinop, sobre software sob medida, automação, integrações ou inteligência artificial aplicada à sua empresa.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/contato" },
  openGraph: {
    ...socialLocale, type: "website", url: "/contato",
    title: `Norte One — ${pageTitle}`, description: pageDescription, images: [socialImage],
  },
  twitter: {
    card: "summary_large_image", title: `Norte One — ${pageTitle}`,
    description: pageDescription, images: [{ url: socialImage.url, alt: socialImage.alt }],
  },
};

export default function ContatoPage() {
  return (
    <ContactWhatsAppContext>
      <div className={styles.page}>
        <BreadcrumbJsonLd items={[
          { name: "Início", url: siteConfig.url },
          { name: "Contato", url: `${siteConfig.url}/contato` },
        ]} />

        <section className={styles.hero} aria-labelledby="contato-hero-heading">
          <Container className={styles.heroGrid}>
            <div>
              <p className={styles.kicker}>Contato · Norte One</p>
              <h1 id="contato-hero-heading">Onde sua empresa pode chegar com a <span>tecnologia certa?</span></h1>
              <p className={styles.heroLead}>Conectamos estratégia empresarial, engenharia de software e inteligência artificial para desenvolver soluções alinhadas ao seu negócio.</p>
            </div>
            <div className={styles.actions}>
              <ContactWhatsApp message={contactGeneralMessage} placement="contact-hero" className={styles.whatsapp}>
                Conversar sobre minha empresa <span className="sr-only"> pelo WhatsApp</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </ContactWhatsApp>
              <a className={styles.jump} href="#formulario-heading" data-measurement="contact-hero">
                Apresentar meu projeto <ArrowDown size={16} aria-hidden="true" />
              </a>
              <p className={styles.actionNote}>Comece com uma necessidade, uma ideia ou um problema que você ainda não sabe como resolver.</p>
            </div>
          </Container>
        </section>

        <ContactEngagement />

        <section className={styles.closing} aria-labelledby="sem-solucao-definida">
          <Container className={styles.split}>
            <div>
              <p className={styles.kicker}>Antes de decidir</p>
              <h2 id="sem-solucao-definida">Você não precisa chegar com a solução definida.</h2>
            </div>
            <div>
              <p className={styles.copy}>Mesmo com uma ideia inicial, uma equipe pequena ou um sistema em uso, podemos conversar sobre o que vale mudar. Às vezes, ajustar o processo ou integrar o que já existe é suficiente. Quando não é, avaliamos se faz sentido automatizar ou desenvolver uma solução.</p>
              <ContactWhatsApp message={contactGeneralMessage} placement="contact-closing" className={styles.closingLink}>
                Conversar com a Norte One <span className="sr-only"> pelo WhatsApp</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </ContactWhatsApp>
            </div>
          </Container>
        </section>
      </div>
    </ContactWhatsAppContext>
  );
}
