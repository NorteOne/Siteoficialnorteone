import { ArrowUpRight, Plus } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactIntentSummary } from "./ContactIntentSummary";
import { ContactWhatsApp } from "./ContactWhatsApp";
import { contactGeneralMessage, contactIntents } from "./contact-content";
import styles from "./contato.module.css";

export function ContactEngagement() {
  return (
    <>
      <section className={styles.intentSection} aria-labelledby="intencoes-heading">
        <Container className={styles.intentGrid}>
          <div>
            <h2 id="intencoes-heading">Onde podemos gerar valor?</h2>
            <p className={styles.intentCopy}>Explore um exemplo ou fale com a gente sobre outra necessidade.</p>
          </div>
          <ol className={styles.intents} role="list">
            {contactIntents.map((intent, i) => (
              <li key={intent.id}>
                <details className={styles.intentRow} data-contact-disclosure={intent.id}>
                  <ContactIntentSummary intent={intent.id} className={styles.intentSummary}>
                    <span className={styles.number} aria-hidden="true">0{i + 1}</span>
                    <span>{intent.title}</span>
                    <Plus className={styles.toggleIcon} size={19} strokeWidth={1.6} aria-hidden="true" />
                  </ContactIntentSummary>
                  <div className={styles.intentDetail}>
                    <p>{intent.approach}</p>
                    <ContactWhatsApp
                      message={intent.message}
                      placement="contact-intent"
                      intent={intent.id}
                      className={styles.editorialLink}
                    >
                      {intent.cta}<span className="sr-only"> pelo WhatsApp</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </ContactWhatsApp>
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className={styles.formSection} aria-labelledby="formulario-heading" data-whatsapp-hide>
        <Container className={styles.formGrid}>
          <div className={styles.formIntro}>
            <h2 id="formulario-heading" tabIndex={-1}>Vamos conversar sobre sua empresa?</h2>
            <p className={styles.darkCopy}>Conte brevemente o que deseja resolver, melhorar ou construir. Não inclua dados de clientes nem documentos internos.</p>
            <ContactWhatsApp message={contactGeneralMessage} placement="contact-closing" className={styles.jump}>
              Prefere falar pelo WhatsApp? <ArrowUpRight size={16} aria-hidden="true" />
            </ContactWhatsApp>
            <a href={`mailto:${siteConfig.contact.email}`} className={styles.mail} data-measurement="main">
              {siteConfig.contact.email}
            </a>
          </div>
          <div className={styles.form}>
            <ContactForm submitLabel="Enviar para a Norte One" />
          </div>
        </Container>
      </section>
    </>
  );
}
