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
      "Comparar frequência, impacto e risco. Avaliar a viabilidade técnica e econômica e definir como medir o ponto de partida.",
    deliverable: "Prioridades justificadas, referência de medição e restrições.",
  },
  {
    step: "04",
    title: "Propor",
    description:
      "Comparar ajustes, integrações, automação e software sob medida. Quando houver desenvolvimento, planejar a arquitetura e as dependências.",
    deliverable: "Alternativas, escopo, responsabilidades e critérios de aceite.",
  },
  {
    step: "05",
    title: "Implementar",
    description:
      "Desenvolver, configurar ou integrar conforme o projeto. Validar o fluxo principal e as exceções previstas antes de colocar a mudança em operação.",
    deliverable: "Solução implantada e aceite nos critérios combinados.",
  },
  {
    step: "06",
    title: "Acompanhar",
    description:
      "Quando contratado, acompanhar a adoção, comparar o indicador com a referência inicial e avaliar quais ajustes valem uma nova etapa.",
    deliverable: "Comparação com a linha de base e prioridades para evolução.",
  },
] satisfies (MethodologyStep & { deliverable: string })[];
