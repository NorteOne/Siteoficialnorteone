// Closed vocabulary. Do not admit arbitrary tags, URLs or field values.
export const commercialCampaigns = [
  { path: "/", source: "instagram", medium: "social", campaign: "sempre_ativo", content: "bio_institucional" },
  { path: "/", source: "instagram", medium: "social", campaign: "sempre_ativo", content: "bio_fundador" },
  { path: "/contato", source: "prospeccao", medium: "offline", campaign: "sempre_ativo", content: "qr_visita" },
  { path: "/", source: "google", medium: "organic", campaign: "sempre_ativo", content: "perfil_empresa" },
  { path: "/contato", source: "whatsapp", medium: "mensagem", campaign: "sempre_ativo", content: "conversa_comercial" },
  { path: "/na-pratica", source: "norte_one", medium: "campanha", campaign: "validacao", content: "variacao_a" },
] as const;

const terms = ["retrabalho", "margem", "processos"] as const;
const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
type Attribution = Readonly<{
  utm_source: (typeof commercialCampaigns)[number]["source"];
  utm_medium: (typeof commercialCampaigns)[number]["medium"];
  utm_campaign: (typeof commercialCampaigns)[number]["campaign"];
  utm_content: (typeof commercialCampaigns)[number]["content"];
  utm_term?: (typeof terms)[number];
}>;

export function readAttribution(search: string): Attribution | undefined {
  if (search.length > 2048) return;
  const query = new URLSearchParams(search);
  const [source, medium, campaign, content, term] = utm.map((key) => {
    const entries = query.getAll(key);
    if (entries.length === 0) return undefined;
    const value = entries[0];
    return entries.length === 1 && /^[a-z0-9_]{1,32}$/.test(value) ? value : null;
  });
  const entry = commercialCampaigns.find((item) =>
    item.source === source && item.medium === medium &&
    item.campaign === campaign && item.content === content
  );
  if (!entry) return;
  const safeTerm = terms.find((value) => value === term);
  return {
    utm_source: entry.source,
    utm_medium: entry.medium,
    utm_campaign: entry.campaign,
    utm_content: entry.content,
    ...(safeTerm ? { utm_term: safeTerm } : {}),
  };
}

const routes = [
  "/", "/contato", "/na-pratica", "/como-trabalhamos", "/sobre", "/solucoes",
  "/segmentos", "/politica-de-privacidade", "/solucoes/automacao-de-processos",
  "/solucoes/integracoes", "/solucoes/solucoes-sob-medida",
] as const;
const placements = ["hero", "header", "footer", "floating", "main"] as const;
const errors = ["validation", "rate_limited", "server_rejected", "unconfirmed"] as const;
const calculationModes = ["manual", "example"] as const;

const eventSchema = {
  page_view: null,
  contact_cta_click: placements,
  whatsapp_click: placements,
  email_click: placements,
  contact_form_start: null,
  contact_form_submit_attempt: null,
  contact_form_accepted: null,
  contact_form_error: errors,
  calculator_start: null,
  calculator_example_used: null,
  calculator_result_view: calculationModes,
  calculator_contact_click: null,
} as const;

type EventName = keyof typeof eventSchema;
type TrackArgs = { [K in EventName]: (typeof eventSchema)[K] extends readonly string[]
  ? [name: K, detail: (typeof eventSchema)[K][number]] : [name: K] }[EventName];

export const QA_EVENT = "norteone:commercial-qa";
export function isLocalPreview(host: string) {
  return host === "127.0.0.1" || host === "localhost" || host === "[::1]";
}

// Kept only in this document's JS memory; never put in storage/history/links.
let initialAttribution: Attribution | undefined;
let initialContactBio: Readonly<{ source: "instagram"; campaign: "bio" }> | undefined;
let initialized = false;
let lastPage: string | undefined;

export function toCommercialEvent(
  name: unknown,
  path: unknown,
  landingSearch: string,
  detail?: unknown,
) {
  if (typeof name !== "string" || !Object.hasOwn(eventSchema, name)) return;
  const eventName = name as EventName;
  const allowed: readonly string[] | null = eventSchema[eventName];
  if (allowed ? typeof detail !== "string" || !allowed.includes(detail) : detail !== undefined) return;
  const page = routes.find((route) => route === path) ?? "other";
  return {
    event: eventName,
    page,
    ...(allowed ? { [eventName === "contact_form_error" ? "reason" :
      eventName === "calculator_result_view" ? "mode" : "placement"]: detail } : {}),
    ...readAttribution(landingSearch),
  };
}

export function trackCommercial(...args: TrackArgs) {
  if (typeof window === "undefined" || !isLocalPreview(window.location.hostname)) return;
  const [name, detail] = args;
  const path = window.location.pathname;
  const safe = toCommercialEvent(name, path, "", detail);
  if (!safe || (name === "page_view" && safe.page === lastPage)) return;
  if (!initialized) {
    const search = window.location.search;
    initialAttribution = readAttribution(search);
    if (path === "/contato" && search.length <= 2048) {
      const params = new URLSearchParams(search);
      const matches = (key: string, value: string) =>
        params.getAll(key).length === 1 && params.get(key) === value;
      if (matches("utm_source", "instagram") && matches("utm_medium", "organic_social") &&
          matches("utm_campaign", "bio") && !params.has("utm_content")) {
        initialContactBio = { source: "instagram", campaign: "bio" };
      }
    }
    initialized = true;
  }
  if (name === "page_view") lastPage = safe.page;
  // Only a synchronous local QA signal. No buffer, API, SDK, logs, or transport.
  window.dispatchEvent(new CustomEvent(QA_EVENT, {
    detail: Object.freeze({ ...safe, ...initialAttribution, ...(path === "/contato" ? initialContactBio : undefined) }),
  }));
}

const routeRoot = "/solucoes";
const detail = {
  software: "/solucoes/solucoes-sob-medida",
  automation: "/solucoes/automacao-de-processos",
  integration: "/solucoes/integracoes",
} as const;
const fronts = ["software", "ia", "automation", "commercial", "integration", "data", "strategy"] as const;
const scenarios = ["propostas", "aprovacoes", "atendimento", "pedidos"] as const;

export function toSolutionEvent(path: string, kind: unknown, subject: unknown, placement?: unknown) {
  if (path !== routeRoot && !Object.values(detail).some(value => value === path)) return;
  const front = fronts.find(item => item === subject);
  if (kind === "contact") {
    const allowed = front ?? (subject === "general" ? "general" : undefined);
    if (!allowed || (placement !== "hero" && placement !== "main")) return;
    return { event: "whatsapp_click", page: path, placement, solution_id: allowed } as const;
  }
  if (path !== routeRoot) return;
  if (kind === "front" && front) return { event: "solution_front_expand", page: path, solution_id: front } as const;
  if (kind === "scenario") {
    const scenario = scenarios.find(item => item === subject);
    if (scenario) return { event: "solution_scenario_expand", page: path, scenario_id: scenario } as const;
  }
  if (kind === "link" && (subject === "calculator" || subject === "software" || subject === "automation" || subject === "integration")) {
    return { event: "solution_resource_click", page: path, resource_id: subject } as const;
  }
}

/** Scoped to existing loopback QA only; no storage, SDK or transport. */
export function trackSolution(kind: unknown, subject: unknown, placement?: unknown) {
  if (typeof window === "undefined" || !isLocalPreview(window.location.hostname)) return;
  const detail = toSolutionEvent(window.location.pathname, kind, subject, placement);
  if (!detail) return;
  window.dispatchEvent(new CustomEvent(QA_EVENT, {
    detail: Object.freeze({ ...detail, ...(initialAttribution ?? readAttribution(window.location.search)) }),
  }));
}
