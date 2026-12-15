import { site, getSiteContent } from "@/content/site";
import {
  type Locale,
  LOCALE_META,
  homePath,
  servicePath,
  glossaryPath,
} from "./i18n";
import { header, footer, sprite } from "./components";
import { contactModal } from "./forms";
import { absUrl, esc } from "./util";

export interface PageShellProps {
  lang: Locale;
  currentPath: string;
  active?: string;
  home?: boolean;
  main: string;
  footerHtml?: string;
  schema?: Record<string, unknown>[];
}

const base = site.url.replace(/\/$/, "");

const SKIP_LABELS: Record<Locale, string> = {
  en: "Skip to content",
  pt: "Pular para o conteúdo",
  es: "Saltar al contenido",
};

const CATALOG_NAMES: Record<Locale, string> = {
  en: "Digital Marketing & Web Development Services",
  pt: "Serviços de Marketing Digital e Desenvolvimento Web",
  es: "Servicios de Marketing Digital y Desarrollo Web",
};

const KNOWS_ABOUT: Record<Locale, string[]> = {
  en: [
    "Web Design",
    "Web Development",
    "Landing Pages",
    "E-commerce",
    "Paid Traffic",
    "Google Ads",
    "Performance Max",
    "Meta Ads",
    "SEO",
    "Technical SEO",
    "AEO (Answer Engine Optimization)",
    "GEO (Generative Engine Optimization)",
    "Digital Marketing",
  ],
  pt: [
    "Criação de sites",
    "Design e desenvolvimento web",
    "Landing pages",
    "Lojas virtuais",
    "Tráfego pago",
    "Google Ads",
    "Performance Max",
    "Meta Ads",
    "SEO",
    "SEO Técnico",
    "AEO (Answer Engine Optimization)",
    "GEO (Generative Engine Optimization)",
    "Marketing Digital",
  ],
  es: [
    "Creación de sitios web",
    "Diseño y desarrollo web",
    "Landing pages",
    "Tiendas virtuales",
    "Tráfico pago",
    "Google Ads",
    "Performance Max",
    "Meta Ads",
    "SEO",
    "SEO Técnico",
    "AEO (Answer Engine Optimization)",
    "GEO (Generative Engine Optimization)",
    "Marketing Digital",
  ],
};

function buildGlobalGraph(lang: Locale): Record<string, unknown>[] {
  const { ui, services } = getSiteContent(lang);
  const meta = LOCALE_META[lang];
  const glossUrl = absUrl(site.url, glossaryPath(lang));

  return [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${base}/#organization`,
      name: site.name,
      url: base,
      description: ui.tagline,
      logo: {
        "@type": "ImageObject",
        "@id": `${base}/#logo`,
        url: absUrl(site.url, "/assets/brand/logo-horizontal-positivo.svg"),
        contentUrl: absUrl(site.url, "/assets/brand/logo-horizontal-positivo.svg"),
        caption: site.name,
      },
      image: absUrl(site.url, "/assets/og-image.jpg"),
      email: site.contact.email,
      telephone: `+${site.contact.whatsappNumber}`,
      address: { "@type": "PostalAddress", ...site.address },
      sameAs: [site.contact.instagramUrl],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: `+${site.contact.whatsappNumber}`,
          email: site.contact.email,
          contactType: "sales",
          availableLanguage: ["en", "pt", "es"],
        },
      ],
      knowsAbout: KNOWS_ABOUT[lang],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: CATALOG_NAMES[lang],
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name,
            description: s.long,
            url: absUrl(site.url, servicePath(lang, s.key)),
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${base}/#website`,
      url: absUrl(site.url, homePath(lang)),
      name: site.name,
      description: ui.tagline,
      inLanguage: meta.htmlLang,
      publisher: { "@id": `${base}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${glossUrl}?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ];
}

export function PageShell({
  lang,
  currentPath,
  active = "",
  home = false,
  main,
  footerHtml,
  schema = [],
}: PageShellProps) {
  const html = [
    sprite,
    `<a class="skip-link" href="#conteudo">${esc(SKIP_LABELS[lang])}</a>`,
    header({ lang, active, home, currentPath }),
    `<main id="conteudo"${home ? ' style="padding-top:0"' : ""}>${main}</main>`,
    footerHtml ?? footer(lang),
    contactModal(lang),
  ].join("\n");

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [...buildGlobalGraph(lang), ...schema],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
