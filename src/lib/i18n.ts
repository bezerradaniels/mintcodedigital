export const LOCALES = ["en", "pt", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export type ServiceKey = "web" | "ads" | "seo";

export interface LocaleMeta {
  code: Locale;
  htmlLang: string;
  ogLocale: string;
  label: string;
  nativeName: string;
  dateLocale: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    code: "en",
    htmlLang: "en",
    ogLocale: "en_US",
    label: "EN",
    nativeName: "English",
    dateLocale: "en-US",
  },
  pt: {
    code: "pt",
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    label: "PT",
    nativeName: "Português",
    dateLocale: "pt-BR",
  },
  es: {
    code: "es",
    htmlLang: "es",
    ogLocale: "es_419",
    label: "ES",
    nativeName: "Español",
    dateLocale: "es-419",
  },
};

export const ROUTE_SLUGS = {
  services: {
    pt: "servicos",
    es: "servicios",
    en: "services",
  },
  contact: {
    pt: "contato",
    es: "contacto",
    en: "contact",
  },
  thanks: {
    pt: "obrigado",
    es: "gracias",
    en: "thank-you",
  },
  blog: {
    pt: "blog",
    es: "blog",
    en: "blog",
  },
  academy: {
    pt: "academy",
    es: "academy",
    en: "academy",
  },
  about: {
    pt: "sobre",
    es: "nosotros",
    en: "about",
  },
  terms: {
    pt: "termos",
    es: "terminos",
    en: "terms",
  },
  glossary: {
    pt: "glossario",
    es: "glosario",
    en: "glossary",
  },
} as const satisfies Record<string, Record<Locale, string>>;

export const SERVICE_SLUGS: Record<ServiceKey, Record<Locale, string>> = {
  web: {
    pt: "criacao-de-sites",
    es: "creacion-de-sitios-web",
    en: "web-design",
  },
  ads: {
    pt: "trafego-pago",
    es: "trafico-pago",
    en: "paid-traffic",
  },
  seo: {
    pt: "seo",
    es: "seo",
    en: "seo",
  },
};

export const SERVICE_KEYS: readonly ServiceKey[] = ["web", "ads", "seo"] as const;

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "pt" || value === "es";
}

export function normalizeLocale(value: string | undefined | null): Locale {
  if (!value) return DEFAULT_LOCALE;
  const lower = value.toLowerCase().trim();
  if (isLocale(lower)) return lower;
  const primary = lower.split(/[-_]/)[0];
  return isLocale(primary) ? primary : DEFAULT_LOCALE;
}

/**
 * Parses an HTTP Accept-Language header and returns the best supported locale,
 * falling back to `DEFAULT_LOCALE` ("en").
 */
export function detectLocaleFromAcceptLanguage(
  header: string | null | undefined,
): Locale {
  if (!header) return DEFAULT_LOCALE;

  const candidates = header
    .split(",")
    .map((part) => {
      const [rawTag, ...params] = part.trim().split(";");
      const tag = rawTag?.trim().toLowerCase() ?? "";
      let q = 1;
      for (const p of params) {
        const match = /^q=([0-9.]+)$/i.exec(p.trim());
        if (match) {
          const parsed = Number.parseFloat(match[1]);
          if (!Number.isNaN(parsed)) q = parsed;
        }
      }
      return { tag, q };
    })
    .filter((c) => c.tag.length > 0 && c.q > 0)
    .sort((a, b) => b.q - a.q);

  for (const { tag } of candidates) {
    const primary = tag.split("-")[0];
    if (isLocale(primary)) return primary;
  }

  return DEFAULT_LOCALE;
}

// ---------------------------------------------------------------- Route helpers

export function homePath(lang: Locale): string {
  return `/${lang}`;
}

export function servicesPath(lang: Locale): string {
  return `/${lang}/${ROUTE_SLUGS.services[lang]}`;
}

export function servicePath(lang: Locale, key: ServiceKey): string {
  return `/${lang}/${ROUTE_SLUGS.services[lang]}/${SERVICE_SLUGS[key][lang]}`;
}

export function contactPath(lang: Locale): string {
  return `/${lang}/${ROUTE_SLUGS.contact[lang]}`;
}

export function thanksPath(lang: Locale): string {
  return `/${lang}/${ROUTE_SLUGS.thanks[lang]}`;
}

export function companyPath(lang: Locale, key: "about" | "terms"): string {
  return `/${lang}/${ROUTE_SLUGS[key][lang]}`;
}

export function blogPath(lang: Locale, slug?: string): string {
  return slug ? `/${lang}/${ROUTE_SLUGS.blog[lang]}/${slug}` : `/${lang}/${ROUTE_SLUGS.blog[lang]}`;
}

export function academyPath(lang: Locale, sub?: string): string {
  return sub
    ? `/${lang}/${ROUTE_SLUGS.academy[lang]}/${sub}`
    : `/${lang}/${ROUTE_SLUGS.academy[lang]}`;
}

export function glossaryPath(lang: Locale): string {
  return `/${lang}/${ROUTE_SLUGS.academy[lang]}/${ROUTE_SLUGS.glossary[lang]}`;
}

export function getServiceSlug(lang: Locale, key: ServiceKey): string {
  return SERVICE_SLUGS[key][lang];
}

export function getServiceKeyFromSlug(
  lang: Locale,
  slug: string,
): ServiceKey | null {
  for (const key of SERVICE_KEYS) {
    if (SERVICE_SLUGS[key][lang] === slug) return key;
  }
  return null;
}

export function resolveServiceKey(slug: string): ServiceKey | null {
  for (const key of SERVICE_KEYS) {
    for (const loc of LOCALES) {
      if (SERVICE_SLUGS[key][loc] === slug) return key;
    }
  }
  return null;
}

export function getEquivalentServiceSlug(
  fromLang: Locale,
  slug: string,
  toLang: Locale,
): string | null {
  const key = getServiceKeyFromSlug(fromLang, slug) ?? resolveServiceKey(slug);
  return key ? SERVICE_SLUGS[key][toLang] : null;
}

// ----------------------------------------------------- Path translation / hreflang

export interface PathResolvers {
  blog?: (fromLang: Locale, slug: string, toLang: Locale) => string | null;
  trilha?: (fromLang: Locale, slug: string, toLang: Locale) => string | null;
}

function isSlugOf(
  section: keyof typeof ROUTE_SLUGS,
  segment: string,
): boolean {
  const map = ROUTE_SLUGS[section];
  return LOCALES.some((l) => map[l] === segment);
}

/**
 * Translates any localized pathname (e.g. `/pt/servicos/criacao-de-sites`)
 * into its equivalent pathname in `toLang` (e.g. `/en/services/web-design`).
 */
export function translatePath(
  pathname: string,
  toLang: Locale,
  resolvers?: PathResolvers,
): string {
  const [rawPath, hashPart] = pathname.split("#");
  const hash = hashPart ? `#${hashPart}` : "";
  const segments = rawPath.split("/").filter(Boolean);

  if (segments.length === 0) {
    return `${homePath(toLang)}${hash}`;
  }

  let fromLang: Locale = DEFAULT_LOCALE;
  let rest = segments;

  if (isLocale(segments[0])) {
    fromLang = segments[0];
    rest = segments.slice(1);
  }

  if (rest.length === 0) {
    return `${homePath(toLang)}${hash}`;
  }

  const [first, second] = rest;

  // Services index & detail
  if (isSlugOf("services", first)) {
    if (!second) return `${servicesPath(toLang)}${hash}`;
    const key = getServiceKeyFromSlug(fromLang, second) ?? resolveServiceKey(second);
    return key ? `${servicePath(toLang, key)}${hash}` : `${servicesPath(toLang)}${hash}`;
  }

  // Contact
  if (isSlugOf("contact", first)) {
    return `${contactPath(toLang)}${hash}`;
  }

  // Thanks
  if (isSlugOf("thanks", first)) {
    return `${thanksPath(toLang)}${hash}`;
  }

  // About & terms
  for (const key of ["about", "terms"] as const) {
    if (isSlugOf(key, first)) return `${companyPath(toLang, key)}${hash}`;
  }

  // Blog index & article
  if (isSlugOf("blog", first)) {
    if (!second) return `${blogPath(toLang)}${hash}`;
    const eq = resolvers?.blog?.(fromLang, second, toLang);
    return eq ? `${blogPath(toLang, eq)}${hash}` : `${blogPath(toLang)}${hash}`;
  }

  // Academy index, glossary, & track
  if (isSlugOf("academy", first)) {
    if (!second) return `${academyPath(toLang)}${hash}`;
    if (isSlugOf("glossary", second)) {
      return `${glossaryPath(toLang)}${hash}`;
    }
    const eq = resolvers?.trilha?.(fromLang, second, toLang);
    return eq ? `${academyPath(toLang, eq)}${hash}` : `${academyPath(toLang)}${hash}`;
  }

  return `${homePath(toLang)}${hash}`;
}

export function getAlternatePaths(
  pathname: string,
  resolvers?: PathResolvers,
): Record<Locale, string> {
  return {
    en: translatePath(pathname, "en", resolvers),
    pt: translatePath(pathname, "pt", resolvers),
    es: translatePath(pathname, "es", resolvers),
  };
}

/**
 * Builds the `alternates.languages` map for Next.js Metadata (including `x-default`).
 */
export function getHreflangAlternates(
  siteUrl: string,
  pathname: string,
  resolvers?: PathResolvers,
): Record<string, string> {
  const base = siteUrl.replace(/\/+$/, "");
  const paths = getAlternatePaths(pathname, resolvers);
  return {
    en: `${base}${paths.en}`,
    "pt-BR": `${base}${paths.pt}`,
    es: `${base}${paths.es}`,
    "x-default": `${base}${paths.en}`,
  };
}
