import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig } from "@/lib/site-config";
import { ContactWhatsApp } from "./ContactWhatsApp";
import { contactGeneralMessage, contactIntents, firstContactSteps } from "./contact-content";
import styles from "./contato.module.css";

export function ContactEngagement() {
  return (
    <>
      <section className={styles.intentSection} aria-labelledby="intencoes-heading">
        <Container>
          <div className={styles.editorialIntro}>
            <p className={styles.kicker}>Três maneiras de começar</p>
            <h2 id="intencoes-heading">Diferentes desafios. <span>Um ponto de partida.</span></h2>
            <p className={styles.copy}>O caminho depende do momento da empresa e do que você quer alcançar. As situações abaixo são exemplos. Se a sua for outra, conte do seu jeito.</p>
          </div>
          <ol className={styles.intents} role="list">
            {contactIntents.map((intent, i) => (
              <li key={intent.id} className={styles.intentRow}>
                <span className={styles.number} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{intent.title}</h3>
                <div className={styles.intentDetail}>
                  <p className={styles.situation}>{intent.situation}</p>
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
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className={styles.firstContact} aria-labelledby="sem-solucao-definida">
        <Container className={styles.firstGrid}>
          <div>
            <p className={styles.kicker}>A primeira conversa</p>
            <h2 id="sem-solucao-definida">Você não precisa ter a solução definida.</h2>
            <p className={styles.copy}>Talvez você já saiba o que quer desenvolver. Talvez só perceba que a empresa poderia operar melhor. A conversa começa pelo seu cenário, não por uma ferramenta.</p>
          </div>
          <div>
            <ol className={styles.steps} role="list">
              {firstContactSteps.map((step, i) => (
                <li key={step.title}>
                  <span aria-hidden="true">0{i + 1}</span>
                  <div><h3>{step.title}</h3><p>{step.body}</p></div>
                </li>
              ))}
            </ol>
            <ContactWhatsApp message={contactGeneralMessage} placement="contact-closing" className={styles.editorialLink}>
              Iniciar uma conversa pelo WhatsApp <ArrowRight size={16} aria-hidden="true" />
            </ContactWhatsApp>
          </div>
        </Container>
      </section>

      <section className={styles.formSection} aria-labelledby="formulario-heading" data-whatsapp-hide>
        <Container>
          <div className={styles.formPanel}>
            <div className={styles.formIntro}>
              <p className={styles.kicker}>Seu projeto</p>
              <h2 id="formulario-heading" tabIndex={-1}>Vamos conhecer seu próximo desafio.</h2>
              <p className={styles.darkCopy}>Compartilhe o que deseja resolver, melhorar ou construir. A partir desse contexto, avaliamos juntos o próximo passo.</p>
              <p className={styles.formNote}>Não inclua dados de clientes nem documentos internos nesta etapa.</p>
              <a href={`mailto:${siteConfig.contact.email}`} className={styles.mail}>
                <Mail size={17} aria-hidden="true" /> {siteConfig.contact.email}
              </a>
            </div>
            <div className={styles.form}>
              <ContactForm submitLabel="Apresentar minha necessidade" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
