import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { getAcademyTrilhas, getAcademyUI } from "@/content/academy";
import {
  LOCALES,
  LOCALE_META,
  ROUTE_SLUGS,
  isLocale,
  academyPath,
  glossaryPath,
} from "@/lib/i18n";
import { getLocalizedAlternates } from "@/lib/components";
import { PageShell } from "@/lib/pageShell";
import { trilhaPageContent, glossaryPageContent } from "@/lib/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => [
    { lang, trilha: ROUTE_SLUGS.glossary[lang] },
    ...getAcademyTrilhas(lang).map((t) => ({ lang, trilha: t.slug })),
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; trilha: string }>;
}): Promise<Metadata> {
  const { lang, trilha } = await params;
  if (!isLocale(lang)) return {};
  const ui = getAcademyUI(lang);
  const ogLocale = LOCALE_META[lang].ogLocale;

  if (trilha === ROUTE_SLUGS.glossary[lang]) {
    const path = glossaryPath(lang);
    return {
      title: { absolute: ui.glossaryMetaTitle },
      description: ui.glossaryMetaDescription,
      alternates: getLocalizedAlternates(path),
      openGraph: {
        locale: ogLocale,
        url: `${site.url}${path}`,
        title: ui.glossaryMetaTitle,
        description: ui.glossaryMetaDescription,
      },
    };
  }

  const found = getAcademyTrilhas(lang).find((t) => t.slug === trilha);
  if (!found) return {};
  const path = academyPath(lang, found.slug);
  const title = `${found.name} — ${ui.eyebrow}`;

  return {
    title,
    description: found.desc,
    alternates: getLocalizedAlternates(path),
    openGraph: {
      locale: ogLocale,
      url: `${site.url}${path}`,
      title,
      description: found.desc,
    },
  };
}

export default async function LocalizedAcademyTrilhaOrGlossaryPage({
  params,
}: {
  params: Promise<{ lang: string; trilha: string }>;
}) {
  const { lang, trilha } = await params;
  if (!isLocale(lang)) notFound();

  if (trilha === ROUTE_SLUGS.glossary[lang]) {
    const page = glossaryPageContent(lang);
    return <PageShell lang={lang} currentPath={glossaryPath(lang)} {...page} />;
  }

  const found = getAcademyTrilhas(lang).find((t) => t.slug === trilha);
  if (!found) notFound();

  const page = trilhaPageContent(lang, found);
  return (
    <PageShell lang={lang} currentPath={academyPath(lang, found.slug)} {...page} />
  );
}
