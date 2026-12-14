import { type Locale, LOCALE_META } from "./i18n";

const ESC: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export const esc = (s: unknown): string =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ESC[c] ?? c);

export const slugify = (s: unknown): string =>
  String(s)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const MONTHS: Record<Locale, readonly string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
};

export const fmtDate = (iso: string, lang: Locale = "en"): string => {
  const [y, m, d] = iso.split("-").map(Number);
  const mon = MONTHS[lang][(m || 1) - 1] ?? MONTHS.en[0];
  if (lang === "en") return `${mon} ${d}, ${y}`;
  return `${d} ${mon} ${y}`;
};

export const readTime = (min: number, lang: Locale = "en"): string => {
  if (lang === "pt") return `${min} min de leitura`;
  if (lang === "es") return `${min} min de lectura`;
  return `${min} min read`;
};

// Text with trailing gradient highlight: ['Websites that ', 'convert.'] -> HTML
export const gradTitle = ([a, b]: readonly [string, string]): string =>
  `${esc(a)}<span class="grad-text">${esc(b)}</span>`;

// Extracts <h2 id="..."> headings from HTML body to build the sidebar table of contents.
export const headingsOf = (html: string): { id: string; text: string }[] =>
  [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => ({
    id: m[1],
    text: m[2],
  }));

export const absUrl = (base: string, path: string): string =>
  base.replace(/\/$/, "") + path;

export const localeDateLocale = (lang: Locale): string => LOCALE_META[lang].dateLocale;
