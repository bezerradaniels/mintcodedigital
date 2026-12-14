import { NextResponse } from "next/server";
import { site, getSiteContent } from "@/content/site";
import { getBlogPosts } from "@/content/blog";
import {
  getAcademyTrilhas,
  getAcademyArticles,
  getAcademyGlossary,
} from "@/content/academy";
import {
  LOCALES,
  LOCALE_META,
  homePath,
  servicePath,
  contactPath,
  blogPath,
  academyPath,
  glossaryPath,
} from "@/lib/i18n";

export const dynamic = "force-static";

function stripHtml(html: string): string {
  return html
    .replace(/<h2[^>]*>(.*?)<\/h2>/gi, "\n### $1\n")
    .replace(/<li>(.*?)<\/li>/gi, "- $1\n")
    .replace(/<blockquote>(.*?)<\/blockquote>/gi, "\n> $1\n")
    .replace(/<p>(.*?)<\/p>/gi, "$1\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function GET() {
  const base = site.url.replace(/\/$/, "");
  const en = getSiteContent("en");

  const sections: string[] = [
    `# ${site.name} — Complete Multilingual Documentation (LLMs & AI Agents)`,
    "",
    `> ${en.ui.tagline}`,
    "",
    "## 1. About Mintcode",
    "Mintcode is a 100% online global digital agency focused on measurable growth: fast, conversion-oriented websites, paid traffic campaigns on Google Ads and Meta Ads optimized for real leads and sales, and organic visibility across search engines and AI assistants (SEO, AEO, and GEO). Available in English (/en), Portuguese (/pt), and Spanish (/es).",
    "",
    "### Official Channels",
    `- Website: ${base}`,
    ...LOCALES.map(
      (lang) =>
        `- ${LOCALE_META[lang].nativeName}: ${base}${homePath(lang)} | Contact: ${base}${contactPath(lang)}`,
    ),
    `- WhatsApp: https://wa.me/${site.contact.whatsappNumber} (${site.contact.whatsappDisplay})`,
    `- Email: ${site.contact.email}`,
    `- Instagram: ${site.contact.instagramUrl}`,
    "",
    "## 2. Services by Language",
    ...LOCALES.flatMap((lang) => {
      const content = getSiteContent(lang);
      return [
        `### ${LOCALE_META[lang].nativeName} (${LOCALE_META[lang].htmlLang})`,
        ...content.services.flatMap((s) => [
          `#### ${s.n}. ${s.name} (${base}${servicePath(lang, s.key)})`,
          s.long,
          "",
          "**Included:**",
          ...s.included.map((item) => `- ${item}`),
          "",
          `**${s.typesTitle}:**`,
          ...s.types.map(([t, d]) => `- **${t}**: ${d}`),
          "",
          "**FAQ:**",
          ...s.faq.map(([q, a]) => `- **${q}**\n  ${a}`),
          "",
        ]),
      ];
    }),
    "## 3. 4-Step Method (English)",
    ...en.method.map(([t, d], i) => `${i + 1}. **${t}**: ${d}`),
    "",
    "## 4. Published Portfolio",
    ...en.portfolio.map(
      (p) =>
        `- **${p.name}** (${p.segment}) — https://${p.url}\n  ${p.desc} (${p.tags.join(", ")})`,
    ),
    "",
    "## 5. Blog Articles (English, Portuguese, Spanish)",
    ...LOCALES.flatMap((lang) => [
      `### Blog — ${LOCALE_META[lang].nativeName}`,
      ...getBlogPosts(lang).flatMap((p) => [
        `#### ${p.title}`,
        `URL: ${base}${blogPath(lang, p.slug)} | Date: ${p.date} | Read: ${p.minutes} min`,
        `Summary: ${p.excerpt}`,
        "",
        stripHtml(p.body),
        "",
      ]),
    ]),
    "## 6. Mintcode Academy (English Guides & Formulas)",
    ...getAcademyTrilhas("en").map(
      (t) => `- **${t.name}** (${base}${academyPath("en", t.slug)}): ${t.desc}`,
    ),
    "",
    ...getAcademyArticles("en").flatMap((a) => [
      `### ${a.title} (${base}${academyPath("en", `${a.trilha}/${a.slug}`)})`,
      `Level: ${a.level} | Read: ${a.minutes} min`,
      `Summary: ${a.summary.join(" ")}`,
      a.formula ? `Formula: ${a.formula[1]}` : "",
      "",
      stripHtml(a.body.replace("{{formula}}", "")),
      "",
    ]),
    "## 7. Digital Marketing Glossary A–Z (English)",
    `URL: ${base}${glossaryPath("en")} (PT: ${base}${glossaryPath("pt")}, ES: ${base}${glossaryPath("es")})`,
    ...getAcademyGlossary("en").map((g) => `- **${g.term}**: ${g.def}`),
    "",
  ];

  return new NextResponse(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
