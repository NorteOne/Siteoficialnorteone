"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import {
  estimateRework,
  formatReworkCurrency,
  formatReworkHours,
  reworkExample,
  reworkFieldOrder,
  type ReworkErrors,
  type ReworkEstimate,
  type ReworkField,
  type ReworkInputs,
} from "@/lib/rework";

import { trackCommercial } from "@/lib/commercial-measurement";

const blank: ReworkInputs = { colaboradores: "", minutos: "", dias: "", custo: "" };
const fieldMeta = {
  colaboradores: { label: "Colaboradores envolvidos", unit: "Pessoas", placeholder: "Ex.: 4", mode: "numeric" },
  minutos: { label: "Minutos perdidos por pessoa / dia", unit: "Minutos", placeholder: "Ex.: 15", mode: "decimal" },
  dias: { label: "Dias trabalhados / mês", unit: "Dias", placeholder: "Ex.: 22", mode: "numeric" },
  custo: { label: "Custo médio da hora de trabalho", unit: "R$ / hora", placeholder: "Ex.: 45,00", mode: "decimal" },
} as const;

// Before hydration the form stays disabled; even without JavaScript it cannot
// issue a native request. The illustrative calculation stays readable in SSR.
const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;
const accentButton = "inline-flex min-h-11 items-center justify-center rounded-[4px] border border-cobre bg-cobre px-5 py-2.5 text-sm font-semibold text-azul-noturno transition-colors hover:border-cobre-claro hover:bg-cobre-claro focus-visible:outline-cobre-claro disabled:opacity-60";

export function ReworkCalculator() {
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);
  const [values, setValues] = useState<ReworkInputs>(blank);
  const [errors, setErrors] = useState<ReworkErrors>({});
  const [result, setResult] = useState<ReworkEstimate | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const refs = useRef<Partial<Record<ReworkField, HTMLInputElement | null>>>({});

  const measured = useRef({ started: false, example: false, result: false });

  function recordStart() {
    if (measured.current.started) return;
    measured.current.started = true;
    trackCommercial("calculator_start");
  }

  function applyEstimate(inputs: ReworkInputs, mode: "manual" | "example") {
    const calculation = estimateRework(inputs);
    if (!calculation.ok) {
      setErrors(calculation.errors);
      setResult(null);
      setAnnouncement("Revise os campos indicados para calcular.");
      const firstInvalid = reworkFieldOrder.find((field) => calculation.errors[field]);
      if (firstInvalid) requestAnimationFrame(() => refs.current[firstInvalid]?.focus());
      return;
    }
    const { estimate } = calculation;
    setErrors({});
    setResult(estimate);
    if (!measured.current.result) {
      measured.current.result = true;
      trackCommercial("calculator_result_view", mode);
    }
    const time = `Tempo estimado: ${formatReworkHours(estimate.minuteHundredthsMonth)} por mês e ${formatReworkHours(estimate.minuteHundredthsYear)} por ano.`;
    setAnnouncement(estimate.costCentsMonth === null || estimate.costCentsYear === null
      ? time
      : `${time} Custo estimado: ${formatReworkCurrency(estimate.costCentsMonth)} por mês e ${formatReworkCurrency(estimate.costCentsYear)} por ano.`);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    recordStart();
    applyEstimate(values, "manual");
  }

  function fillExample() {
    setValues({ ...reworkExample });
    recordStart();
    if (!measured.current.example) {
      measured.current.example = true;
      trackCommercial("calculator_example_used");
    }
    applyEstimate(reworkExample, "example");
  }

  function clear() {
    measured.current = { started: false, example: false, result: false };
    setValues(blank);
    setErrors({});
    setResult(null);
    setAnnouncement("Campos e resultado limpos.");
    refs.current.colaboradores?.focus();
  }

  const costMonth = result?.costCentsMonth;
  const costYear = result?.costCentsYear;
  const primary = result ? {
    label: costMonth != null ? "Custo estimado / mês" : "Horas comprometidas / mês",
    value: costMonth != null ? formatReworkCurrency(costMonth) : formatReworkHours(result.minuteHundredthsMonth),
  } : null;
  const cells = result ? [
    ...(costMonth != null ? [{ label: "Horas comprometidas / mês", value: formatReworkHours(result.minuteHundredthsMonth) }] : []),
    { label: "Horas comprometidas / ano", value: formatReworkHours(result.minuteHundredthsYear) },
    ...(costYear != null ? [{ label: "Custo estimado / ano", value: formatReworkCurrency(costYear) }] : []),
  ] : [];

  return (
    <div className="practice-tool">
      <div className="practice-tool-inputs">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p className="practice-kicker">Premissas da estimativa</p>
          <button
            type="button"
            disabled={!ready}
            onClick={fillExample}
            className="min-h-11 font-semibold text-cobre-claro underline decoration-cobre-claro/70 underline-offset-4 hover:decoration-cobre-claro focus-visible:outline-cobre-claro disabled:opacity-60"
          >
            Usar exemplo
          </button>
        </div>
        <noscript>
          <p className="mt-4 text-sm text-azul-nevoa">
            Ative o JavaScript para usar os campos. O exemplo e a fórmula continuam disponíveis nesta página.
          </p>
        </noscript>
        <form noValidate onSubmit={onSubmit} aria-labelledby="calculadora-titulo" className="mt-6">
          <fieldset disabled={!ready} className="min-w-0">
            <legend className="sr-only">Dados da estimativa de retrabalho</legend>
            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
              {reworkFieldOrder.map((field) => {
                const { label, unit, placeholder, mode } = fieldMeta[field];
                const id = `retrabalho-${field}`;
                const error = errors[field];
                return (
                  <div key={field} className="min-w-0">
                    <label htmlFor={id} className="block text-sm leading-snug font-semibold text-off-white">
                      {label}
                      {field === "custo" && <span className="font-normal text-azul-nevoa"> (opcional)</span>}
                    </label>
                    <div className="mt-2 flex min-h-12 min-w-0 items-center rounded-[4px] border border-azul-nevoa/45 bg-azul-profundo focus-within:border-cobre-claro">
                      <input
                        id={id}
                        ref={(node) => { refs.current[field] = node; }}
                        type="text"
                        inputMode={mode}
                        autoComplete="off"
                        maxLength={24}
                        placeholder={placeholder}
                        value={values[field]}
                        onChange={(event) => {
                          recordStart();
                          const value = event.target.value;
                          setValues((old) => ({ ...old, [field]: value }));
                          setErrors((old) => ({ ...old, [field]: undefined }));
                          setResult(null);
                          setAnnouncement("");
                        }}
                        aria-required={field !== "custo"}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? `${id}-unidade ${id}-erro` : `${id}-unidade`}
                        className="min-h-12 min-w-0 flex-1 bg-transparent px-3.5 text-base font-semibold text-off-white placeholder:font-normal placeholder:text-azul-nevoa focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cobre-claro"
                      />
                      <span id={`${id}-unidade`} className="max-w-[48%] shrink-0 px-2 text-xs text-azul-nevoa sm:px-3">{unit}</span>
                    </div>
                    {error && <p id={`${id}-erro`} className="mt-1.5 text-sm font-semibold text-cobre-claro">{error}</p>}
                  </div>
                );
              })}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button type="submit" className={accentButton}>Calcular retrabalho</button>
              <button
                type="button"
                onClick={clear}
                className="min-h-11 text-sm font-semibold text-azul-nevoa underline decoration-azul-nevoa/65 underline-offset-4 hover:decoration-azul-nevoa focus-visible:outline-cobre-claro"
              >
                Limpar campos
              </button>
            </div>
          </fieldset>
        </form>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-azul-nevoa">
          O cálculo acontece no seu navegador. Os valores digitados não são salvos nem enviados.
        </p>
      </div>

      <div className="practice-tool-outcome">
        <p className="practice-kicker">Capacidade comprometida</p>
        <h3>Resultado estimado</h3>
        <div data-testid="rework-result">
          {primary ? (
            <>
              <dl className="practice-result">
                <div className="practice-result-primary"><dt>{primary.label}</dt><dd>{primary.value}</dd></div>
                {cells.map(({ label, value }) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
              <p className="practice-note">
                O ano considera 12 meses iguais. Os valores são estimativas de custo operacional, não economia garantida.
              </p>
            </>
          ) : (
            <p className="practice-note">
              Preencha os campos ou use o cenário ilustrativo. Sem custo por hora, o resultado mostrará apenas o tempo comprometido.
            </p>
          )}
        </div>
        <p data-testid="rework-announcement" role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {announcement}
        </p>
      </div>
    </div>
  );
}
