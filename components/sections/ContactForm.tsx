"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClasses } from "@/components/ui/FormField";
import { contactFormSchema } from "@/lib/validation";
import { trackCommercial } from "@/lib/commercial-measurement";
import { getWhatsAppLink, siteConfig } from "@/lib/site-config";

type Status = "idle" | "loading" | "success" | "error";

const initialValues = {
  name: "",
  company: "",
  email: "",
  whatsapp: "",
  challenge: "",
  consent: false,
  website: "",
};

type FieldName = keyof typeof initialValues;
type FieldErrors = Partial<Record<FieldName, string>>;

const fieldOrder: FieldName[] = [
  "name",
  "company",
  "email",
  "whatsapp",
  "challenge",
  "consent",
];

// Keep native submission unavailable until React can send the JSON request.
const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

function newSubmissionId(): string {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  // HTTP loopback/LAN previews may expose getRandomValues, but not randomUUID.
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join("-");
}

export function ContactForm({
  suggestedChallenge,
  submitLabel = "Enviar minha solicitação",
}: {
  suggestedChallenge?: string;
  submitLabel?: string;
} = {}) {
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const formId = useId();
  const successRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const inFlight = useRef(false);
  const submissionRef = useRef<string | null>(null);
  const started = useRef(false);

  function recordStart() {
    if (started.current) return;
    started.current = true;
    trackCommercial("contact_form_start");
  }

  const ids: Record<FieldName, string> = {
    name: `${formId}-name`,
    company: `${formId}-company`,
    email: `${formId}-email`,
    whatsapp: `${formId}-whatsapp`,
    challenge: `${formId}-challenge`,
    consent: `${formId}-consent`,
    website: `${formId}-website`,
  };

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function focusFirstError(fieldErrors: FieldErrors) {
    const firstField = fieldOrder.find((field) => fieldErrors[field]);
    requestAnimationFrame(() => {
      if (firstField) document.getElementById(ids[firstField])?.focus();
      else errorRef.current?.focus();
    });
  }

  function updateValue<Field extends FieldName>(
    field: Field,
    value: (typeof initialValues)[Field]
  ) {
    if (field !== "website" && !values.website) recordStart();
    if (values[field] !== value) submissionRef.current = null;
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || inFlight.current) return;
    const measure = !values.website;
    if (measure) {
      recordStart();
      trackCommercial("contact_form_submit_attempt");
    }

    setServerMessage(null);
    setStatus("idle");

    const result = contactFormSchema.safeParse(values);
    if (!result.success) {
      if (measure) trackCommercial("contact_form_error", "validation");
      const fieldErrors: FieldErrors = {};
      for (const [key, messages] of Object.entries(
        result.error.flatten().fieldErrors
      )) {
        if (messages?.[0]) fieldErrors[key as FieldName] = messages[0];
      }
      setErrors(fieldErrors);
      focusFirstError(fieldErrors);
      return;
    }

    inFlight.current = true;
    setErrors({});
    setStatus("loading");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20_000);

    try {
      const id = submissionRef.current ?? newSubmissionId();
      submissionRef.current = id;
      const response = await fetch("/api/contact", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json", "X-Site-Submission-Id": id },
        body: JSON.stringify(result.data),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: Record<string, string[]>;
      };

      if (!response.ok || data.ok !== true) {
        if (measure) trackCommercial("contact_form_error",
          response.status === 422 ? "validation" : response.status === 429 ? "rate_limited" :
            response.status >= 500 ? "unconfirmed" : "server_rejected");
        const fieldErrors: FieldErrors = {};
        if (data.errors) {
          for (const [key, messages] of Object.entries(data.errors)) {
            if (messages?.[0]) fieldErrors[key as FieldName] = messages[0];
          }
        }
        setErrors(fieldErrors);
        setStatus("error");
        setServerMessage(
          data.message ??
            "Não foi possível enviar agora. Tente novamente ou use o WhatsApp."
        );
        focusFirstError(fieldErrors);
        return;
      }

      if (measure) trackCommercial("contact_form_accepted");
      submissionRef.current = null;
      setStatus("success");
      setValues(initialValues);
    } catch {
      if (measure) trackCommercial("contact_form_error", "unconfirmed");
      setStatus("error");
      setServerMessage(
        "Não foi possível confirmar o envio. Verifique sua conexão ou use o WhatsApp."
      );
      focusFirstError({});
    } finally {
      window.clearTimeout(timeout);
      inFlight.current = false;
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="border-y border-[var(--color-border)] py-10 sm:py-12"
      >
        <CheckCircle2 size={32} className="text-cobre" aria-hidden="true" />
        <h2
          ref={successRef}
          tabIndex={-1}
          className="type-section-title mt-6 text-grafite"
        >
          Solicitação recebida com sucesso!
        </h2>
        <p className="mt-4 max-w-[36rem] text-base leading-7 text-grafite/70 sm:text-lg sm:leading-8">
          A Norte One analisará as informações enviadas para avaliar o próximo passo.
        </p>
        <Button
          variant="secondary"
          onClick={() => {
            started.current = false;
            setStatus("idle");
            requestAnimationFrame(() => document.getElementById(ids.name)?.focus());
          }}
          type="button"
          className="mt-8"
        >
          Enviar outra solicitação
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      method="post"
      action="/api/contact"
      noValidate
      aria-describedby={`${formId}-privacy`}
      className="border-t border-[var(--color-border)] pt-8 sm:pt-10"
    >
      <noscript>
        <p className="mb-6 text-grafite">
          Ative o JavaScript para usar o formulário. Se preferir, fale com a Norte One
          pelo <a href={getWhatsAppLink()} className="underline underline-offset-4">WhatsApp</a>{" "}
          ou <a href={`mailto:${siteConfig.contact.email}`} className="underline underline-offset-4">por e-mail</a>.
        </p>
      </noscript>
      <fieldset disabled={!ready} className="m-0 min-w-0 border-0 p-0">
        <legend className="sr-only">Dados da solicitação</legend>
        <div className="space-y-6">
          <div className="hidden" aria-hidden="true">
            <label htmlFor={ids.website}>Não preencha este campo</label>
            <input
              id={ids.website}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(event) => updateValue("website", event.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <FormField
              label="Nome"
              htmlFor={ids.name}
              error={errors.name}
              errorId={`${ids.name}-error`}
            >
              <input
                id={ids.name}
                name="name"
                autoComplete="name"
                maxLength={120}
                required
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? `${ids.name}-error` : undefined}
                className={inputClasses(!!errors.name)}
                value={values.name}
                onChange={(event) => updateValue("name", event.target.value)}
              />
            </FormField>

            <FormField
              label="Empresa"
              htmlFor={ids.company}
              error={errors.company}
              errorId={`${ids.company}-error`}
            >
              <input
                id={ids.company}
                name="company"
                autoComplete="organization"
                maxLength={160}
                required
                aria-invalid={!!errors.company}
                aria-describedby={errors.company ? `${ids.company}-error` : undefined}
                className={inputClasses(!!errors.company)}
                value={values.company}
                onChange={(event) => updateValue("company", event.target.value)}
              />
            </FormField>

            <FormField
              label="E-mail"
              htmlFor={ids.email}
              error={errors.email}
              errorId={`${ids.email}-error`}
            >
              <input
                id={ids.email}
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? `${ids.email}-error` : undefined}
                className={inputClasses(!!errors.email)}
                value={values.email}
                onChange={(event) => updateValue("email", event.target.value)}
              />
            </FormField>

            <FormField
              label="WhatsApp"
              htmlFor={ids.whatsapp}
              error={errors.whatsapp}
              errorId={`${ids.whatsapp}-error`}
              optional
            >
              <input
                id={ids.whatsapp}
                name="whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={20}
                placeholder="DDD + número"
                aria-invalid={!!errors.whatsapp}
                aria-describedby={
                  errors.whatsapp ? `${ids.whatsapp}-error` : undefined
                }
                className={inputClasses(!!errors.whatsapp)}
                value={values.whatsapp}
                onChange={(event) => updateValue("whatsapp", event.target.value)}
              />
            </FormField>
          </div>

          <FormField
            label="O que você gostaria de melhorar na sua empresa?"
            description="Descreva brevemente o problema, processo ou dificuldade que motivou seu contato."
            descriptionId={`${ids.challenge}-help`}
            htmlFor={ids.challenge}
            error={errors.challenge}
            errorId={`${ids.challenge}-error`}
          >
            <textarea
              id={ids.challenge}
              name="challenge"
              rows={5}
              maxLength={2000}
              required
              placeholder="Ex.: Nossa equipe perde muito tempo respondendo clientes pelo WhatsApp. Também temos dificuldades para organizar agendamentos e acompanhar os atendimentos."
              aria-invalid={!!errors.challenge}
              aria-describedby={`${ids.challenge}-help${errors.challenge ? ` ${ids.challenge}-error` : ""}`}
              className={`${inputClasses(!!errors.challenge)} min-h-44 resize-y`}
              value={values.challenge}
              onChange={(event) => updateValue("challenge", event.target.value)}
            />
            {suggestedChallenge && values.challenge.length === 0 ? (
              <button
                type="button"
                data-contact-suggestion
                disabled={status === "loading"}
                onClick={() => {
                  if (values.challenge.length !== 0) return;
                  updateValue("challenge", suggestedChallenge);
                  requestAnimationFrame(() => document.getElementById(ids.challenge)?.focus());
                }}
              >
                Usar minha escolha como ponto de partida
              </button>
            ) : null}
          </FormField>

          <div>
            <div className="flex items-start gap-3">
              <input
                id={ids.consent}
                name="consent"
                type="checkbox"
                required
                aria-invalid={!!errors.consent}
                aria-describedby={errors.consent ? `${ids.consent}-error` : undefined}
                className="mt-1 h-5 w-5 shrink-0 rounded border-cinza-pedra accent-cobre-ink focus-visible:outline-cobre-ink"
                checked={values.consent}
                onChange={(event) => updateValue("consent", event.target.checked)}
              />
              <label
                htmlFor={ids.consent}
                id={`${formId}-privacy`}
                className="min-h-11 cursor-pointer text-sm leading-6 text-cinza-pedra"
              >
                Autorizo a Norte One a usar estes dados para responder a esta
                conversa, conforme a{" "}
                <a
                  href="/politica-de-privacidade"
                  className="font-medium text-azul-profundo underline underline-offset-2"
                >
                  Política de Privacidade
                </a>
                .
              </label>
            </div>
            {errors.consent ? (
              <p
                id={`${ids.consent}-error`}
                role="alert"
                className="mt-2 text-sm text-red-700"
              >
                {errors.consent}
              </p>
            ) : null}
          </div>

          <div aria-live="polite" aria-atomic="true">
            {status === "error" && serverMessage ? (
              <div
                ref={errorRef}
                tabIndex={-1}
                role="alert"
                className="flex items-start gap-3 border-y border-red-200 bg-red-50 px-4 py-4 text-sm leading-6 text-red-800"
              >
                <AlertCircle
                  size={18}
                  className="mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{serverMessage}</span>
              </div>
            ) : null}
          </div>

          <Button
            type="submit"
            size="lg"
            variant="primary"
            className="w-full focus-visible:outline-cobre-ink sm:w-auto"
            disabled={status === "loading"}
            aria-busy={status === "loading"}
          >
            {status === "loading" ? (
              <>
                <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                Enviando solicitação...
              </>
            ) : (
              submitLabel
            )}
          </Button>
        </div>
      </fieldset>
    </form>
  );
}
