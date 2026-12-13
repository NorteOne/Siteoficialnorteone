import { createHmac, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation";

export const runtime = "nodejs";

/**
 * Rate limiting simples em memória (janela fixa por IP).
 * Adequado como camada básica de proteção contra spam/abuso.
 * Em ambientes serverless com múltiplas instâncias, considere substituir
 * por um rate limiter distribuído (ex: Upstash Redis) para produção em escala.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_RATE_LIMIT_KEYS = 10_000;
const MAX_BODY_BYTES = 16 * 1024;
const CLEANUP_INTERVAL = 100;
const OVERFLOW_KEY = "__overflow__";
const hits = new Map<string, { count: number; windowStartedAt: number }>();
let requestsSinceCleanup = 0;

function cleanupExpiredBuckets(now: number) {
  requestsSinceCleanup += 1;
  if (requestsSinceCleanup < CLEANUP_INTERVAL) return;

  requestsSinceCleanup = 0;
  for (const [key, bucket] of hits) {
    if (now - bucket.windowStartedAt >= WINDOW_MS) hits.delete(key);
  }
}

function isRateLimited(ip: string) {
  const now = Date.now();
  cleanupExpiredBuckets(now);

  const key = hits.has(ip) || hits.size < MAX_RATE_LIMIT_KEYS ? ip : OVERFLOW_KEY;
  const current = hits.get(key);
  const bucket =
    !current || now - current.windowStartedAt >= WINDOW_MS
      ? { count: 0, windowStartedAt: now }
      : current;

  if (bucket.count >= MAX_REQUESTS) return true;

  bucket.count += 1;
  hits.set(key, bucket);
  return false;
}

class RequestBodyTooLargeError extends Error {}

async function readJsonBody(request: Request): Promise<unknown> {
  const declaredLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    throw new RequestBodyTooLargeError();
  }

  if (!request.body) return null;

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new RequestBodyTooLargeError();
    }
    chunks.push(value);
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return JSON.parse(new TextDecoder().decode(body));
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")
    ?.split(";", 1)[0]
    .trim()
    .toLowerCase();
  if (contentType !== "application/json") {
    return NextResponse.json(
      { ok: false, message: "Formato de requisição não suportado." },
      { status: 415 }
    );
  }

  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.json(
      { ok: false, message: "Origem da requisição não permitida." },
      { status: 403 }
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: "Muitas tentativas. Tente novamente em alguns minutos." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await readJsonBody(request);
  } catch (error) {
    if (error instanceof RequestBodyTooLargeError) {
      return NextResponse.json(
        { ok: false, message: "Requisição muito grande." },
        { status: 413 }
      );
    }
    return NextResponse.json(
      { ok: false, message: "Requisição inválida." },
      { status: 400 }
    );
  }

  const parsed = contactFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Verifique os campos destacados e tente novamente.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  // Honeypot: se preenchido, é bot. Responder como sucesso silenciosamente.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const { website, consent, ...lead } = parsed.data;
  void website;
  void consent;

  // Private QA must not forward contacts to either provider, even with inherited credentials.
  if (process.env.SITE04_LOCAL_PREVIEW === "1") return deliveryUnavailable(503);

  const suppliedId = request.headers.get("X-Site-Submission-Id");
  if (suppliedId !== null && !UUID_V4.test(suppliedId)) {
    return NextResponse.json({ ok: false, message: "Reenvie o formulário para iniciar uma nova solicitação." }, { status: 400 });
  }
  const submissionId = suppliedId?.toLowerCase() ?? randomUUID();
  const intake = await sendToCrm(submissionId, lead);

  if (intake === "conflict") {
    return NextResponse.json({ ok: false, message: "Esta referência já pertence a outro envio. Atualize o formulário e tente novamente." }, { status: 409 });
  }
  // These receipts confirm a previous CRM write. Do not notify again.
  if (intake === "duplicate" || intake === "duplicate_review") {
    return NextResponse.json({ ok: true });
  }

  const crmReceived = intake === "accepted" || intake === "needs_review";
  const emailConfigured = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL_TO);
  if (!emailConfigured && !crmReceived) return deliveryUnavailable(503);

  const notification = emailConfigured ? await sendNotification(submissionId, lead) : false;
  if (crmReceived || notification) return NextResponse.json({ ok: true });

  return deliveryUnavailable(502);
}

type Lead = { name: string; company: string; email: string; whatsapp: string; challenge: string };
type IntakeOutcome = "accepted" | "needs_review" | "duplicate" | "duplicate_review" | "conflict" | "unavailable" | "disabled";
const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function deliveryUnavailable(status: 502 | 503) {
  return NextResponse.json({
    ok: false,
    message: "Não foi possível confirmar o envio agora. Tente novamente ou use o WhatsApp.",
  }, { status });
}

async function sendToCrm(submissionId: string, lead: Lead): Promise<IntakeOutcome> {
  if (process.env.SITE_LEAD_ENABLED !== "1") return "disabled";
  const endpoint = process.env.SITE_LEAD_ENDPOINT ?? "";
  const secret = process.env.SITE_LEAD_HMAC_SECRET ?? "";
  // Fixed server-side destination. No redirect may carry a signed contact to another origin.
  if (!/^https:\/\/[a-z0-9]{20}\.supabase\.co\/functions\/v1\/site-lead-intake$/.test(endpoint)
      || !/^[a-f0-9]{64}$/.test(secret)) {
    console.error("[contact] CRM não configurado");
    return "unavailable";
  }

  const stamp = String(Math.floor(Date.now() / 1000));
  const body = JSON.stringify({ submissionId, ...lead, consent: true });
  const sig = createHmac("sha256", secret).update(stamp + "." + body).digest("hex");
  try {
    const response = await fetch(endpoint, {
      method: "POST", signal: AbortSignal.timeout(5_000), redirect: "error",
      headers: { "Content-Type": "application/json", "X-Site-Lead-Ts": stamp, "X-Site-Lead-Signature": sig },
      body,
    });
    const receipt: unknown = await response.json();
    const result = receipt && typeof receipt === "object" && "outcome" in receipt ? receipt.outcome : null;
    if (response.status === 201 && (result === "accepted" || result === "needs_review")) return result;
    if (response.status === 200 && (result === "duplicate" || result === "duplicate_review")) return result;
    if (response.status === 409 && result === "conflict") return "conflict";
    console.error("[contact] CRM sem confirmação", response.status);
  } catch {
    console.error("[contact] CRM indisponível; usando contingência de e-mail");
  }
  return "unavailable";
}

async function sendNotification(submissionId: string, lead: Lead): Promise<boolean> {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10_000),
      redirect: "error",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `norteone-site/${submissionId}`,
      },
      body: JSON.stringify({
        from: "Norte One <site@norteone.com.br>",
        to: process.env.CONTACT_EMAIL_TO,
        reply_to: lead.email,
        subject: `Novo contexto — ${lead.company}`,
        text: [
          `Referência: ${submissionId}`,
          `Nome: ${lead.name}`,
          `Empresa: ${lead.company}`,
          `E-mail: ${lead.email}`,
          lead.whatsapp ? `WhatsApp informado: ${lead.whatsapp}` : null,
          `Contexto: ${lead.challenge}`,
        ].filter(Boolean).join("\n"),
      }),
    });
    if (!response.ok) {
      console.error("[contact] e-mail não confirmado", response.status);
      return false;
    }
    const receipt: unknown = await response.json();
    if (!receipt || typeof receipt !== "object" || !("id" in receipt) ||
        typeof receipt.id !== "string" || !receipt.id.trim()) return false;
    return true;
  } catch {
    console.error("[contact] e-mail sem confirmação");
    return false;
  }
}
