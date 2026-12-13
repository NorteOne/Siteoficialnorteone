export type ReworkField = "colaboradores" | "minutos" | "dias" | "custo";
export type ReworkInputs = Record<ReworkField, string>;
export type ReworkErrors = Partial<Record<ReworkField, string>>;

export const reworkFieldOrder: ReworkField[] = [
  "colaboradores",
  "minutos",
  "dias",
  "custo",
];

export const reworkExample: ReworkInputs = {
  colaboradores: "4",
  minutos: "15",
  dias: "22",
  custo: "45,00",
};

// Accept plain input, Brazilian thousands grouping, and a comma (or an
// unambiguous dot used by some keyboards) for up to two fractional digits.
function parseHundredths(raw: string): number | null {
  const value = raw.trim();
  if (!value || value.length > 24) return null;
  let integer: string;
  let decimal: string | undefined;

  if (/^\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(value)) {
    const parts = value.split(",");
    integer = parts[0].replaceAll(".", "");
    decimal = parts[1];
  } else {
    const parts = /^(\d+)(?:[,.](\d{1,2}))?$/.exec(value);
    if (!parts) return null;
    integer = parts[1];
    decimal = parts[2];
  }

  const scaled = Number(integer) * 100 + Number((decimal ?? "").padEnd(2, "0"));
  return Number.isSafeInteger(scaled) ? scaled : null;
}

function parseWhole(raw: string): number | null {
  const value = raw.trim();
  if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(value)) return null;
  const parsed = parseHundredths(value);
  return parsed === null ? null : parsed / 100;
}

export type ReworkEstimate = {
  minuteHundredthsMonth: number;
  minuteHundredthsYear: number;
  costCentsMonth: number | null;
  costCentsYear: number | null;
};

export function estimateRework(raw: ReworkInputs):
  | { ok: true; estimate: ReworkEstimate }
  | { ok: false; errors: ReworkErrors } {
  const errors: ReworkErrors = {};
  const collaborators = parseWhole(raw.colaboradores);
  const minuteHundredths = parseHundredths(raw.minutos);
  const days = parseWhole(raw.dias);
  const costCents = raw.custo.trim() === "" ? undefined : parseHundredths(raw.custo);

  if (collaborators === null || collaborators < 1 || collaborators > 10_000) {
    errors.colaboradores = "Informe um número inteiro de 1 a 10.000.";
  }
  if (minuteHundredths === null || minuteHundredths > 144_000) {
    errors.minutos = "Informe de 0 a 1.440 minutos, com até duas casas decimais.";
  }
  if (days === null || days < 1 || days > 31) {
    errors.dias = "Informe um número inteiro de 1 a 31.";
  }
  if (costCents === null || (costCents !== undefined && costCents > 10_000_000)) {
    errors.custo = "Informe de R$ 0 a R$ 100.000,00, com até duas casas decimais.";
  }
  if (
    Object.keys(errors).length > 0
    || collaborators === null || minuteHundredths === null || days === null || costCents === null
  ) {
    return { ok: false, errors };
  }

  const minuteHundredthsMonth = collaborators * minuteHundredths * days;
  const minuteHundredthsYear = minuteHundredthsMonth * 12;

  // Currency is calculated as an exact rational in cents. Each period is
  // rounded independently at presentation, not compounded from rounded months.
  const periodCost = (minutes: number) => costCents === undefined
    ? null
    : Number((BigInt(minutes) * BigInt(costCents) + BigInt(3000)) / BigInt(6000));

  return {
    ok: true,
    estimate: {
      minuteHundredthsMonth,
      minuteHundredthsYear,
      costCentsMonth: periodCost(minuteHundredthsMonth),
      costCentsYear: periodCost(minuteHundredthsYear),
    },
  };
}

const hoursFormatter = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });
const realFormatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatReworkHours(minuteHundredths: number): string {
  if (minuteHundredths > 0 && minuteHundredths < 30) return "Menos de 0,01 h";
  return `${hoursFormatter.format(minuteHundredths / 6000)} h`;
}

export function formatReworkCurrency(cents: number): string {
  return realFormatter.format(cents / 100);
}
