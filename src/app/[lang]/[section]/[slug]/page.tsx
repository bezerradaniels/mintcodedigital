import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug, site } from "@/content/site";
import {
  LOCALES,
  LOCALE_META,
  ROUTE_SLUGS,
  SERVICE_KEYS,
  SERVICE_SLUGS,
  isLocale,
  servicePath,
} from "@/lib/i18n";
import { getLocalizedAlternates } from "@/lib/components";
import { PageShell } from "@/lib/pageShell";
import { servicePageContent } from "@/lib/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    SERVICE_KEYS.map((key) => ({
      lang,
      section: ROUTE_SLUGS.services[lang],
      slug: SERVICE_SLUGS[key][lang],
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; section: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, section, slug } = await params;
  if (!isLocale(lang) || section !== ROUTE_SLUGS.services[lang]) return {};
  const service = getServiceBySlug(lang, slug);
  if (!service) return {};
  const path = servicePath(lang, service.key);

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: getLocalizedAlternates(path),
    openGraph: {
      locale: LOCALE_META[lang].ogLocale,
      url: `${site.url}${path}`,
      title: service.seoTitle,
      description: service.seoDescription,
    },
  };
}

export default async function LocalizedServiceDetailPage({
  params,
}: {
  params: Promise<{ lang: string; section: string; slug: string }>;
}) {
  const { lang, section, slug } = await params;
  if (!isLocale(lang) || section !== ROUTE_SLUGS.services[lang]) notFound();
  const service = getServiceBySlug(lang, slug);
  if (!service) notFound();

  const page = servicePageContent(lang, service);
  return (
    <PageShell
      lang={lang}
      currentPath={servicePath(lang, service.key)}
      {...page}
    />
  );
}
