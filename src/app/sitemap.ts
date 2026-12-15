import type { MetadataRoute } from "next";
import { site, getServices } from "@/content/site";
import { getBlogPosts } from "@/content/blog";
import { getAcademyTrilhas, getAcademyArticles } from "@/content/academy";
import {
  LOCALES,
  homePath,
  servicesPath,
  servicePath,
  contactPath,
  companyPath,
  blogPath,
  academyPath,
  glossaryPath,
} from "@/lib/i18n";
import { getLocalizedAlternates } from "@/lib/components";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const lastMod = "2026-12-14";

  const makeEntry = (
    path: string,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number,
    lastModified = lastMod,
  ): MetadataRoute.Sitemap[number] => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency,
    priority,
    alternates: {
      languages: getLocalizedAlternates(path).languages,
    },
  });

  const entries: MetadataRoute.Sitemap = [];

  for (const lang of LOCALES) {
    entries.push(makeEntry(homePath(lang), "weekly", 1.0));
    entries.push(makeEntry(servicesPath(lang), "weekly", 0.9));

    for (const s of getServices(lang)) {
      entries.push(makeEntry(servicePath(lang, s.key), "weekly", 0.9));
    }

    entries.push(makeEntry(contactPath(lang), "monthly", 0.8));
    entries.push(makeEntry(companyPath(lang, "about"), "monthly", 0.6));
    entries.push(makeEntry(companyPath(lang, "terms"), "yearly", 0.3));
    entries.push(makeEntry(blogPath(lang), "weekly", 0.8));

    for (const p of getBlogPosts(lang)) {
      entries.push(makeEntry(blogPath(lang, p.slug), "monthly", 0.7, p.date));
    }

    entries.push(makeEntry(academyPath(lang), "weekly", 0.8));
    entries.push(makeEntry(glossaryPath(lang), "monthly", 0.7));

    for (const t of getAcademyTrilhas(lang)) {
      entries.push(makeEntry(academyPath(lang, t.slug), "monthly", 0.7));
    }

    for (const a of getAcademyArticles(lang)) {
      entries.push(
        makeEntry(academyPath(lang, `${a.trilha}/${a.slug}`), "monthly", 0.6),
      );
    }
  }

  return entries;
}
