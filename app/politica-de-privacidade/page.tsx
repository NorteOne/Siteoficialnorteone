import type { Metadata } from "next";
import { socialImage, socialLocale } from "@/app/social-metadata";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site-config";
import styles from "./politica.module.css";

const pageTitle = "Política de Privacidade";
const pageDescription =
  "Como a Norte One coleta, utiliza e protege dados pessoais, em conformidade com a LGPD (Lei Geral de Proteção de Dados).";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/politica-de-privacidade" },
  openGraph: {
    ...socialLocale,
    type: "website",
    url: "/politica-de-privacidade",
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

const sections = [
  ["quem-somos", "Quem somos"],
  ["dados", "Quais dados coletamos"],
  ["finalidade", "Finalidade do tratamento"],
  ["base-legal", "Base legal"],
  ["compartilhamento", "Compartilhamento de dados"],
  ["retencao", "Retenção e segurança"],
  ["direitos", "Direitos do titular"],
  ["cookies", "Cookies"],
  ["termos", "Termos de uso"],
  ["contato-privacidade", "Contato sobre privacidade"],
] as const;

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Início", url: siteConfig.url },
          {
            name: "Política de Privacidade",
            url: `${siteConfig.url}/politica-de-privacidade`,
          },
        ]}
      />

      <div className={styles.page}>
        <section className={styles.cover} aria-labelledby="privacy-heading">
          <Container narrow>
            <p className={styles.eyebrow}>Legal · Norte One</p>
            <h1 id="privacy-heading">Política de Privacidade</h1>
            <p>Este documento explica como tratamos dados pessoais e como entrar em contato sobre privacidade.</p>
          </Container>
        </section>

        <section className={styles.body} aria-label="Texto da política">
          <Container className={styles.reading}>
            <nav aria-label="Seções da Política de Privacidade" className={styles.index}>
              <p className={styles.eyebrow}>Neste documento</p>
              <ol role="list">
                {sections.map(([id, title], index) => (
                  <li key={id}>
                    <a href={`#${id}`}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{title}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className={styles.text}>
              <Block section={0}>
                <p>
                  A Norte One é o controlador dos dados pessoais tratados através
                  deste site, nos termos da LGPD. Dúvidas sobre este documento ou
                  sobre o tratamento de dados podem ser enviadas para{" "}
                  <strong>{siteConfig.contact.email}</strong>.
                </p>
              </Block>

              <Block section={1}>
                <p>
                  No formulário de contato, solicitamos nome, empresa, e-mail e
                  a descrição da situação. O WhatsApp é opcional. Não solicitamos
                  dados sensíveis.
                </p>
                <p>
                  Para limitar tentativas abusivas de envio, o formulário usa
                  o endereço IP, quando disponível. O contador de tentativas
                  fica em memória no servidor e não é incluído no e-mail de contato.
                </p>
              </Block>

              <Block section={2}>
                <p>
                  Os dados enviados pelo formulário de contato são utilizados
                  exclusivamente para que a equipe da Norte One possa entender a
                  solicitação e retornar o contato comercial. Não utilizamos
                  esses dados para outras finalidades sem consentimento
                  adicional.
                </p>
              </Block>

              <Block section={3}>
                <p>
                  O tratamento dos dados do formulário de contato tem como base
                  legal o consentimento do titular (art. 7º, I da LGPD),
                  fornecido no momento do envio do formulário, e o legítimo
                  interesse em responder a solicitações comerciais iniciadas pelo
                  próprio titular.
                </p>
              </Block>

              <Block section={4}>
                <p>
                  Não vendemos nem compartilhamos dados pessoais com terceiros
                  para fins de marketing. Dados podem ser processados por
                  fornecedores de infraestrutura e comunicação (como serviços de
                  e-mail) estritamente para viabilizar o contato comercial
                  solicitado.
                </p>
              </Block>

              <Block section={5}>
                <p>
                  Os dados são mantidos pelo tempo necessário para atendimento da
                  solicitação comercial e cumprimento de obrigações legais,
                  sendo armazenados com controles razoáveis de segurança. O
                  armazenamento é mínimo e proporcional à finalidade descrita
                  acima.
                </p>
              </Block>

              <Block section={6}>
                <p>
                  Nos termos da LGPD, o titular pode solicitar a qualquer momento:
                  confirmação da existência de tratamento, acesso aos dados,
                  correção de dados incompletos ou desatualizados, anonimização,
                  bloqueio ou eliminação de dados desnecessários, e revogação do
                  consentimento. As solicitações podem ser feitas para{" "}
                  <strong>{siteConfig.contact.email}</strong>.
                </p>
              </Block>

              <Block section={7}>
                <p>
                  Este site, na sua versão atual, não utiliza cookies opcionais de
                  analytics ou marketing. Caso ferramentas como Google Analytics,
                  Microsoft Clarity ou Meta Pixel venham a ser ativadas
                  futuramente, esta política será atualizada e um mecanismo de
                  consentimento de cookies será apresentado antes de qualquer
                  coleta não essencial.
                </p>
              </Block>

              <Block section={8}>
                <p>
                  O conteúdo deste site é de propriedade da Norte One e não deve
                  ser reproduzido sem autorização. O uso do site implica
                  concordância com estes termos e com esta Política de
                  Privacidade.
                </p>
              </Block>

              <Block section={9}>
                <p>
                  Para dúvidas ou solicitações sobre seus dados pessoais, escreva
                  para{" "}
                  <a href={`mailto:${siteConfig.contact.email}`} className="underline underline-offset-4">
                    {siteConfig.contact.email}
                  </a>.
                </p>
              </Block>
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}

function Block({ section, children }: { section: number; children: ReactNode }) {
  const [id, title] = sections[section];
  return (
    <div className={styles.entry}>
      <h2 id={id} tabIndex={-1}><span aria-hidden="true">{String(section + 1).padStart(2, "0")}</span>{title}</h2>
      <div className={styles.entryBody}>{children}</div>
    </div>
  );
}
