import styles from "./operational-figure.module.css";

type Step = readonly [label: string, detail: string];
type Lane = { label: string; steps: readonly Step[] };
type Sheet = {
  label: string;
  layout: "method" | "ladder" | "comparison" | "blueprint";
  lanes: readonly Lane[];
  conclusion?: string;
};

const sheets: Record<"method" | "portfolio" | "automation" | "connection" | "software", Sheet> = {
  method: {
    label: "Da observação à rotina",
    layout: "method",
    lanes: [{
      label: "Encadeamento do método",
      steps: [
        ["Investigação", "Registro da rotina"],
        ["Diagnóstico", "Causa a confirmar"],
        ["Decisão", "Escopo e critério de aceite"],
        ["Implementação", "Verificação em uso"],
      ],
    }],
  },
  portfolio: {
    label: "O menor nível de mudança que resolve",
    layout: "ladder",
    lanes: [{
      label: "Alternativas em ordem de intervenção",
      steps: [
        ["Aproveitar", "Ajustar a rotina ou configurar o que já existe"],
        ["Automatizar", "Executar uma etapa previsível por regra"],
        ["Conectar", "Fazer o registro seguir entre sistemas"],
        ["Construir", "Atender uma regra central ainda sem solução"],
      ],
    }],
  },
  automation: {
    label: "Um cancelamento, dois fluxos possíveis",
    layout: "comparison",
    lanes: [
      { label: "Sem regra automática", steps: [
        ["Encontrar a vaga", "Consultar a agenda"],
        ["Buscar um candidato", "Consultar a lista de espera"],
        ["Avisar e encaixar", "Acionar a pessoa e decidir"],
      ] },
      { label: "Com uma regra de aviso", steps: [
        ["Detectar e avisar", "Encaminhar à fila de espera pela regra"],
        ["Validar o encaixe", "Confirmar com a equipe"],
      ] },
    ],
    conclusion: "Fluxo ilustrativo. A regra substitui buscas e avisos manuais; a decisão sobre o encaixe continua com a equipe.",
  },
  connection: {
    label: "Mesmo estorno. Dois caminhos para o dado.",
    layout: "comparison",
    lanes: [
      { label: "Registros fragmentados", steps: [
        ["Estorno na origem", "Pagamento desfeito"],
        ["Previsão sem o estorno", "Valor pode continuar em aberto"],
      ] },
      { label: "Registros conectados", steps: [
        ["Estorno na origem", "Identificador acompanha o registro"],
        ["Regra de conciliação", "Vincula à cobrança original"],
        ["Previsão atualizada", "Divergência vai para revisão"],
      ] },
    ],
    conclusion: "Fluxo ilustrativo. A integração precisa prever o que fazer quando não há correspondência.",
  },
  software: {
    label: "O que a arquitetura precisa sustentar",
    layout: "blueprint",
    lanes: [{
      label: "Critérios de desenho",
      steps: [
        ["Núcleo", "A regra própria que justifica construir"],
        ["Conexões", "O que adaptar ou manter nas ferramentas atuais"],
        ["Evolução", "Quem valida, mantém e revisa as regras"],
      ],
    }],
  },
};

export function OperationalFigure({
  kind,
  tone = "paper",
}: {
  kind: keyof typeof sheets;
  tone?: "paper" | "night";
}) {
  const { label, lanes, layout, conclusion } = sheets[kind];
  return (
    <figure className={`${styles.sheet} ${styles[layout]} ${styles[tone]}`} data-operational-figure={kind}>
      <figcaption>{label}</figcaption>
      <div className={styles.lanes}>
        {lanes.map(({ label, steps }) => (
          <div key={label} className={styles.lane}>
            {lanes.length > 1 ? <p className={styles.laneLabel}>{label}</p> : null}
            <ol className={styles.steps} role="list" aria-label={label}>
              {steps.map(([name, detail], index) => (
                <li key={name} className={styles.step}>
                  <span className={styles.marker} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.stepCopy}>
                    <strong>{name}</strong>
                    <span>{detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      {conclusion ? <p className={styles.note}>{conclusion}</p> : null}
    </figure>
  );
}
