export const contactChallenges = [
  {
    "id": "owner_dependency",
    "label": "Minha empresa depende demais de mim.",
    "competence": "Automação e gestão de processos",
    "guidance": "Quando cada aprovação passa por você, a equipe espera e sua agenda vira o limite da operação. Podemos avaliar quais decisões podem ganhar regras, responsáveis e avisos automáticos sem tirar o controle das exceções.",
    "cta": "Quero reduzir essa dependência",
    "message": "gostaria de conversar sobre como reduzir a dependência de decisões centralizadas em mim."
  },
  {
    "id": "rework_productivity",
    "label": "Quero reduzir desperdícios e retrabalho.",
    "competence": "Eficiência operacional",
    "guidance": "Conferir a mesma informação em vários lugares ocupa tempo que a equipe poderia usar para atender ou produzir. Podemos localizar onde o esforço se repete e avaliar se vale simplificar o processo, integrar ferramentas ou automatizar uma etapa.",
    "cta": "Quero reduzir o retrabalho",
    "message": "gostaria de avaliar onde podemos reduzir desperdícios e tarefas repetidas na minha empresa."
  },
  {
    "id": "customer_service",
    "label": "Quero melhorar meu atendimento e vender mais.",
    "competence": "Automação comercial e IA aplicada",
    "guidance": "Uma conversa sem resposta ou um orçamento sem retorno pode virar uma venda perdida. Atendimento integrado ao CRM pode organizar a triagem e os retornos, com transferência para a equipe quando o caso exigir atenção humana.",
    "cta": "Quero melhorar meu atendimento",
    "message": "gostaria de conversar sobre como organizar o atendimento e acompanhar melhor as oportunidades de venda."
  },
  {
    "id": "scheduling",
    "label": "Preciso organizar agendamentos e retornos.",
    "competence": "Inteligência de atendimento",
    "guidance": "Cancelamentos e confirmações espalhadas em conversas tornam a agenda difícil de aproveitar. Podemos avaliar como conectar a agenda ao atendimento, lembrar dos horários e encaminhar exceções para quem pode resolver.",
    "cta": "Quero organizar minha agenda",
    "message": "gostaria de avaliar como organizar agendamentos, confirmações e retornos na minha empresa."
  },
  {
    "id": "systems_integration",
    "label": "Quero conectar os sistemas que utilizo.",
    "competence": "Integração entre plataformas e APIs",
    "guidance": "Se um pedido precisa ser digitado em várias ferramentas, cada cópia abre espaço para divergências. Avaliamos o que os sistemas permitem integrar, qual é a fonte de cada dado e como identificar falhas de sincronização.",
    "cta": "Quero conectar meus sistemas",
    "message": "gostaria de apresentar os sistemas que usamos e entender o que faz sentido integrar."
  },
  {
    "id": "business_intelligence",
    "label": "Preciso tomar decisões com informações mais precisas.",
    "competence": "Inteligência de dados e indicadores",
    "guidance": "Um relatório só ajuda se a equipe confiar nos números. Podemos identificar as fontes, alinhar o significado dos indicadores e organizar os dados para que eles apoiem decisões sobre custos, capacidade e vendas.",
    "cta": "Quero organizar meus indicadores",
    "message": "gostaria de conversar sobre como reunir informações confiáveis e melhorar nossos indicadores."
  },
  {
    "id": "customer_relationship",
    "label": "Quero melhorar o relacionamento com meus clientes.",
    "competence": "CRM, acompanhamento e retenção",
    "guidance": "Quando o histórico fica na caixa de mensagens de uma pessoa, o próximo atendimento começa do zero. Um CRM conectado aos canais pode organizar o contexto, distribuir retornos e ajudar a equipe a manter o pós-venda em dia.",
    "cta": "Quero melhorar meu relacionamento",
    "message": "gostaria de avaliar como organizar o histórico dos clientes e melhorar nosso acompanhamento pós-venda."
  },
  {
    "id": "custom_software",
    "label": "Quero desenvolver ou modernizar um sistema.",
    "competence": "Engenharia de software sob medida",
    "guidance": "Se o sistema já não acompanha a operação, nem sempre substituí-lo é a melhor saída. Podemos avaliar se vale evoluir o que existe, integrar uma ferramenta ou desenvolver uma plataforma sob medida, com escopo e critérios de entrega claros.",
    "cta": "Quero apresentar meu projeto",
    "message": "tenho uma necessidade de desenvolvimento ou modernização de software e gostaria de apresentar meu projeto."
  },
  {
    "id": "initial_assessment",
    "label": "Ainda não sei exatamente por onde começar.",
    "competence": "Avaliação estratégica",
    "guidance": "Você não precisa escolher a tecnologia antes de conversar. Conte um exemplo da rotina e o que ele impede sua equipe de fazer. A partir daí podemos comparar alternativas que caibam na sua operação e no investimento pretendido.",
    "cta": "Quero apresentar minha necessidade",
    "message": "gostaria de apresentar a realidade da minha empresa para avaliar por onde faz sentido começar."
  },
] as const;

export const contactGeneralMessage = "gostaria de apresentar uma necessidade da minha empresa à Norte One.";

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
