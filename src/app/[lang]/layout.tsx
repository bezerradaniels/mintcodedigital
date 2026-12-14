import type { Metadata, Viewport } from "next";
import { site, getSiteContent } from "@/content/site";
import { SiteBehaviors } from "@/components/SiteBehaviors";
import {
  LOCALES,
  LOCALE_META,
  DEFAULT_LOCALE,
  isLocale,
  homePath,
  type Locale,
} from "@/lib/i18n";
import { getLocalizedAlternates } from "@/lib/components";
import "../globals.css";

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=TikTok+Sans:opsz,wght@12..36,400..700&display=swap";

const KEYWORDS: Record<Locale, string[]> = {
  en: [
    "web design",
    "website creation",
    "landing page",
    "paid traffic",
    "Google Ads",
    "Performance Max",
    "Meta Ads",
    "SEO",
    "GEO",
    "AEO",
    "digital agency",
    "digital marketing",
  ],
  pt: [
    "criação de sites",
    "design web",
    "landing page",
    "tráfego pago",
    "Google Ads",
    "Performance Max",
    "Meta Ads",
    "SEO",
    "GEO",
    "AEO",
    "agência digital",
    "marketing digital",
  ],
  es: [
    "creación de sitios web",
    "diseño web",
    "landing page",
    "tráfico pago",
    "Google Ads",
    "Performance Max",
    "Meta Ads",
    "SEO",
    "GEO",
    "AEO",
    "agencia digital",
    "marketing digital",
  ],
};

const CATEGORIES: Record<Locale, string> = {
  en: "Digital Marketing & Web Development",
  pt: "Marketing Digital e Desenvolvimento Web",
  es: "Marketing Digital y Desarrollo Web",
};

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang: Locale = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;
  const { ui } = getSiteContent(lang);
  const meta = LOCALE_META[lang];
  const path = homePath(lang);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: ui.home.seoTitle,
      template: `%s | ${site.name}`,
    },
    description: ui.home.seoDescription,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    category: CATEGORIES[lang],
    keywords: KEYWORDS[lang],
    alternates: getLocalizedAlternates(path),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      siteName: site.name,
      locale: meta.ogLocale,
      type: "website",
      url: `${site.url}${path}`,
      title: ui.home.seoTitle,
      description: ui.home.seoDescription,
      images: [
        {
          url: "/assets/og-image.jpg",
          width: 1200,
          height: 630,
          alt: ui.home.seoTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ui.home.seoTitle,
      description: ui.home.seoDescription,
      images: ["/assets/og-image.jpg"],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;
  const meta = LOCALE_META[lang];
  const gtmId = /^GTM-[A-Z0-9]+$/.test(site.analytics.gtmId)
    ? site.analytics.gtmId
    : "";

  return (
    <html lang={meta.htmlLang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONT_URL} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLM Full Documentation" />
        {gtmId ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];(function(w,d,s,l,i){w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
            }}
          />
        ) : null}
      </head>
      <body>
        {gtmId ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="GTM"
            />
          </noscript>
        ) : null}
        {children}
        <SiteBehaviors />
      </body>
    </html>
  );
}
