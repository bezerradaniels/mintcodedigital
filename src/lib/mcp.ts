import { site, getSiteContent } from "@/content/site";
import {
  LOCALES,
  DEFAULT_LOCALE,
  isLocale,
  homePath,
  servicePath,
  contactPath,
} from "./i18n";

const base = site.url.replace(/\/$/, "");

export const MCP_SERVER_INFO = {
  name: "digital.mintcode/site",
  title: "Mintcode",
  version: "1.0.0",
};

export const MCP_DESCRIPTION =
  "Read-only information about Mintcode, a digital agency for websites, paid traffic and SEO: services, contact channels and portfolio, in English, Portuguese and Spanish.";

// Newest first: the first entry is offered when a client asks for a version we don't know.
export const MCP_PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];

export const MCP_CAPABILITIES = { tools: {} };

const inputSchema = {
  type: "object",
  properties: {
    lang: {
      type: "string",
      enum: [...LOCALES],
      description: "Response language. Defaults to en.",
    },
  },
  additionalProperties: false,
};

const annotations = { readOnlyHint: true, openWorldHint: false };

export const MCP_TOOLS = [
  {
    name: "get_company_info",
    description: "Who Mintcode is and how to contact them (WhatsApp, email, Instagram, hours).",
    inputSchema,
    annotations,
  },
  {
    name: "list_services",
    description: "Services Mintcode offers, with what is included, FAQs and the page URL for each.",
    inputSchema,
    annotations,
  },
  {
    name: "list_portfolio",
    description: "Published websites Mintcode has built.",
    inputSchema,
    annotations,
  },
];

function callTool(name: string, args: Record<string, unknown>): unknown {
  const raw = typeof args.lang === "string" ? args.lang : null;
  const lang = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const { ui, services, portfolio } = getSiteContent(lang);

  switch (name) {
    case "get_company_info":
      return {
        name: site.name,
        description: ui.tagline,
        website: `${base}${homePath(lang)}`,
        contactPage: `${base}${contactPath(lang)}`,
        email: site.contact.email,
        whatsapp: site.contact.whatsappDisplay,
        instagram: site.contact.instagramUrl,
        availability: ui.availabilityValue,
        hours: ui.hours,
        languages: [...LOCALES],
      };
    case "list_services":
      return services.map((s) => ({
        name: s.name,
        description: s.long,
        url: `${base}${servicePath(lang, s.key)}`,
        included: s.included,
        faq: s.faq.map(([question, answer]) => ({ question, answer })),
      }));
    case "list_portfolio":
      return portfolio.map((p) => ({
        name: p.name,
        segment: p.segment,
        description: p.desc,
        url: `https://${p.url}`,
      }));
    default:
      return undefined;
  }
}

type Id = string | number | null;

const ok = (id: Id, result: unknown) => ({ jsonrpc: "2.0", id, result });
const fail = (id: Id, code: number, message: string) => ({
  jsonrpc: "2.0",
  id,
  error: { code, message },
});

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** Handles one JSON-RPC message. Returns null when no response is owed (notifications). */
export function handleMcpMessage(message: unknown): object | null {
  if (!isObject(message) || message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return fail(null, -32600, "Invalid Request");
  }
  if (!("id" in message)) return null;

  const id = message.id as Id;
  const params = isObject(message.params) ? message.params : {};

  switch (message.method) {
    case "initialize": {
      const asked = params.protocolVersion;
      return ok(id, {
        protocolVersion:
          typeof asked === "string" && MCP_PROTOCOL_VERSIONS.includes(asked)
            ? asked
            : MCP_PROTOCOL_VERSIONS[0],
        capabilities: MCP_CAPABILITIES,
        serverInfo: MCP_SERVER_INFO,
      });
    }
    case "ping":
      return ok(id, {});
    case "tools/list":
      return ok(id, { tools: MCP_TOOLS });
    case "tools/call": {
      const name = typeof params.name === "string" ? params.name : "";
      const result = callTool(name, isObject(params.arguments) ? params.arguments : {});
      if (result === undefined) return fail(id, -32602, "Unknown tool");
      return ok(id, {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      });
    }
    default:
      return fail(id, -32601, "Method not found");
  }
}
