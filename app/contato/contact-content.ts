export const contactChallenges = [
  {
    id: "owner_dependency",
    label: "Minha empresa depende demais de mim.",
    message: "gostaria de entender como posso organizar melhor os processos da minha empresa, reduzir a dependência de decisões centralizadas em mim e conquistar mais autonomia operacional.",
  },
  {
    id: "rework_productivity",
    label: "Minha equipe perde tempo com tarefas repetitivas.",
    message: "gostaria de conversar com a Norte One sobre possibilidades de automatizar tarefas repetitivas, reduzir retrabalho e aproveitar melhor o tempo da minha equipe.",
  },
  {
    id: "customer_service",
    label: "Estou perdendo oportunidades por falhas no atendimento.",
    message: "gostaria de entender como a Norte One pode ajudar minha empresa a organizar o atendimento, acompanhar orçamentos e aproveitar melhor as oportunidades comerciais.",
  },
  {
    id: "scheduling",
    label: "Preciso organizar agendamentos, confirmações e retornos.",
    message: "gostaria de conhecer possibilidades para melhorar a gestão de agendamentos, confirmações, cancelamentos e retornos na minha empresa.",
  },
  {
    id: "systems_integration",
    label: "Meus sistemas não trabalham juntos.",
    message: "gostaria de conversar sobre a integração dos sistemas utilizados pela minha empresa e as possibilidades de reduzir controles manuais e informações duplicadas.",
  },
  {
    id: "business_intelligence",
    label: "Tenho dificuldade para acompanhar meus resultados.",
    message: "gostaria de entender como melhorar o controle das informações da minha empresa e ter mais clareza sobre indicadores, custos e resultados.",
  },
  {
    id: "customer_relationship",
    label: "Preciso melhorar o relacionamento com meus clientes.",
    message: "gostaria de conhecer possibilidades para organizar o relacionamento com meus clientes, melhorar o pós-venda e acompanhar oportunidades de retorno e recorrência.",
  },
  {
    id: "custom_software",
    label: "Preciso desenvolver um sistema para minha empresa.",
    message: "tenho uma necessidade específica na minha empresa e gostaria de conversar sobre o desenvolvimento de uma solução tecnológica personalizada.",
  },
  {
    id: "initial_assessment",
    label: "Ainda não sei exatamente por onde começar.",
    message: "gostaria de apresentar a realidade da minha empresa e entender quais possibilidades de melhoria podemos avaliar com a Norte One.",
  },
] as const;

export const contactGeneralMessage = "gostaria de conversar com a Norte One sobre um desafio na operação da minha empresa.";

const instagramSource = "instagram";
const bioCampaign = "bio";
const legacyCampaign = "sempre_ativo";

/** Mapping for this route only. No raw parameters leave the browser. */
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

export function contactWhatsAppMessage(message: string, fromInstagram: boolean) {
  return fromInstagram ? `Olá, conheci a Norte One pelo Instagram e ${message}` : `Olá, ${message}`;
}

export type ContactPlacement = "contact-hero" | "contact-challenge" | "contact-closing";
export type ChallengeId = (typeof contactChallenges)[number]["id"];

export function contactClickEvent(placement: unknown, challenge: unknown, search: string) {
  if (placement !== "contact-hero" && placement !== "contact-challenge" && placement !== "contact-closing") return;
  const selected = contactChallenges.find(({ id }) => id === challenge);
  if (placement === "contact-challenge" ? !selected : challenge !== undefined) return;
  return {
    event: "whatsapp_click",
    page: "/contato",
    placement,
    ...(selected ? { challenge_id: selected.id } : {}),
    ...readContactInstagram(search),
  } as const;
}
