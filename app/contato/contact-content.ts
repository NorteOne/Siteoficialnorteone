export const contactIntents = [
  {
    id: "solve_problem",
    title: "Resolver um problema",
    situation: "O dia termina, mas os orçamentos sem retorno, a redigitação e as aprovações acumuladas continuam para amanhã.",
    approach: "Estruturamos processos e desenvolvemos automações, integrações ou soluções específicas para o ponto em que a rotina trava.",
    cta: "Conversar sobre um desafio",
    message: "Gostaria de conversar sobre um desafio que estamos enfrentando na empresa e entender como a Norte One poderia nos ajudar.",
  },
  {
    id: "evolve_operation",
    title: "Evoluir uma operação",
    situation: "As vendas crescem, mas os sistemas não conversam e a equipe já não consegue acompanhar os indicadores no mesmo ritmo.",
    approach: "Conectamos plataformas e CRM, organizamos dados para a tomada de decisão e aplicamos automação ou IA onde elas ajudam a operação a acompanhar o crescimento.",
    cta: "Explorar possibilidades de melhoria",
    message: "Gostaria de avaliar possibilidades de melhorar os processos, a eficiência e a estrutura tecnológica da minha empresa.",
  },
  {
    id: "build_something_new",
    title: "Construir algo novo",
    situation: "Você quer tirar uma ideia do papel ou precisa de uma plataforma que as ferramentas disponíveis não conseguem entregar.",
    approach: "Projetamos e desenvolvemos sistemas sob medida, aplicativos, plataformas web e APIs, da estruturação à implantação conforme o escopo do projeto.",
    cta: "Conversar sobre meu projeto",
    message: "Tenho uma ideia ou projeto de tecnologia e gostaria de conversar sobre as possibilidades de desenvolvimento com a Norte One.",
  },
] as const;

export const contactGeneralMessage = "Conheci a Norte One e gostaria de conversar sobre as possibilidades de aplicar tecnologia e estratégia na minha empresa.";

export const firstContactSteps = [
  { title: "Entendemos seu contexto", body: "Conhecemos a empresa, seus objetivos e a necessidade que trouxe você até aqui." },
  { title: "Avaliamos possibilidades", body: "Consideramos caminhos que podem envolver processos, sistemas, automação ou desenvolvimento." },
  { title: "Alinhamos como avançar", body: "Combinamos o próximo passo conforme a necessidade e a complexidade do projeto." },
] as const;

const instagramSource = "instagram";
const bioCampaign = "bio";
const legacyCampaign = "sempre_ativo";

/** Read only configured attribution. It is never interpolated into a message or forwarded raw. */
export function readContactInstagram(search: string) {
  if (search.length > 2048) return;
  const params = new URLSearchParams(search);
  const one = (key: string) => {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : null;
  };
  if (one("utm_source") !== instagramSource) return;
  const medium = one("utm_medium");
  const campaign = one("utm_campaign");
  if (medium === "organic_social" && campaign === bioCampaign && !params.has("utm_content")) {
    return { source: instagramSource, campaign: bioCampaign } as const;
  }
  const content = one("utm_content");
  if (medium === "social" && campaign === legacyCampaign && (content === "bio_institucional" || content === "bio_fundador")) {
    return { source: instagramSource, campaign: legacyCampaign } as const;
  }
}

export function contactWhatsAppMessage(message: string) {
  return `Olá! ${message}`;
}

export type ContactPlacement = "contact-hero" | "contact-intent" | "contact-closing";
export type ContactIntentId = (typeof contactIntents)[number]["id"];

export function contactClickEvent(placement: unknown, intent: unknown, search: string) {
  if (placement !== "contact-hero" && placement !== "contact-intent" && placement !== "contact-closing") return;
  const selected = contactIntents.find(({ id }) => id === intent);
  if (placement === "contact-intent" ? !selected : intent !== undefined) return;
  return {
    event: "whatsapp_click",
    page: "/contato",
    placement,
    ...(selected ? { intent_id: selected.id } : {}),
    ...readContactInstagram(search),
  } as const;
}
