import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { getBlogUI } from "@/content/blog";
import { LOCALES, LOCALE_META, isLocale, blogPath } from "@/lib/i18n";
import { getLocalizedAlternates } from "@/lib/components";
import { PageShell } from "@/lib/pageShell";
import { blogIndexContent } from "@/lib/pages";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const ui = getBlogUI(lang);
  const path = blogPath(lang);

  return {
    title: { absolute: ui.metaTitle },
    description: ui.metaDescription,
    alternates: getLocalizedAlternates(path),
    openGraph: {
      locale: LOCALE_META[lang].ogLocale,
      url: `${site.url}${path}`,
      title: ui.metaTitle,
      description: ui.metaDescription,
    },
  };
}

export default async function LocalizedBlogIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const page = blogIndexContent(lang);
  return <PageShell lang={lang} currentPath={blogPath(lang)} {...page} />;
}
