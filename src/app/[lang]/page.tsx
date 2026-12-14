import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteContent, site } from "@/content/site";
import { isLocale, homePath, LOCALE_META } from "@/lib/i18n";
import { getLocalizedAlternates } from "@/lib/components";
import { PageShell } from "@/lib/pageShell";
import { homePageContent } from "@/lib/pages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { ui } = getSiteContent(lang);
  const path = homePath(lang);

  return {
    title: { absolute: ui.home.seoTitle },
    description: ui.home.seoDescription,
    alternates: getLocalizedAlternates(path),
    openGraph: {
      locale: LOCALE_META[lang].ogLocale,
      url: `${site.url}${path}`,
      title: ui.home.seoTitle,
      description: ui.home.seoDescription,
    },
  };
}

export default async function LangHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const page = homePageContent(lang);
  return <PageShell lang={lang} currentPath={homePath(lang)} {...page} />;
}
