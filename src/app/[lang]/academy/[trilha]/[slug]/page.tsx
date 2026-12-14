import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { getAcademyArticles, getAcademyUI } from "@/content/academy";
import { LOCALES, LOCALE_META, isLocale, academyPath } from "@/lib/i18n";
import { getLocalizedAlternates } from "@/lib/components";
import { PageShell } from "@/lib/pageShell";
import { articlePageContent } from "@/lib/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    getAcademyArticles(lang).map((a) => ({
      lang,
      trilha: a.trilha,
      slug: a.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; trilha: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, trilha, slug } = await params;
  if (!isLocale(lang)) return {};
  const article = getAcademyArticles(lang).find(
    (a) => a.trilha === trilha && a.slug === slug,
  );
  if (!article) return {};
  const ui = getAcademyUI(lang);
  const path = academyPath(lang, `${article.trilha}/${article.slug}`);
  const title = `${article.title} — ${ui.eyebrow}`;

  return {
    title,
    description: article.lead,
    alternates: getLocalizedAlternates(path),
    openGraph: {
      type: "article",
      locale: LOCALE_META[lang].ogLocale,
      url: `${site.url}${path}`,
      title,
      description: article.lead,
    },
  };
}

export default async function LocalizedAcademyArticlePage({
  params,
}: {
  params: Promise<{ lang: string; trilha: string; slug: string }>;
}) {
  const { lang, trilha, slug } = await params;
  if (!isLocale(lang)) notFound();
  const article = getAcademyArticles(lang).find(
    (a) => a.trilha === trilha && a.slug === slug,
  );
  if (!article) notFound();

  const page = articlePageContent(lang, article);
  return (
    <PageShell
      lang={lang}
      currentPath={academyPath(lang, `${article.trilha}/${article.slug}`)}
      {...page}
    />
  );
}
