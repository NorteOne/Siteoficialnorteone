import type { MethodologyStep } from "@/types";

export const methodology = [
  {
    step: "01",
    title: "Entender",
    description:
      "Ouvir a liderança e a equipe, registrar o efeito observado e delimitar onde a investigação começa e termina.",
    deliverable: "Registro do problema: rotina afetada, objetivo e restrições.",
  },
  {
    step: "02",
    title: "Mapear",
    description:
      "Observar o fluxo, incluindo pelo menos uma ocorrência representativa do problema, para localizar esperas, decisões e exceções.",
    deliverable: "Mapa do fluxo atual, com responsáveis e pontos de espera.",
  },
  {
    step: "03",
    title: "Priorizar",
    description:
      "Comparar frequência e impacto com esforço e risco. Definir um indicador e registrar o ponto de partida da medição.",
    deliverable: "Prioridades justificadas e referência inicial do indicador.",
  },
  {
    step: "04",
    title: "Propor",
    description:
      "Comparar as alternativas e mostrar o que cada uma resolve, o que fica fora e quais responsabilidades a mudança exige.",
    deliverable: "Recomendação com alternativas, escopo e critérios de aceite.",
  },
  {
    step: "05",
    title: "Implementar",
    description:
      "Implantar por etapas, combinar a janela de mudança quando necessária e validar com a equipe o fluxo habitual e as exceções previstas.",
    deliverable: "Melhoria implantada, registro de aceite e orientação de uso.",
  },
  {
    step: "06",
    title: "Acompanhar",
    description:
      "Acompanhar o uso e comparar períodos equivalentes. Se a mudança não produzir o efeito esperado, registrar desvios e ajustes.",
    deliverable: "Comparativo com a linha de base e ajustes documentados.",
  },
] satisfies (MethodologyStep & { deliverable: string })[];
