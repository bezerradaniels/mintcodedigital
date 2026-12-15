import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { isValidLeadEmail } from "@/lib/email";

type Locale = "en" | "pt" | "es";

const DEFAULT_TO = "daniel.ddsb@gmail.com";
const DEFAULT_FROM = "Mintcode <hola@mintcode.digital>";
const MIN_SECONDS = 3;
const IP_INTERVAL_MS = 20_000;
const IP_PER_HOUR = 10;
// Caps for the whole form. The per-IP limit relies on x-forwarded-for, which the
// client can forge, so these are what bounds inbox flooding and Resend usage.
const GLOBAL_PER_HOUR = 20;
const GLOBAL_PER_DAY = 60;
const HOUR_MS = 3_600_000;
const DAY_MS = 24 * HOUR_MS;
const TOKEN_MAX_AGE_MS = DAY_MS;

const ipLog = new Map<string, number[]>();
let globalLog: number[] = [];
// Tokens that already produced (or are producing) an email, with their expiry.
const usedTokens = new Map<string, number>();

interface RouteCopy {
  htmlLang: string;
  dateLocale: string;
  invalidPayload: string;
  invalidFields: string;
  notConfigured: string;
  rateLimited: string;
  sendFailed: string;
  newLeadTitle: string;
  newLeadHeader: string;
  emailSubjectPrefix: string;
  emailLabel: string;
  whatsappLabel: string;
  interestLabel: string;
  languageLabel: string;
  messageLabel: string;
  replyByEmail: string;
  waGreeting: (firstName: string) => string;
  mailtoSubject: string;
  plainTitle: string;
  plainName: string;
  plainCompany: string;
  plainPage: string;
  plainOrigin: string;
  plainReceivedAt: string;
}

const COPY: Record<Locale, RouteCopy> = {
  en: {
    htmlLang: "en",
    dateLocale: "en-US",
    invalidPayload: "Invalid request data.",
    invalidFields: "Please check the highlighted fields and try again.",
    notConfigured: "Email service is not configured.",
    rateLimited: "Too many submissions in a short time. Please wait a few minutes and try again.",
    sendFailed: "Unable to send your request right now. Please try again shortly.",
    newLeadTitle: "New lead",
    newLeadHeader: "New lead",
    emailSubjectPrefix: "New lead",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    interestLabel: "Interest",
    languageLabel: "Language",
    messageLabel: "Message",
    replyByEmail: "Reply by email",
    waGreeting: (firstName) =>
      `Hi ${firstName}! This is Mintcode. We received your inquiry from our website.`,
    mailtoSubject: "Your meeting with Mintcode",
    plainTitle: "New contact inquiry",
    plainName: "Name",
    plainCompany: "Company",
    plainPage: "Page",
    plainOrigin: "Source (UTM)",
    plainReceivedAt: "Received at",
  },
  pt: {
    htmlLang: "pt-BR",
    dateLocale: "pt-BR",
    invalidPayload: "Dados inválidos.",
    invalidFields: "Confira os dados informados e tente novamente.",
    notConfigured: "Serviço de e-mail não configurado.",
    rateLimited: "Recebemos vários envios seguidos. Aguarde alguns minutos e tente novamente.",
    sendFailed: "Não foi possível enviar agora. Tente novamente em instantes.",
    newLeadTitle: "Novo lead",
    newLeadHeader: "Novo lead",
    emailSubjectPrefix: "Novo pedido",
    emailLabel: "E-mail",
    whatsappLabel: "WhatsApp",
    interestLabel: "Interesse",
    languageLabel: "Idioma",
    messageLabel: "Mensagem",
    replyByEmail: "Responder por e-mail",
    waGreeting: (firstName) =>
      `Olá, ${firstName}! Aqui é da Mintcode. Recebemos seu contato pelo site.`,
    mailtoSubject: "Sua reunião com a Mintcode",
    plainTitle: "Novo pedido de contato",
    plainName: "Nome",
    plainCompany: "Empresa",
    plainPage: "Página",
    plainOrigin: "Origem (UTM)",
    plainReceivedAt: "Recebido em",
  },
  es: {
    htmlLang: "es",
    dateLocale: "es-419",
    invalidPayload: "Datos inválidos.",
    invalidFields: "Revisa los datos ingresados e inténtalo de nuevo.",
    notConfigured: "Servicio de e-mail no configurado.",
    rateLimited: "Recibimos varios envíos seguidos. Espera unos minutos e inténtalo de nuevo.",
    sendFailed: "No fue posible enviar ahora. Inténtalo nuevamente en unos instantes.",
    newLeadTitle: "Nuevo lead",
    newLeadHeader: "Nuevo lead",
    emailSubjectPrefix: "Nuevo pedido",
    emailLabel: "E-mail",
    whatsappLabel: "WhatsApp",
    interestLabel: "Interés",
    languageLabel: "Idioma",
    messageLabel: "Mensaje",
    replyByEmail: "Responder por e-mail",
    waGreeting: (firstName) =>
      `¡Hola, ${firstName}! Te escribimos de Mintcode. Recibimos tu solicitud por el sitio.`,
    mailtoSubject: "Tu reunión con Mintcode",
    plainTitle: "Nuevo pedido de contacto",
    plainName: "Nombre",
    plainCompany: "Empresa",
    plainPage: "Página",
    plainOrigin: "Origen (UTM)",
    plainReceivedAt: "Recibido el",
  },
};

function resolveLocale(langInput: unknown, pageUrl: string): Locale {
  if (typeof langInput === "string") {
    const normalized = langInput.trim().toLowerCase().slice(0, 2);
    if (normalized === "pt" || normalized === "es" || normalized === "en") {
      return normalized;
    }
  }
  if (/\/pt(\/|$)/i.test(pageUrl)) return "pt";
  if (/\/es(\/|$)/i.test(pageUrl)) return "es";
  return "en";
}

function cleanEnv(val: string | undefined): string {
  return (val ?? "").trim().replace(/^["']|["']$/g, "");
}

function text(val: unknown, max: number): string {
  const s = typeof val === "string" ? val.trim() : "";
  return s.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "").slice(0, max);
}

function oneLine(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

function h(s: string): string {
  return s.replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c] ?? c,
  );
}

function isValidInternationalPhone(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || !/^\+?[\d\s().-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D+/g, "");
  return digits.length >= 8 && digits.length <= 15 && !/^(\d)\1+$/.test(digits);
}

function sendAllowed(ip: string): boolean {
  const now = Date.now();
  globalLog = globalLog.filter((t) => now - t < DAY_MS);
  const lastHour = globalLog.filter((t) => now - t < HOUR_MS).length;
  if (globalLog.length >= GLOBAL_PER_DAY || lastHour >= GLOBAL_PER_HOUR) {
    return false;
  }

  for (const [key, times] of ipLog) {
    if (times.every((t) => now - t >= HOUR_MS)) ipLog.delete(key);
  }
  const prev = (ipLog.get(ip) ?? []).filter((t) => now - t < HOUR_MS);
  const ok =
    prev.length < IP_PER_HOUR &&
    (prev.length === 0 || now - Math.max(...prev) >= IP_INTERVAL_MS);
  if (ok) {
    prev.push(now);
    ipLog.set(ip, prev);
    globalLog.push(now);
  }
  return ok;
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret)
    .update(`send-lead-form-token:${payload}`)
    .digest("base64url");
}

function createToken(secret: string): string {
  const payload = `${Date.now()}.${randomBytes(12).toString("base64url")}`;
  return `${payload}.${sign(payload, secret)}`;
}

/** Age of a valid, unexpired, unused token in ms; null otherwise. */
function tokenAge(token: string, secret: string): number | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const expected = Buffer.from(sign(`${parts[0]}.${parts[1]}`, secret));
  const given = Buffer.from(parts[2]);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return null;
  }
  const now = Date.now();
  for (const [t, expiry] of usedTokens) {
    if (expiry <= now) usedTokens.delete(t);
  }
  const age = now - Number(parts[0]);
  if (!Number.isFinite(age) || age < 0 || age >= TOKEN_MAX_AGE_MS) return null;
  return usedTokens.has(token) ? null : age;
}

/** Issues the signed timestamp the form sends back, so fill time is measured server-side. */
export function GET() {
  const apiKey = cleanEnv(process.env.RESEND_API_KEY);
  const headers = { "Cache-Control": "no-store" };
  if (!apiKey.startsWith("re_")) {
    return NextResponse.json({ ok: false }, { status: 503, headers });
  }
  return NextResponse.json({ ok: true, token: createToken(apiKey) }, { headers });
}

function renderEmailHtml(vars: {
  copy: RouteCopy;
  preheader: string;
  nome: string;
  empresa: string;
  when: string;
  mensagem: string;
  waLink: string;
  mailto: string;
  pageUrl: string;
  utm: string;
  rows: [string, string][];
}): string {
  const { copy } = vars;
  const rowsHtml = vars.rows
    .map(
      ([label, value]) => `<tr>
      <td valign="top" width="110" style="padding:10px 12px 10px 0;border-bottom:1px solid #ECEEF2;font-size:12px;line-height:1.5;font-weight:500;color:#6B7280;">${h(label)}</td>
      <td valign="top" style="padding:10px 0;border-bottom:1px solid #ECEEF2;font-size:14px;line-height:1.5;color:#111827;word-break:break-word;">${value}</td>
    </tr>`,
    )
    .join("");

  const font =
    "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

  return `<!doctype html>
<html lang="${h(copy.htmlLang)}" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h(copy.newLeadTitle)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F8F9FB;-webkit-text-size-adjust:100%;font-family:${font};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;mso-hide:all;">${h(vars.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F8F9FB" style="background-color:#F8F9FB;">
<tr><td align="center" style="padding:36px 16px;">
  <table role="presentation" width="540" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:540px;">
    <tr><td style="padding:0 4px 16px;font-family:${font};font-size:14px;font-weight:600;letter-spacing:-0.01em;color:#111827;">
      Mintcode <span style="color:#9CA3AF;font-weight:400;">&middot; ${h(copy.newLeadHeader)}</span>
    </td></tr>
    <tr><td bgcolor="#FFFFFF" style="background-color:#FFFFFF;border:1px solid #E5E7EB;border-radius:12px;padding:28px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-family:${font};">
        <tr><td style="padding-bottom:18px;">
          <div style="font-size:22px;line-height:1.25;font-weight:600;letter-spacing:-0.02em;color:#111827;">${h(vars.nome)}</div>
          ${vars.empresa ? `<div style="padding-top:4px;font-size:14px;line-height:1.4;color:#6B7280;">${h(vars.empresa)}</div>` : ""}
        </td></tr>
        <tr><td>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #ECEEF2;font-family:${font};">
            ${rowsHtml}
          </table>
        </td></tr>
        ${
          vars.mensagem
            ? `<tr><td style="padding-top:18px;">
          <div style="font-size:12px;line-height:1.5;font-weight:500;color:#6B7280;padding-bottom:6px;">${h(copy.messageLabel)}</div>
          <div style="border-left:2px solid #D1D5DB;padding:2px 0 2px 12px;font-size:14px;line-height:1.6;color:#374151;word-break:break-word;">${h(vars.mensagem).replace(/\n/g, "<br>")}</div>
        </td></tr>`
            : ""
        }
        <tr><td style="padding-top:24px;">
          ${
            vars.waLink
              ? `<a href="${h(vars.waLink)}" style="display:inline-block;margin:0 8px 8px 0;background-color:#111827;color:#FFFFFF;text-decoration:none;font-size:13px;line-height:1;font-weight:500;padding:11px 18px;border-radius:8px;white-space:nowrap;">WhatsApp &rarr;</a>`
              : ""
          }
          <a href="${h(vars.mailto)}" style="display:inline-block;margin:0 8px 8px 0;background-color:#FFFFFF;color:#111827;border:1px solid #D1D5DB;text-decoration:none;font-size:13px;line-height:1;font-weight:500;padding:10px 16px;border-radius:8px;white-space:nowrap;">${h(copy.replyByEmail)}</a>
        </td></tr>
      </table>
    </td></tr>
    <tr><td style="padding:16px 4px 0;font-family:${font};font-size:12px;line-height:1.6;color:#9CA3AF;">
      ${h(vars.when)}${vars.pageUrl ? ` &middot; ${h(vars.pageUrl)}` : ""}${vars.utm ? `<br>${h(vars.utm)}` : ""}
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}

export async function POST(req: NextRequest) {
  let input: Record<string, unknown>;
  try {
    input = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, message: COPY.en.invalidPayload },
      { status: 400 },
    );
  }

  const pageUrl = text(input.page_url, 300);
  const lang = resolveLocale(input.lang, pageUrl);
  const copy = COPY[lang];

  const nome = text(input.nome, 100);
  const empresa = text(input.empresa, 120);
  const email = text(input.email, 160);
  const whatsapp = text(input.whatsapp, 30);
  const mensagem = text(input.mensagem, 2000);
  const servicosIn = Array.isArray(input.servicos) ? input.servicos : [];
  const servicos = servicosIn
    .slice(0, 6)
    .map((s) => oneLine(text(s, 60)))
    .filter(Boolean)
    .join(", ");

  const validPhone = isValidInternationalPhone(whatsapp);
  const validEmail = isValidLeadEmail(email);

  if (nome.length < 2 || !validEmail || !validPhone || !servicos) {
    return NextResponse.json(
      { ok: false, message: copy.invalidFields },
      { status: 422 },
    );
  }

  // Anti-spam: a filled honeypot field receives silent success.
  if (text(input.website, 10) !== "") {
    return NextResponse.json({ ok: true, lang });
  }

  const apiKey = cleanEnv(process.env.RESEND_API_KEY);
  if (!apiKey.startsWith("re_")) {
    return NextResponse.json(
      { ok: false, message: copy.notConfigured },
      { status: 503 },
    );
  }

  const token = text(input.token, 200);
  const age = tokenAge(token, apiKey);
  if (age === null) {
    return NextResponse.json(
      { ok: false, message: copy.sendFailed, code: "token_invalid" },
      { status: 409 },
    );
  }
  // Too-fast submission also receives silent success.
  if (age < MIN_SECONDS * 1000) {
    return NextResponse.json({ ok: true, lang });
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!sendAllowed(ip)) {
    return NextResponse.json(
      { ok: false, message: copy.rateLimited },
      { status: 429 },
    );
  }

  const utmParts: string[] = [];
  for (const k of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
  ]) {
    const v = text(input[k], 120);
    if (v) utmParts.push(`${k}=${v}`);
  }
  const utm = utmParts.join(" · ");
  const when = new Intl.DateTimeFormat(copy.dateLocale, {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date()) + " UTC";

  const digits = whatsapp.replace(/\D+/g, "");
  const displayPhone = whatsapp.startsWith("+") ? whatsapp : `+${whatsapp}`;
  const firstName = oneLine(nome).split(" ")[0];
  const waLink = digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent(copy.waGreeting(firstName))}`
    : "";
  const mailto = `mailto:${email}?subject=${encodeURIComponent(copy.mailtoSubject)}`;

  const link = (href: string, label: string) =>
    `<a href="${h(href)}" style="color:#0B0D12;text-decoration:underline">${h(label)}</a>`;

  const html = renderEmailHtml({
    copy,
    preheader: `${empresa ? `${nome} · ${empresa}` : nome} · ${servicos}`,
    nome,
    empresa,
    when,
    mensagem,
    waLink,
    mailto,
    pageUrl,
    utm,
    rows: [
      [copy.emailLabel, link(`mailto:${email}`, email)],
      [copy.whatsappLabel, waLink ? link(waLink, displayPhone) : h(displayPhone)],
      [copy.interestLabel, h(servicos)],
      [copy.languageLabel, h(lang.toUpperCase())],
    ],
  });

  const plainLines = [
    copy.plainTitle,
    "",
    `${copy.plainName}: ${nome}`,
    empresa ? `${copy.plainCompany}: ${empresa}` : "",
    `${copy.emailLabel}: ${email}`,
    `${copy.whatsappLabel}: ${displayPhone}`,
    `${copy.interestLabel}: ${servicos}`,
    `${copy.languageLabel}: ${lang.toUpperCase()}`,
    mensagem ? `${copy.messageLabel}: ${mensagem}` : "",
    pageUrl ? `${copy.plainPage}: ${pageUrl}` : "",
    utm ? `${copy.plainOrigin}: ${utm}` : "",
    `${copy.plainReceivedAt}: ${when}`,
  ].filter(Boolean);

  // Reserved before the request so parallel posts cannot reuse it; released on failure.
  usedTokens.set(token, Date.now() + TOKEN_MAX_AGE_MS);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: cleanEnv(process.env.LEAD_FROM_EMAIL) || DEFAULT_FROM,
        to: [cleanEnv(process.env.LEAD_TO_EMAIL) || DEFAULT_TO],
        reply_to: email,
        subject: `${copy.emailSubjectPrefix}: ${oneLine(nome)}${empresa ? ` (${oneLine(empresa)})` : ""} [${lang.toUpperCase()}]`,
        html,
        text: plainLines.join("\n"),
      }),
    });
    if (!res.ok) {
      usedTokens.delete(token);
      const errBody = await res.text().catch(() => "");
      console.error("[send-lead] Resend error:", res.status, errBody);
      return NextResponse.json(
        {
          ok: false,
          message: copy.sendFailed,
          code: `resend_${res.status}`,
        },
        { status: 502 },
      );
    }
  } catch (err) {
    usedTokens.delete(token);
    console.error("[send-lead] Fetch error:", err);
    return NextResponse.json(
      {
        ok: false,
        message: copy.sendFailed,
        code: "fetch_error",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, lang });
}
