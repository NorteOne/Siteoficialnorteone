export const contactIntents = [
  {
    id: "solve_problem",
    title: "Resolver um problema",
    approach: "Orçamentos sem retorno ou tarefas repetidas? Ajustamos o processo e automatizamos o que trava a sua rotina.",
    cta: "Conversar sobre um desafio",
    message: "Gostaria de conversar sobre um desafio na operação da minha empresa.",
  },
  {
    id: "evolve_operation",
    title: "Evoluir uma operação",
    approach: "Integramos sistemas e CRM, consolidamos indicadores e automatizamos etapas para a equipe acompanhar o crescimento.",
    cta: "Explorar possibilidades de melhoria",
    message: "Gostaria de conversar sobre melhorias nos processos e sistemas da minha empresa.",
  },
  {
    id: "build_something_new",
    title: "Construir algo novo",
    approach: "Desenvolvemos software sob medida, aplicativos e plataformas, da estruturação à implantação conforme o escopo.",
    cta: "Conversar sobre meu projeto",
    message: "Tenho um projeto de tecnologia e gostaria de conversar sobre como desenvolvê-lo.",
  },
] as const;

export const contactGeneralMessage = "Conheci a Norte One e gostaria de conversar sobre uma oportunidade para minha empresa.";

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

export function contactIntentExpandEvent(intent: unknown, search: string) {
  const selected = contactIntents.find(({ id }) => id === intent);
  if (!selected) return;
  return {
    event: "contact_intent_expand",
    page: "/contato",
    intent_id: selected.id,
    ...readContactInstagram(search),
  } as const;
}
