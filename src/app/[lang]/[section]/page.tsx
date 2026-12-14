import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteContent, site } from "@/content/site";
import {
  LOCALES,
  LOCALE_META,
  ROUTE_SLUGS,
  isLocale,
  servicesPath,
  contactPath,
  thanksPath,
} from "@/lib/i18n";
import { getLocalizedAlternates } from "@/lib/components";
import { PageShell } from "@/lib/pageShell";
import {
  servicesPageContent,
  contactPageContent,
  thanksPageContent,
} from "@/lib/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => [
    { lang, section: ROUTE_SLUGS.services[lang] },
    { lang, section: ROUTE_SLUGS.contact[lang] },
    { lang, section: ROUTE_SLUGS.thanks[lang] },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; section: string }>;
}): Promise<Metadata> {
  const { lang, section } = await params;
  if (!isLocale(lang)) return {};
  const { ui } = getSiteContent(lang);
  const ogLocale = LOCALE_META[lang].ogLocale;

  if (section === ROUTE_SLUGS.services[lang]) {
    const path = servicesPath(lang);
    return {
      title: ui.servicesPage.seoTitle,
      description: ui.servicesPage.seoDescription,
      alternates: getLocalizedAlternates(path),
      openGraph: {
        locale: ogLocale,
        url: `${site.url}${path}`,
        title: ui.servicesPage.seoTitle,
        description: ui.servicesPage.seoDescription,
      },
    };
  }

  if (section === ROUTE_SLUGS.contact[lang]) {
    const path = contactPath(lang);
    return {
      title: ui.contactPage.seoTitle,
      description: ui.contactPage.seoDescription,
      alternates: getLocalizedAlternates(path),
      openGraph: {
        locale: ogLocale,
        url: `${site.url}${path}`,
        title: ui.contactPage.seoTitle,
        description: ui.contactPage.seoDescription,
      },
    };
  }

  if (section === ROUTE_SLUGS.thanks[lang]) {
    const path = thanksPath(lang);
    return {
      title: ui.thanksPage.seoTitle,
      description: ui.thanksPage.seoDescription,
      alternates: getLocalizedAlternates(path),
      robots: { index: false, follow: false },
    };
  }

  return {};
}

export default async function LocalizedSectionPage({
  params,
}: {
  params: Promise<{ lang: string; section: string }>;
}) {
  const { lang, section } = await params;
  if (!isLocale(lang)) notFound();

  if (section === ROUTE_SLUGS.services[lang]) {
    const page = servicesPageContent(lang);
    return <PageShell lang={lang} currentPath={servicesPath(lang)} {...page} />;
  }

  if (section === ROUTE_SLUGS.contact[lang]) {
    const page = contactPageContent(lang);
    return <PageShell lang={lang} currentPath={contactPath(lang)} {...page} />;
  }

  if (section === ROUTE_SLUGS.thanks[lang]) {
    const page = thanksPageContent(lang);
    return <PageShell lang={lang} currentPath={thanksPath(lang)} {...page} />;
  }

  notFound();
}
