import { site, getSiteContent } from "@/content/site";
import {
  LOCALES,
  isLocale,
  homePath,
  servicePath,
  contactPath,
  blogPath,
  academyPath,
  type Locale,
} from "@/lib/i18n";

// Markdown representation of the homepage. Served directly at /md/{lang}, and
// by content negotiation (Accept: text/markdown) at / and /{lang} via proxy.ts.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

function render(lang: Locale): string {
  const base = site.url.replace(/\/$/, "");
  const { ui, services, method, differentials, portfolio } = getSiteContent(lang);
  const h = ui.home;
  const lines = [
    `# ${h.seoTitle}`,
    "",
    `> ${h.seoDescription}`,
    "",
    h.heroH1.map((s) => s.text + (s.after ?? "")).join(""),
    "",
    h.heroSub,
    "",
    `## ${h.servicesH2.join("")}`,
    "",
    h.servicesLead,
    "",
    ...services.flatMap((s) => [
      `### [${s.name}](${base}${servicePath(lang, s.key)})`,
      "",
      s.short,
      "",
      ...s.bullets.map((b) => `- ${b}`),
      "",
    ]),
    `## ${h.methodH2.join("")}`,
    "",
    ...method.map(([title, desc], i) => `${i + 1}. **${title}**: ${desc}`),
    "",
    `## ${h.differentialsH2.join("")}`,
    "",
    h.differentialsLead,
    "",
    ...differentials.flatMap((d) => [
      `### ${d.name}`,
      "",
      d.short,
      "",
      ...d.bullets.map(([, text]) => `- ${text}`),
      "",
    ]),
    `## ${h.portfolioH2.join("")}`,
    "",
    h.portfolioLead,
    "",
    ...portfolio.map((p) => `- [${p.name}](https://${p.url}) (${p.segment}): ${p.desc}`),
    "",
    `## ${ui.footer.contactTitle}`,
    "",
    h.contactLead,
    "",
    `- [${ui.footer.contactTitle}](${base}${contactPath(lang)})`,
    `- [WhatsApp](https://wa.me/${site.contact.whatsappNumber}): ${site.contact.whatsappDisplay}`,
    `- ${ui.footer.emailLabel}: ${site.contact.email}`,
    `- [Instagram](${site.contact.instagramUrl})`,
    `- ${ui.availabilityLabel}: ${ui.availabilityValue} (${ui.hours})`,
    "",
    "---",
    "",
    `[${ui.footer.blogLabel}](${base}${blogPath(lang)}) · [${ui.footer.academyLabel}](${base}${academyPath(lang)}) · [llms.txt](${base}/llms.txt) · [llms-full.txt](${base}/llms-full.txt)`,
    "",
  ];
  return lines.join("\n");
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lang: string }> },
) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });

  const base = site.url.replace(/\/$/, "");
  return new Response(render(lang), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Language": lang,
      "X-Robots-Tag": "noindex",
      Link: `<${base}${homePath(lang)}>; rel="canonical"`,
    },
  });
}
