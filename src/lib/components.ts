import {
  site,
  getSiteContent,
  getNav,
  getWaLink,
  type PortfolioItem,
} from "@/content/site";
import {
  getBlogCategories,
  getEquivalentBlogSlug,
  type BlogPost,
  type BlogCategory,
} from "@/content/blog";
import {
  getEquivalentTrilhaSlug,
  getEquivalentArticlePath,
} from "@/content/academy";
import { COMPANY_PAGES } from "@/content/company";
import {
  type Locale,
  LOCALE_META,
  ROUTE_SLUGS,
  isLocale,
  homePath,
  servicePath,
  contactPath,
  companyPath,
  blogPath,
  academyPath,
  translatePath,
  type PathResolvers,
} from "./i18n";
import { esc, fmtDate, readTime } from "./util";

// ------------------------------------------------------------------ Resolvers
export const pathResolvers: PathResolvers = {
  blog: getEquivalentBlogSlug,
  trilha: getEquivalentTrilhaSlug,
};

/**
 * Translates any localized path (including 3-segment academy article paths)
 * into its equivalent path in `toLang`.
 */
export function translateLocalizedPath(pathname: string, toLang: Locale): string {
  const [rawPath, hashPart] = pathname.split("#");
  const hash = hashPart ? `#${hashPart}` : "";
  const segments = rawPath.split("/").filter(Boolean);

  if (
    segments.length >= 4 &&
    isLocale(segments[0]) &&
    segments[1] === ROUTE_SLUGS.academy[segments[0]]
  ) {
    const eq = getEquivalentArticlePath(segments[0], segments[2], segments[3], toLang);
    if (eq) {
      return `${academyPath(toLang, `${eq.trilha}/${eq.slug}`)}${hash}`;
    }
    const eqTrilha = getEquivalentTrilhaSlug(segments[0], segments[2], toLang);
    return eqTrilha
      ? `${academyPath(toLang, eqTrilha)}${hash}`
      : `${academyPath(toLang)}${hash}`;
  }

  return translatePath(pathname, toLang, pathResolvers);
}

export function getLocalizedAlternates(pathname: string) {
  const base = site.url.replace(/\/+$/, "");
  const en = translateLocalizedPath(pathname, "en");
  const pt = translateLocalizedPath(pathname, "pt");
  const es = translateLocalizedPath(pathname, "es");
  return {
    canonical: pathname,
    languages: {
      en: `${base}${en}`,
      "pt-BR": `${base}${pt}`,
      es: `${base}${es}`,
      "x-default": `${base}${en}`,
    },
  };
}

// ------------------------------------------------------------------ Logo
const LEAVES = [
  "M0 100A100 100 0 0 1 21.25 38.37V97.72A100 100 0 0 1 0 100Z",
  "M26.25 32.47A100 100 0 0 1 47.5 14.89V88A100 100 0 0 1 26.25 96.49Z",
  "M52.5 12A100 100 0 0 1 73.75 3.51V67.53A100 100 0 0 1 52.5 85.11Z",
  "M78.75 2.28A100 100 0 0 1 100 0A100 100 0 0 1 78.75 61.63Z",
];

const TONES = {
  dark: ["#2890c4", "#00adb8", "#00c89d", "#7ed957"],
  light: ["#0c4a6e", "#007a85", "#00ad8a", "#7ed957"],
};

export const logo = ({
  tone = "light",
  size = 32,
}: {
  tone?: "light" | "dark";
  size?: number;
} = {}): string =>
  `<span class="brand" style="--s:${size}px"><svg class="brand-mark" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${LEAVES.map(
    (d, i) => `<path fill="${TONES[tone][i]}" d="${d}"/>`,
  ).join("")}</svg><span class="brand-word">Mintcode</span></span>`;

// Sprite with the symbol in currentColor (used as watermark on covers).
export const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><symbol id="mc-mark" viewBox="0 0 100 100">${LEAVES.map(
  (d, i) => `<path fill="currentColor" fill-opacity="${[0.35, 0.5, 0.72, 1][i]}" d="${d}"/>`,
).join("")}</symbol></svg>`;

// ---------------------------------------------------------------- Buttons
// WhatsApp icon (Simple Icons, CC0).
export const waIcon = `<svg class="btn-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#25d366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>`;

export const btn = ({
  lang = "en",
  href,
  label,
  arrow = "→",
  icon = "",
  html,
  size,
  block,
  external,
  type,
  cls: extra = "",
}: {
  lang?: Locale;
  href?: string;
  label?: string;
  arrow?: string;
  icon?: string;
  html?: string;
  size?: "sm";
  block?: boolean;
  external?: boolean;
  type?: "submit" | "button";
  cls?: string;
} = {}): string => {
  const { ui } = getSiteContent(lang);
  const resolvedHref = href ?? contactPath(lang);
  const resolvedLabel = label ?? ui.gradientCta;
  const cls = `btn${size === "sm" ? " btn--sm" : ""}${block ? " btn--block" : ""}${extra ? ` ${extra}` : ""}`;
  const inner = `<span class="btn-in">${icon}${html ?? esc(resolvedLabel)}${arrow ? `<span class="btn-arrow" aria-hidden="true">${arrow}</span>` : ""}</span>`;
  if (type) return `<button class="${cls}" type="${type}">${inner}</button>`;
  return `<a class="${cls}" href="${esc(resolvedHref)}"${external ? ' target="_blank" rel="noopener"' : ""}>${inner}</a>`;
};

export const ghostBtn = ({
  href,
  label,
  dark,
  cls = "",
}: {
  href: string;
  label: string;
  dark?: boolean;
  cls?: string;
}): string =>
  `<a class="btn-ghost${dark ? " btn-ghost--dark" : ""}${cls ? ` ${cls}` : ""}" href="${esc(href)}">${esc(label)}</a>`;

export const waLink = (text = ""): string =>
  `https://wa.me/${site.contact.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const waBtn = ({
  lang = "en",
  label,
  text,
  size,
}: {
  lang?: Locale;
  online?: boolean;
  label?: string;
  text?: string;
  size?: "sm";
} = {}): string => {
  const { ui } = getSiteContent(lang);
  const resolvedLabel = label ?? ui.wa.buttonLabel;
  const resolvedText = text ?? ui.wa.defaultMessage;
  return btn({
    lang,
    href: waLink(resolvedText),
    label: resolvedLabel,
    arrow: "",
    icon: waIcon,
    external: true,
    size,
    cls: "btn--wa",
  });
};

// ---------------------------------------------------------------- Header
const SWITCHER_LOCALES: readonly Locale[] = ["pt", "es", "en"] as const;

export const langSwitcher = (lang: Locale, currentPath: string): string => {
  const { ui } = getSiteContent(lang);
  const links = SWITCHER_LOCALES.map((target) => {
    const href = translateLocalizedPath(currentPath, target);
    const active = target === lang ? ' aria-current="true"' : "";
    const meta = LOCALE_META[target];
    return `<a href="${esc(href)}" hreflang="${esc(meta.htmlLang)}" lang="${esc(meta.htmlLang)}" title="${esc(meta.nativeName)}"${active}>${esc(meta.label)}</a>`;
  }).join("");
  return `<div class="lang-switch" role="group" aria-label="${esc(ui.header.langSwitchAriaLabel)}">${links}</div>`;
};

export const header = ({
  lang = "en",
  active = "",
  home = false,
  currentPath,
}: {
  lang?: Locale;
  active?: string;
  home?: boolean;
  currentPath?: string;
} = {}): string => {
  const { ui } = getSiteContent(lang);
  const items = getNav(lang, home);
  const resolvedPath = currentPath ?? homePath(lang);
  const links = items
    .map((n) => {
      const cur = !home && n.key === active ? ' aria-current="page"' : "";
      return `<a href="${esc(n.href)}"${cur}>${esc(n.label)}</a>`;
    })
    .join("");
  const switcher = langSwitcher(lang, resolvedPath);
  const cta = `<a class="nav-cta" href="${esc(getWaLink(lang))}" target="_blank" rel="noopener">${waIcon}${esc(ui.wa.navLabel)}</a>`;
  return `<header class="site-header">
  <div class="header-pill">
    <a class="brand-link" href="${esc(homePath(lang))}" aria-label="${esc(ui.header.brandAriaLabel)}">${logo({ tone: "light", size: 36 })}</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="${esc(ui.header.openMenuLabel)}"><span></span><span></span><span></span></button>
    <nav class="site-nav" id="site-nav" aria-label="${esc(ui.header.navAriaLabel)}">${links}${switcher}${cta}</nav>
  </div>
  <div class="nav-scrim" data-nav-scrim aria-hidden="true"></div>
</header>`;
};

// ---------------------------------------------------------------- Footer
const companyLink = (lang: Locale, key: "about" | "terms"): string =>
  `<a href="${esc(companyPath(lang, key))}">${esc(COMPANY_PAGES[key][lang].label)}</a>`;

export const footer = (lang: Locale = "en"): string => {
  const { ui, services } = getSiteContent(lang);
  return `<footer class="site-footer">
  <div class="footer-in">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand-link" href="${esc(homePath(lang))}" aria-label="${esc(ui.header.brandAriaLabel)}">${logo({ tone: "dark", size: 32 })}</a>
        <p>${esc(ui.tagline)}</p>
      </div>
      <div class="footer-col"><h3>${esc(ui.footer.servicesTitle)}</h3>${services
        .map((s) => `<a href="${esc(servicePath(lang, s.key))}">${esc(s.name)}</a>`)
        .join("")}</div>
      <div class="footer-col"><h3>${esc(ui.footer.contentTitle)}</h3><a href="${esc(blogPath(lang))}">${esc(ui.footer.blogLabel)}</a><a href="${esc(academyPath(lang))}">${esc(ui.footer.academyLabel)}</a><a href="${esc(homePath(lang))}#portfolio">${esc(ui.footer.portfolioLabel)}</a></div>
      <div class="footer-col"><h3>${esc(ui.footer.contactTitle)}</h3>
        <a href="${esc(getWaLink(lang))}" target="_blank" rel="noopener">${esc(ui.wa.navLabel)}</a>
        <a href="mailto:${esc(site.contact.email)}">${esc(ui.footer.emailLabel)}</a>
        <a href="${esc(site.contact.instagramUrl)}" target="_blank" rel="noopener">Instagram</a>
        ${companyLink(lang, "about")}
        ${companyLink(lang, "terms")}
      </div>
    </div>
    <div class="footer-rule" aria-hidden="true"></div>
    <div class="footer-bottom"><span>© ${site.year} ${esc(site.name)}</span><span>${esc(ui.footer.globalBadge)}</span></div>
  </div>
</footer>`;
};

export const footerSimple = (lang: Locale = "en"): string => {
  const { ui } = getSiteContent(lang);
  return `<footer class="footer-simple">
  <div class="footer-simple-in">
    <a class="brand-link" href="${esc(homePath(lang))}" aria-label="${esc(ui.header.brandAriaLabel)}">${logo({ tone: "light", size: 30 })}</a>
    <span>${esc(ui.footer.simpleSummary)} · <a href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a></span>
    <nav aria-label="${esc(ui.footer.navAriaLabel)}"><a href="#servicos">${esc(ui.footer.servicesTitle)}</a><a href="#portfolio">${esc(ui.footer.portfolioLabel)}</a>${companyLink(lang, "about")}<a href="${esc(blogPath(lang))}">${esc(ui.footer.blogLabel)}</a><a href="${esc(academyPath(lang))}">${esc(ui.footer.academyLabel)}</a><a href="${esc(contactPath(lang))}">${esc(ui.footer.contactTitle)}</a><a href="${esc(getWaLink(lang))}" target="_blank" rel="noopener">${esc(ui.wa.navLabel)}</a>${companyLink(lang, "terms")}</nav>
    <span>© ${site.year} ${esc(site.name)} · ${esc(ui.footer.globalBadge)}</span>
  </div>
</footer>`;
};

// ------------------------------------------------------------- Common pieces
export const eyebrow = (t: string): string => `<span class="eyebrow">${esc(t)}</span>`;

export const ctaBand = ({
  lang = "en",
  title,
  text,
}: {
  lang?: Locale;
  title?: string;
  text?: string;
} = {}): string => {
  const { ui } = getSiteContent(lang);
  return `<section class="cta-wrap" aria-labelledby="cta-title">
  <div class="cta-band aurora aurora--dark" data-reveal>
    <div class="cta-copy"><h2 id="cta-title">${esc(title ?? ui.ctaBand.title)}</h2><p>${esc(text ?? ui.ctaBand.text)}</p></div>
    ${waBtn({ lang })}
  </div>
</section>`;
};

export const breadcrumb = (
  items: { label: string; href?: string }[],
  lang: Locale = "en",
): string => {
  const { ui } = getSiteContent(lang);
  return `<nav class="breadcrumb" aria-label="${esc(ui.breadcrumbAria)}">${items
    .map((it, i) => {
      const sep = i < items.length - 1 ? '<span aria-hidden="true">/</span>' : "";
      return it.href
        ? `<a href="${esc(it.href)}">${esc(it.label)}</a>${sep}`
        : `<span aria-current="page">${esc(it.label)}</span>${sep}`;
    })
    .join("")}</nav>`;
};

export const faq = (items: [string, string][]): string =>
  `<div class="faq">${items
    .map(
      ([q, a], i) => `<details class="faq-item" name="faq"${i === 0 ? " open" : ""}>
  <summary><span>${esc(q)}</span><i class="faq-icon" aria-hidden="true"></i></summary>
  <p>${esc(a)}</p>
</details>`,
    )
    .join("")}</div>`;

// ----------------------------------------------------------- Article cards
export const cover = (variant: string = "a", cls = ""): string =>
  `<div class="cover cover--${variant}${cls ? ` ${cls}` : ""}" aria-hidden="true"><svg class="cover-mark"><use href="#mc-mark"/></svg></div>`;

const CAT_ACCENTS: Record<string, string> = {
  updates: "#3b82f6",
  news: "#06b6d4",
  analysis: "#8b5cf6",
};

export const categoryOf = (key: string, lang: Locale = "en"): BlogCategory => {
  const cats = getBlogCategories(lang);
  return cats.find((c) => c.key === key) ?? cats[0];
};

export const postCard = (
  p: BlogPost,
  lang: Locale = "en",
  { delay = 0 }: { delay?: number } = {},
): string => {
  const cat = categoryOf(p.category, lang);
  const accent = CAT_ACCENTS[cat.key] ?? "#3b82f6";
  return `<article class="post-card" data-category="${esc(p.category)}" data-reveal style="--reveal-delay:${delay}ms">
  <a href="${esc(blogPath(lang, p.slug))}" class="post-card-link">
    ${cover(p.cover)}
    <div class="post-card-meta">
      <span class="post-cat" style="--cat-color:${accent}">${esc(cat.singular)}</span>
      <span class="meta">${fmtDate(p.date, lang)} · ${readTime(p.minutes, lang)}</span>
    </div>
    <h3>${esc(p.title)}</h3>
    ${p.excerpt ? `<p class="post-card-excerpt">${esc(p.excerpt)}</p>` : ""}
  </a>
</article>`;
};

// Portfolio browser window shot and zoom trigger.
export const pfShot = (p: PortfolioItem): string => `<div class="pf-browser">
  <div class="pf-bar" aria-hidden="true"><span class="pf-dots"><i></i><i></i><i></i></span><span class="pf-url">${esc(p.url)}</span></div>
  <div class="pf-viewport" style="background:${esc(p.bg)}"><img src="${esc(p.img)}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"></div>
</div>`;

export const pfZoom = (p: PortfolioItem, lang: Locale = "en"): string => {
  const { ui } = getSiteContent(lang);
  return `<button class="pf-zoom" type="button" data-pf-zoom aria-haspopup="dialog" aria-label="${esc(ui.home.zoomAriaPrefix)} ${esc(p.name)}" data-name="${esc(p.name)}" data-img="${esc(p.img)}" data-alt="${esc(p.alt)}" data-url="${esc(p.url)}">${esc(ui.home.zoomLabel)}</button>`;
};

export const checkDot = `<span class="check-dot" aria-hidden="true">✓</span>`;
