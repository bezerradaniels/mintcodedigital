import { site } from "@/content/site";

// A route handler instead of `robots.ts`: MetadataRoute.Robots has no field for
// the Content-Signal directive (https://contentsignals.org).
export const dynamic = "force-static";

const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=no";

const AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Googlebot",
  "Bingbot",
  "Applebot-Extended",
  "Meta-ExternalAgent",
];

const DISALLOW = ["/api/", "/en/thank-you", "/pt/obrigado", "/es/gracias"];

function group(userAgents: string[], allow: string[]): string[] {
  return [
    ...userAgents.map((ua) => `User-Agent: ${ua}`),
    `Content-Signal: ${CONTENT_SIGNAL}`,
    ...allow.map((path) => `Allow: ${path}`),
    ...DISALLOW.map((path) => `Disallow: ${path}`),
    "",
  ];
}

export function GET() {
  const base = site.url.replace(/\/$/, "");
  const body = [
    ...group(["*"], ["/"]),
    ...group(AGENTS, ["/", "/llms.txt", "/llms-full.txt"]),
    `Host: ${base}`,
    `Sitemap: ${base}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
