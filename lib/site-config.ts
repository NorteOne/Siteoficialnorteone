/**
 * Configuração institucional central da Norte One.
 *
 * Campos marcados com PLACEHOLDER devem ser substituídos por informações
 * reais antes da publicação. Nunca exibir estes placeholders como dados
 * públicos definitivos.
 */

export const PLACEHOLDER = "[INFORMAÇÃO REAL A SER INSERIDA]";

export const siteConfig = {
  name: "Norte One",
  shortName: "Norte One",
  tagline: "Soluções para empresas funcionarem melhor.",
  description:
    "A Norte One identifica gargalos e implementa melhorias na operação com software sob medida, automação de processos, integração de sistemas e IA aplicada.",
  primaryCta: "Conversar sobre minha operação",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.norteone.com.br",
  locale: "pt_BR",
  contact: {
    email: "contato@norteone.com.br",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5566999668355",
    whatsappDefaultMessage:
      "Olá, conheci a Norte One pelo site e gostaria de conversar sobre gargalos e oportunidades de melhoria na operação da minha empresa.",
    address: "Sinop, MT",
    cnpj: "67.853.026/0001-53",
  },
  social: {
    instagram: PLACEHOLDER,
    linkedin: PLACEHOLDER,
  },
} as const;

export function getWhatsAppLink(message?: string) {
  const number = siteConfig.contact.whatsappNumber;
  const text = encodeURIComponent(
    message ?? siteConfig.contact.whatsappDefaultMessage
  );
  if (!number) {
    // Sem número configurado ainda: aponta para a página de contato.
    return "/contato";
  }
  return `https://wa.me/${number}?text=${text}`;
}

export const primaryNav = [
  { label: "Soluções", href: "/solucoes" },
  { label: "Contextos", href: "/segmentos" },
  { label: "Como trabalhamos", href: "/como-trabalhamos" },
  { label: "Na prática", href: "/na-pratica" },
  { label: "A Norte One", href: "/sobre" },
  { label: "Contato", href: "/contato" },
] as const;

export const footerNav = {
  empresa: [
    { label: "A Norte One", href: "/sobre" },
    { label: "Como trabalhamos", href: "/como-trabalhamos" },
    { label: "Contato", href: "/contato" },
  ],
  atuacao: [
    { label: "Soluções", href: "/solucoes" },
    { label: "Contextos", href: "/segmentos" },
    { label: "Na prática", href: "/na-pratica" },
  ],
  legal: [
    { label: "Política de Privacidade", href: "/politica-de-privacidade" },
    { label: "Termos", href: "/politica-de-privacidade#termos" },
    { label: "Cookies", href: "/politica-de-privacidade#cookies" },
  ],
} as const;
