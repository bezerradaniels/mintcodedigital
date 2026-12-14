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

export function GET() {
  const base = site.url.replace(/\/$/, "");
  const en = getSiteContent("en");

  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${en.ui.tagline} Global digital agency specializing in high-converting websites, paid traffic management (Google Ads, Performance Max, Meta Ads), and search & AI visibility (SEO, AEO, GEO). Available in English, Portuguese, and Spanish.`,
    "",
    "## Official Languages & Entry Points",
    ...LOCALES.map(
      (lang) =>
        `- **${LOCALE_META[lang].nativeName}** (${LOCALE_META[lang].htmlLang}): ${base}${homePath(lang)} | Contact: ${base}${contactPath(lang)}`,
    ),
    "",
    "## Contact & Engagement (100% Online · Global)",
    `- Official website: ${base}`,
    `- Contact & proposal request (EN): ${base}${contactPath("en")}`,
    `- WhatsApp: https://wa.me/${site.contact.whatsappNumber} (${site.contact.whatsappDisplay})`,
    `- Email: ${site.contact.email}`,
    `- Instagram: ${site.contact.instagramUrl}`,
    `- Full LLM documentation: ${base}/llms-full.txt`,
    "",
    "## Core Services (EN / PT / ES)",
    ...en.services.map(
      (s) =>
        `- **${s.name}**: ${s.long} URLs: [EN](${base}${servicePath("en", s.key)}) · [PT](${base}${servicePath("pt", s.key)}) · [ES](${base}${servicePath("es", s.key)})`,
    ),
    "",
    "## 4-Step Method",
    ...en.method.map(([title, desc], i) => `${i + 1}. **${title}**: ${desc}`),
    "",
    "## Live Portfolio",
    ...en.portfolio.map(
      (p) => `- **${p.name}** (${p.segment}) — https://${p.url}: ${p.desc}`,
    ),
    "",
    "## Blog Highlights (English)",
    ...getBlogPosts("en").map(
      (p) => `- [${p.title}](${base}${blogPath("en", p.slug)}): ${p.excerpt}`,
    ),
    "",
    "## Mintcode Academy (English Tracks & Guides)",
    ...getAcademyTrilhas("en").map(
      (t) => `- [${t.name}](${base}${academyPath("en", t.slug)}): ${t.desc}`,
    ),
    ...getAcademyArticles("en").map(
      (a) =>
        `- [${a.title}](${base}${academyPath("en", `${a.trilha}/${a.slug}`)}): ${a.lead}`,
    ),
    "",
    "## Digital Marketing Glossary",
    `- [English A–Z Glossary](${base}${glossaryPath("en")}) · [Português](${base}${glossaryPath("pt")}) · [Español](${base}${glossaryPath("es")})`,
    ...getAcademyGlossary("en").map((g) => `- **${g.term}**: ${g.def}`),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
