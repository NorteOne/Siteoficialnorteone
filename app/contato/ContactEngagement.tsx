"use client";

import { ArrowUpRight, ChevronsUpDown, Mail } from "lucide-react";
import { useId, useState } from "react";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig } from "@/lib/site-config";
import { ContactWhatsApp } from "./ContactWhatsApp";
import { contactChallenges } from "./contact-content";
import styles from "./contato.module.css";

export function ContactEngagement() {
  const interestId = useId();
  const [interest, setInterest] = useState("");
  const choice = contactChallenges.find(({ id }) => interest === id);

  return (
    <>
      <section className={styles.interest} aria-labelledby="desafios-heading">
        <Container className={styles.split}>
          <div>
            <p className={styles.kicker}>Um ponto de partida</p>
            <h2 id="desafios-heading" tabIndex={-1}>O que você deseja transformar na sua empresa?</h2>
            <p className={styles.copy}>Escolha o que mais se aproxima da sua realidade para ver um caminho possível. Você também pode conversar direto.</p>
          </div>
          <div className={styles.control}>
            <label htmlFor={interestId}>Escolha um desafio</label>
            <div className={styles.selectWrap}>
              <select id={interestId} value={interest} onChange={(event) => setInterest(event.target.value)}>
                <option value="">Selecione uma opção</option>
                {contactChallenges.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
              </select>
              <ChevronsUpDown size={18} aria-hidden="true" />
            </div>
            {choice ? (
              <>
                <div aria-live="polite" className={styles.guidance}>
                  <p className={styles.kicker}>{choice.competence}</p>
                  <p>{choice.guidance}</p>
                </div>
                <ContactWhatsApp message={choice.message} placement="contact-challenge" challenge={choice.id} className={styles.whatsapp}>
                  {choice.cta}<span className="sr-only"> Abrir no WhatsApp</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </ContactWhatsApp>
              </>
            ) : <p aria-live="polite" className={styles.hint}>Sua escolha só muda a orientação abaixo. Nada é enviado automaticamente.</p>}
          </div>
        </Container>
      </section>

      <section className={styles.formSection} aria-labelledby="formulario-heading" data-whatsapp-hide>
        <Container>
          <div className={styles.formPanel}>
            <div>
              <p className={styles.kicker}>Seu projeto</p>
              <h2 id="formulario-heading" tabIndex={-1}>Vamos conhecer seu projeto.</h2>
              <p className={styles.darkCopy}>Compartilhe uma necessidade, uma ideia ou um desafio da sua empresa. Não inclua dados de clientes nem documentos internos.</p>
              <div className={styles.steps}>
                <p><strong>01.</strong> Entendemos seu contexto.</p>
                <p><strong>02.</strong> Conversamos sobre as alternativas e o próximo passo.</p>
              </div>
              <a href={`mailto:${siteConfig.contact.email}`} className={styles.mail}>
                <Mail size={17} aria-hidden="true" /> {siteConfig.contact.email}
              </a>
            </div>
            <div className={styles.form}>
              <ContactForm suggestedChallenge={choice?.label} submitLabel="Apresentar minha necessidade" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
