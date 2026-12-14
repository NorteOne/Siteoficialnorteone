import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site-config";
import { ContactEngagement } from "./ContactEngagement";
import { ContactWhatsApp } from "./ContactWhatsApp";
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
    <div className={styles.page}>
      <BreadcrumbJsonLd items={[
        { name: "Início", url: siteConfig.url },
        { name: "Contato", url: `${siteConfig.url}/contato` },
      ]} />

      <section className={styles.hero} aria-labelledby="contato-hero-heading">
        <Container className={styles.heroGrid}>
          <div>
            <p className={styles.kicker}>Estratégia &amp; tecnologia empresarial</p>
            <h1 id="contato-hero-heading">O que sua empresa precisa resolver ou construir?</h1>
          </div>
          <div className={styles.heroBody}>
            <p className={styles.heroLead}>Desenvolvemos software, integramos sistemas e aplicamos automação e inteligência artificial para melhorar operações e tirar novos projetos do papel.</p>
            <div className={styles.actions}>
              <ContactWhatsApp message={contactGeneralMessage} placement="contact-hero" className={styles.whatsapp}>
                Conversar pelo WhatsApp <ArrowUpRight size={18} aria-hidden="true" />
              </ContactWhatsApp>
              <a className={styles.jump} href="#formulario-heading" data-measurement="contact-hero">
                Apresentar meu projeto <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <p className={styles.actionNote}>Não precisa ter a solução definida.</p>
          </div>
        </Container>
      </section>
      <ContactEngagement />
    </div>
  );
}
