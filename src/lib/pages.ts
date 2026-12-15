import {
  site,
  clients,
  getSiteContent,
  getWaLink,
  type IconKey,
  type HeroStickerKey,
  type HeroTokenSegment,
  type ServiceItem,
  type ClientItem,
  type PortfolioItem,
} from "@/content/site";
import {
  getBlogCategories,
  getBlogPosts,
  getBlogUI,
  type BlogPost,
} from "@/content/blog";
import {
  getAcademyTrilhas,
  getAcademyArticles,
  getAcademyGlossary,
  getAcademyStartHere,
  getAcademyPopularSearches,
  getAcademyPopularGlossary,
  getAcademyUI,
  type Trilha,
  type AcademyArticle,
} from "@/content/academy";
import { COMPANY_PAGES, type CompanyPageKey } from "@/content/company";
import {
  type Locale,
  LOCALE_META,
  homePath,
  servicesPath,
  servicePath,
  contactPath,
  companyPath,
  blogPath,
  academyPath,
  glossaryPath,
} from "./i18n";
import {
  btn,
  ghostBtn,
  waBtn,
  waIcon,
  waLink,
  footerSimple,
  eyebrow,
  ctaBand,
  breadcrumb,
  faq,
  checkDot,
  cover,
  postCard,
  categoryOf,
  pfShot,
  pfZoom,
} from "./components";
import {
  esc,
  slugify,
  fmtDate,
  readTime,
  gradTitle,
  headingsOf,
  absUrl,
} from "./util";
import { homeForm, contactForm, newsletter } from "./forms";

const base = site.url.replace(/\/$/, "");

const cardG = (inner: string, extra = "", attrs = ""): string =>
  `<div class="card-g${extra ? ` ${extra}` : ""}"${attrs ? ` ${attrs}` : ""}><div class="card-g-in">${inner}</div></div>`;

const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: it.name,
    item: absUrl(site.url, it.path),
  })),
});

// ============================================================ ICONS & STICKERS

const sticker = (shape: string, art: string): string =>
  `<svg class="token-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><g fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round">${shape}</g>${art}</svg>`;

const STICKERS: Record<HeroStickerKey, string> = {
  site: sticker(
    '<rect x="8" y="12" width="48" height="40" rx="10"/>',
    '<rect x="8" y="12" width="48" height="40" rx="10" fill="#4c8df6"/><path d="M8 24h48" stroke="#fff" stroke-width="3"/><circle cx="17" cy="18" r="2.4" fill="#fff"/><circle cx="25" cy="18" r="2.4" fill="#fff"/><rect x="15" y="31" width="22" height="5" rx="2.5" fill="#fff"/><rect x="15" y="40" width="14" height="5" rx="2.5" fill="#7ed957"/>',
  ),
  clients: sticker(
    '<path d="M32 9c-14 0-24 9-24 21 0 6 3 11 8 15l-3 10 12-5c2 .6 4.5 1 7 1 14 0 24-9 24-21S46 9 32 9z"/>',
    '<path d="M32 9c-14 0-24 9-24 21 0 6 3 11 8 15l-3 10 12-5c2 .6 4.5 1 7 1 14 0 24-9 24-21S46 9 32 9z" fill="#7ed957"/><path d="M21 31l8 8 15-16" fill="none" stroke="#0b0d12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  ),
  daily: sticker(
    '<circle cx="32" cy="32" r="23"/>',
    '<circle cx="32" cy="32" r="23" fill="#f0629a"/><path d="M35 16L21 34h10l-2 14 14-18H33l2-14z" fill="#fff"/>',
  ),
};

const renderHeroTokens = (segments: HeroTokenSegment[]): string =>
  segments
    .map((seg) => {
      if (seg.type === "token" && seg.sticker) {
        return `<span class="token-wrap"><span class="token">${STICKERS[seg.sticker]}<span>${esc(seg.text)}</span></span>${esc(seg.after ?? "")}</span>`;
      }
      return esc(seg.text);
    })
    .join("");

const icon = (paths: string, cls = ""): string =>
  `<svg${cls ? ` class="${cls}"` : ""} viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths}</svg>`;

const ICONS: Record<IconKey, string> = {
  window: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18"/>',
  cart: '<path d="M3 4h2.5l2.2 11h10.6L21 8H6.4"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
  phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M11 18h2"/>',
  tablet: '<rect x="4.5" y="2.5" width="15" height="19" rx="3"/><path d="M11 18h2"/>',
  monitor: '<rect x="2.5" y="4" width="19" height="13" rx="2.5"/><path d="M9 21h6M12 17v4"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
  megaphone: '<path d="M4 10v4a1 1 0 0 0 1 1h2l9 4V5l-9 4H5a1 1 0 0 0-1 1z"/><path d="M19.5 9.5a4 4 0 0 1 0 5"/>',
  chart: '<path d="M4 20h16M7 16v-4M12 16V8M17 16V5"/>',
  code: '<path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5"/>',
  pin: '<path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  spark: '<path d="M12 3l2.1 6.9L21 12l-6.9 2.1L12 21l-2.1-6.9L3 12l6.9-2.1z"/>',
  chat: '<path d="M4 20l1.4-4.2A8 8 0 1 1 8.5 18.7z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 5 8-5"/>',
  call: '<path d="M5 4h4l1.5 4.5-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2L20 15v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2.2s.2-2.3 1.8-2.3H18a3 3 0 0 0 3-3C21 7.5 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="11" cy="7.5" r="1"/><circle cx="15.5" cy="8.5" r="1"/>',
  agent: '<rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 8V4M9 13v1.5M15 13v1.5"/><circle cx="12" cy="3.5" r="1"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
};

// ===================================================================== HOME
const bars = (cls: string, n: number): string =>
  Array.from({ length: n }, (_, i) => `<i class="${cls}${i + 1}"></i>`).join("");

const miniSite = `<div class="mk-nav"><i></i><span><i></i><i></i><i></i></span><b></b></div>
        <div class="mk-hero"><div class="mk-copy"><i></i><i></i><i></i><b></b></div><div class="mk-chart">${bars("c", 4)}</div></div>
        <div class="mk-cards">${Array.from({ length: 3 }, () => "<div><b></b><i></i><i></i></div>").join("")}</div>`;

const heroMock = (lang: Locale): string => {
  const { heroMock: hm } = getSiteContent(lang).visuals;
  return `<div class="mock" data-mock data-stage="done" role="img" aria-label="${esc(hm.ariaLabel)}">
    <div class="mock-canvas" aria-hidden="true">
      <div class="mk-code"><div class="mk-bar"><span class="mk-dots"><i></i><i></i><i></i></span><span class="mk-file">${esc(hm.fileName)}</span></div><div class="mk-lines">${bars("l", 7)}</div><div class="mk-progress"><i></i></div></div>
      <div class="mk-desktop"><div class="mk-bar"><span class="mk-dots"><i></i><i></i><i></i></span><span class="mk-url">${esc(hm.url)}</span></div><div class="mk-page">${miniSite}</div></div>
      <div class="mk-tablet"><div class="mk-page">${miniSite}</div></div>
      <div class="mk-phone"><div class="mk-page">${miniSite}</div></div>
    </div>
    <div class="mock-status" aria-hidden="true">
      <span data-for="code"><i></i>${esc(hm.statusCode)}</span>
      <span data-for="build"><i></i>${esc(hm.statusBuild)}</span>
      <span data-for="done"><i></i>${esc(hm.statusDone)}</span>
    </div>
  </div>`;
};

const logoStyle = (c: ClientItem): string =>
  [
    c.scale && `transform:scale(${c.scale})`,
    c.shrink &&
      `max-height:calc(100% - ${c.shrink}px);max-width:calc(100% - ${Math.ceil(c.shrink * (c.ratio ?? 1))}px)`,
  ]
    .filter(Boolean)
    .join(";");

const clientsRow = (lang: Locale): string => {
  const { ui } = getSiteContent(lang);
  const items = clients
    .map((c) => {
      const style = logoStyle(c);
      return `<li><img src="${esc(c.src)}" alt="${esc(c.name)}" width="${c.w}" height="${c.h}" loading="eager" decoding="async"${style ? ` style="${style}"` : ""}></li>`;
    })
    .join("");
  return `<div class="hero-clients" id="clientes">
    <h2 class="hero-clients-title">${esc(ui.home.clientsSrTitle)}</h2>
    <div class="clients-marquee">
      <div class="clients-track">
        <ul>${items}</ul>
        <ul aria-hidden="true">${items}</ul>
      </div>
    </div>
  </div>`;
};

const hero = (lang: Locale): string => {
  const { ui } = getSiteContent(lang);
  return `<section class="hero" id="topo">
  <div class="hero-main">
    <div class="hero-copy">
      <h1>${renderHeroTokens(ui.home.heroH1)}</h1>
      <p>${esc(ui.home.heroSub)}</p>
      <div class="hero-actions">${btn({ lang, href: "#contato", label: ui.home.heroCta })}<a class="btn-ghost hero-wa-btn" href="${esc(waLink(ui.wa.defaultMessage))}" target="_blank" rel="noopener">${waIcon}<span>${esc(ui.home.heroSecondaryCta)}</span></a></div>
    </div>
    ${heroMock(lang)}
  </div>
  ${clientsRow(lang)}
</section>`;
};

const toast = (n: number, name: IconKey, title: string, sub: string): string =>
  `<div class="fx-box fx-toast fx-toast-${n}"><span>${icon(ICONS[name])}</span><span>${esc(title)}<small>${esc(sub)}</small></span></div>`;

const serviceVisual = (lang: Locale, key: ServiceItem["key"]): string => {
  const { visuals } = getSiteContent(lang);
  if (key === "web") {
    return `<div class="service-stage" aria-hidden="true"><div class="fx fx--web">
  <div class="fx-box fx-window">
    <div class="fx-bar"><i></i><i></i><i></i></div>
    <div class="fx-page"><i></i><i></i><b></b><div class="fx-tiles"><i></i><i></i><i></i></div></div>
    <span class="fx-zap">${icon(ICONS.chat)}</span>
  </div>
  <div class="fx-devices"><span>${icon(ICONS.monitor)}</span><span>${icon(ICONS.tablet)}</span><span>${icon(ICONS.phone)}</span></div>
</div></div>`;
  }
  if (key === "ads") {
    const a = visuals.ads;
    return `<div class="service-stage" aria-hidden="true"><div class="fx fx--ads">
  <div class="fx-box fx-ad"><small>${esc(a.sponsored)}</small><i class="fx-photo"></i><i class="fx-line"></i><span class="fx-btn">${esc(a.cta)}</span></div>
  ${icon('<path d="M4 3l7.5 18 2.3-7.2L21 11.5z"/>', "fx-cursor")}
  ${a.toasts.map(([ic, title, sub], idx) => toast(idx + 1, ic, title, sub)).join("\n  ")}
</div></div>`;
  }
  const s = visuals.seo;
  return `<div class="service-stage" aria-hidden="true"><div class="fx fx--seo">
  <div class="fx-box fx-search">${icon(ICONS.search)}<span class="fx-typed">${esc(s.query)}</span></div>
  <div class="fx-box fx-result fx-winner">${icon(ICONS.pin)}<span>${esc(s.company)}</span><span class="fx-ai">${icon(ICONS.spark)}${esc(s.aiBadge)}</span></div>
  <div class="fx-box fx-result fx-other-1"><i></i><i></i></div>
  <div class="fx-box fx-result fx-other-2"><i></i><i></i></div>
</div></div>`;
};

const servicesSection = (lang: Locale): string => {
  const { ui, services } = getSiteContent(lang);
  return `<section class="section" id="servicos" aria-labelledby="servicos-title">
  <div class="wrap stack-lg">
    <div class="head" data-reveal><h2 id="servicos-title" class="h2">${gradTitle(ui.home.servicesH2)}</h2><p class="lead">${esc(ui.home.servicesLead)}</p></div>
    <div class="grid-auto grid-auto--290">${services
      .map((s, i) =>
        cardG(
          `${serviceVisual(lang, s.key)}<div class="service-copy"><h3 class="h3">${esc(s.name)}</h3><p class="muted">${esc(s.short)}</p></div>
<ul class="bullets">${s.bullets
            .map(
              (b, j) =>
                `<li><span class="bullet-icon">${icon(ICONS[s.bulletIcons[j] ?? "check"])}</span>${esc(b)}</li>`,
            )
            .join("")}</ul>
<a class="card-link" href="${esc(servicePath(lang, s.key))}">${esc(s.homeLink)}</a>`,
          "card-g--service",
          `data-reveal style="--reveal-delay:${i * 90}ms"`,
        ),
      )
      .join("")}</div>
  </div>
</section>`;
};

const methodSection = (lang: Locale): string => {
  const { ui, method } = getSiteContent(lang);
  return `<section class="section section--soft" id="metodo" aria-labelledby="metodo-title">
  <div class="wrap stack-lg">
    <div class="head" data-reveal><h2 id="metodo-title" class="h2">${gradTitle(ui.home.methodH2)}</h2></div>
    <ol class="steps">${method
      .map(
        ([t, d], i) =>
          `<li data-reveal style="--reveal-delay:${i * 85}ms"><span class="step-bar" style="width:${(i + 1) * 25}%"></span><h3 class="h3">${esc(t)}</h3><p class="muted">${esc(d)}</p></li>`,
      )
      .join("")}</ol>
    <div class="method-foot" data-reveal style="--reveal-delay:120ms">
      ${waBtn({ lang })}
    </div>
  </div>
</section>`;
};

const fxMark = (cls = ""): string =>
  `<svg class="fx-mark${cls}" viewBox="0 0 40 40"><path class="fx-part-1" d="M4 20A16 16 0 0 1 20 4v16z"/><circle class="fx-part-2" cx="29" cy="12" r="7"/><path class="fx-part-3" d="M4 23h32a16 16 0 0 1-32 0z"/></svg>`;

const kpi = (n: number, label: string, delta: string): string =>
  `<div class="fx-kpi"><small>${esc(label)}</small><b class="fx-count fx-count-${n}"></b><span>▲ ${esc(delta)}</span></div>`;

const googleWordmark = `<span class="fx-google"><b>G</b><b>o</b><b>o</b><b>g</b><b>l</b><b>e</b></span>`;

const differentialVisual = (lang: Locale, key: "miv" | "eventos" | "busca"): string => {
  const { visuals } = getSiteContent(lang);
  if (key === "miv") {
    const m = visuals.miv;
    return `<div class="service-stage" aria-hidden="true"><div class="fx fx--miv">
  <div class="fx-box fx-logo"><i class="fx-guide"></i>${fxMark()}<span class="fx-word">${esc(m.wordmark)}</span></div>
  <div class="fx-kv">${fxMark(" fx-mark--kv")}<span>${esc(m.kvLine1)}<br>${esc(m.kvLine2)}</span><b>${esc(m.kvCta)}</b></div>
  <div class="fx-icons">${(["pin", "call", "chat", "cart", "mail", "spark"] as const).map((n) => `<span>${icon(ICONS[n])}</span>`).join("")}</div>
</div></div>`;
  }
  if (key === "eventos") {
    const d = visuals.data;
    return `<div class="service-stage" aria-hidden="true"><div class="fx fx--data">
  <div class="fx-box fx-dash">
    <div class="fx-dash-head">${icon(ICONS.chart)}${esc(d.title)}<small>${esc(d.subtitle)}</small></div>
    <div class="fx-kpis">${d.kpis.map((item, idx) => kpi(idx + 1, item.label, item.delta)).join("")}</div>
    <div class="fx-graph"><svg viewBox="0 0 100 30" preserveAspectRatio="none"><path class="fx-area" d="M0 26 10 23 20 25 30 18 40 20 50 14 60 17 70 10 80 12 90 6 100 3V30H0z"/><path class="fx-trend" d="M0 26 10 23 20 25 30 18 40 20 50 14 60 17 70 10 80 12 90 6 100 3"/></svg></div>
  </div>
</div></div>`;
  }
  const f = visuals.find;
  return `<div class="service-stage" aria-hidden="true"><div class="fx fx--find">
  <div class="fx-tabs"><span class="fx-tab-1">${googleWordmark}</span><span class="fx-tab-2">${icon(ICONS.spark)}${esc(f.aiTab)}</span></div>
  <div class="fx-box fx-serp">
    <div class="fx-query">${icon(ICONS.search)}<span>${esc(f.query)}</span></div>
    <div class="fx-hit">
      <div class="fx-site">${fxMark()}<span>${esc(f.siteName)}<small>${esc(f.domain)}</small></span></div>
      <span class="fx-title">${esc(f.resultTitle)}</span>
      <span class="fx-meta"><em>${esc(f.rating)}</em> · ${esc(f.meta)}</span>
    </div>
    <div class="fx-miss"><i></i><i></i></div>
  </div>
  <div class="fx-box fx-chat">
    <span class="fx-ask">${esc(f.aiQuestion)}</span>
    <div class="fx-reply">${icon(ICONS.spark)}<p><span>${esc(f.aiReplyFirst.before)}<b>${esc(f.aiReplyFirst.bold)}</b>${esc(f.aiReplyFirst.after)}</span><span>${esc(f.aiReplySecond)}</span><span>${esc(f.aiReplyThird)}</span></p></div>
    <span class="fx-source">${fxMark()}${esc(f.domain)}</span>
  </div>
</div></div>`;
};

const differentialsSection = (lang: Locale): string => {
  const { ui, differentials } = getSiteContent(lang);
  return `<section class="section" id="diferenciais" aria-labelledby="diferenciais-title">
  <div class="wrap stack-lg">
    <div class="head head--center" data-reveal><h2 id="diferenciais-title" class="h2">${gradTitle(ui.home.differentialsH2)}</h2><p class="lead">${esc(ui.home.differentialsLead)}</p></div>
    <div class="grid-auto grid-auto--290">${differentials
      .map((d, i) =>
        cardG(
          `${differentialVisual(lang, d.key)}<div class="service-copy"><h3 class="h3">${esc(d.name)}</h3><p class="muted">${esc(d.short)}</p></div>
<ul class="bullets">${d.bullets.map(([name, text]) => `<li><span class="bullet-icon">${icon(ICONS[name])}</span>${esc(text)}</li>`).join("")}</ul>`,
          "card-g--service",
          `data-reveal style="--reveal-delay:${i * 90}ms"`,
        ),
      )
      .join("")}</div>
    <div class="method-foot method-foot--plain" data-reveal>
      ${waBtn({ lang })}
    </div>
  </div>
</section>`;
};

const projectLink = (p: PortfolioItem, lang: Locale): string => {
  const { ui } = getSiteContent(lang);
  return `<a class="pf-link" href="https://${esc(p.url)}" target="_blank" rel="noopener"><span>${esc(ui.home.visitPrefix)} ${esc(p.url)}</span><span class="pf-arrow" aria-hidden="true">↗</span></a>`;
};

const portfolioItem = (p: PortfolioItem, lang: Locale, delay = 0): string => `<article class="pf-item" data-reveal style="--reveal-delay:${delay}ms">
  <div class="pf-media">
    <button class="pf-frame pf-frame--btn" type="button" data-pf-frame aria-label="${esc(getSiteContent(lang).ui.home.zoomAriaPrefix)} ${esc(p.name)}">
      ${pfShot(p)}
    </button>
    ${pfZoom(p, lang)}
  </div>
  <div class="pf-body">
    <h3 class="h3">${esc(p.name)}</h3>
    <p class="muted">${esc(p.desc)}</p>
    ${projectLink(p, lang)}
  </div>
</article>`;

const portfolioSection = (lang: Locale): string => {
  const { ui, portfolio } = getSiteContent(lang);
  return `<section class="section" id="portfolio" aria-labelledby="portfolio-title">
  <div class="wrap stack-lg">
    <div class="head head--center" data-reveal><h2 id="portfolio-title" class="h2">${gradTitle(ui.home.portfolioH2)}</h2><p class="lead">${esc(ui.home.portfolioLead)}</p></div>
    <div class="pf-showcase">${portfolio.map((p, i) => portfolioItem(p, lang, i * 90)).join("")}</div>
  </div>
</section>`;
};

const casesSection = (lang: Locale): string => {
  const { cases } = getSiteContent(lang);
  if (!cases.enabled) return "";
  return `<section class="section section--night" id="casos" aria-label="${esc(cases.ariaLabel)}">
  <div class="wrap cases">
    <div class="case-big" data-reveal><span class="eyebrow eyebrow--dark">${esc(cases.label)}</span><span class="case-num grad-brand">${esc(cases.big)}</span><span class="case-caption">${esc(cases.bigCaption)}</span></div>
    <div class="case-side" data-reveal style="--reveal-delay:100ms"><p class="case-quote">“${esc(cases.quote)}”</p><span class="case-author">${esc(cases.author)}</span><div class="rule-grad"></div>
      <div class="case-metrics">${cases.metrics.map(([n, l]) => `<div><span class="case-metric">${esc(n)}</span><span class="case-author">${esc(l)}</span></div>`).join("")}</div></div>
  </div>
</section>`;
};

const contactSection = (lang: Locale): string => {
  const { ui } = getSiteContent(lang);
  return `<section class="section section--soft" id="contato" aria-labelledby="contato-title">
  <div class="wrap contact-grid">
    <div class="stack-md" data-reveal><h2 id="contato-title" class="h2">${gradTitle(ui.home.contactH2)}</h2><p class="lead">${esc(ui.home.contactLead)}</p><p class="place">${esc(ui.home.contactBadge)}</p></div>
    <div data-reveal style="--reveal-delay:100ms">${homeForm(lang)}</div>
  </div>
</section>`;
};

export const homePageContent = (lang: Locale) => {
  const { ui, method, portfolio } = getSiteContent(lang);
  const meta = LOCALE_META[lang];
  const pageUrl = absUrl(site.url, homePath(lang));

  return {
    home: true,
    active: "",
    main: [
      hero(lang),
      servicesSection(lang),
      methodSection(lang),
      differentialsSection(lang),
      portfolioSection(lang),
      casesSection(lang),
      contactSection(lang),
    ].join("\n"),
    footerHtml: footerSimple(lang),
    schema: [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: ui.home.seoTitle,
        description: ui.home.seoDescription,
        isPartOf: { "@id": `${base}/#website` },
        about: { "@id": `${base}/#organization` },
        inLanguage: meta.htmlLang,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".hero h1", ".hero p", "#servicos-title", "#metodo-title"],
        },
      },
      {
        "@type": "HowTo",
        name: `${ui.home.methodH2[0]}${ui.home.methodH2[1]}`,
        description: ui.home.servicesLead,
        step: method.map(([t, d], i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: t,
          text: d,
        })),
      },
      {
        "@type": "ItemList",
        name: `${ui.home.portfolioH2[0]}${ui.home.portfolioH2[1]}`,
        itemListElement: portfolio.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "CreativeWork",
            name: p.name,
            description: p.desc,
            url: `https://${p.url}`,
            image: absUrl(site.url, p.img),
          },
        })),
      },
    ],
  };
};

// ================================================================ SERVICES
const liCheck = (t: string): string => `<li>${checkDot}<span>${esc(t)}</span></li>`;

export const servicesPageContent = (lang: Locale) => {
  const { ui, services, method } = getSiteContent(lang);
  const meta = LOCALE_META[lang];
  const sp = ui.servicesPage;
  const pagePath = servicesPath(lang);

  const main = `
<section class="page-hero aurora">
  <div class="wrap stack-md">
    ${eyebrow(sp.breadcrumbRoot)}
    <h1 class="h1">${gradTitle(sp.h1)}</h1>
    <p class="lead lead--wide">${esc(sp.lead)}</p>
    <div>${waBtn({ lang })}</div>
  </div>
</section>
<section class="section section--tight" aria-label="${esc(sp.listAriaLabel)}">
  <div class="wrap">
    <ul class="service-rows">${services
      .map(
        (s) => `<li class="service-row" data-reveal>
      <span class="service-n">${esc(s.n)}</span>
      <div class="service-main"><h2>${esc(s.name)}</h2><p class="muted">${esc(s.long)}</p></div>
      <ul class="checks">${s.checks.map(liCheck).join("")}</ul>
      <a class="card-link service-go" href="${esc(servicePath(lang, s.key))}" aria-label="${esc(sp.viewServiceAriaPrefix)} ${esc(s.name)}">${esc(sp.viewServiceLabel)}</a>
    </li>`,
      )
      .join("")}</ul>
  </div>
</section>
<section class="section section--soft" aria-labelledby="como-title">
  <div class="wrap stack-lg">
    <div class="head" data-reveal><h2 id="como-title" class="h2-md">${gradTitle(sp.methodH2)}</h2></div>
    <ol class="steps">${method
      .map(
        ([t, , short], i) =>
          `<li data-reveal style="--reveal-delay:${i * 85}ms"><span class="step-bar" style="width:${(i + 1) * 25}%"></span><h3 class="h3">${esc(t)}</h3><p class="muted">${esc(short)}</p></li>`,
      )
      .join("")}</ol>
  </div>
</section>
${ctaBand({ lang })}`;

  return {
    active: "servicos",
    main,
    schema: [
      breadcrumbSchema([
        { name: getBlogUI(lang).homeBreadcrumb, path: homePath(lang) },
        { name: sp.breadcrumbRoot, path: pagePath },
      ]),
      {
        "@type": "CollectionPage",
        name: sp.seoTitle,
        url: absUrl(site.url, pagePath),
        inLanguage: meta.htmlLang,
        isPartOf: { "@id": `${base}/#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: services.map((s, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: absUrl(site.url, servicePath(lang, s.key)),
            name: s.name,
            description: s.long,
          })),
        },
      },
    ],
  };
};

const typesSection = (s: ServiceItem): string => `<section class="section section--tight" aria-labelledby="tipos-title">
  <div class="wrap stack-lg">
    <div class="head" data-reveal>${eyebrow(s.typesTitle)}<h2 id="tipos-title" class="h2-md">${esc(s.typesH2)}</h2></div>
    <div class="grid-auto grid-auto--290">${s.types
      .map(
        ([t, d], i) =>
          cardG(
            `<span class="eyebrow">0${i + 1}</span><h3 class="h3">${esc(t)}</h3><p class="muted">${esc(d)}</p>`,
            "card-g--service",
            `data-reveal style="--reveal-delay:${i * 85}ms"`,
          ),
      )
      .join("")}</div>
  </div>
</section>`;

const portfolioStrip = (lang: Locale): string => {
  const { ui, portfolio } = getSiteContent(lang);
  const sp = ui.servicesPage;
  return `<section class="section section--soft" aria-labelledby="pf-title">
  <div class="wrap stack-lg">
    <div class="head head--row" data-reveal><div class="stack-md">${eyebrow(ui.footer.portfolioLabel)}<h2 id="pf-title" class="h2-md">${esc(sp.portfolioStripTitle)}</h2></div><a class="card-link" href="${esc(homePath(lang))}#portfolio">${esc(sp.viewAll)}</a></div>
    <ul class="mockups">${portfolio
      .map(
        (p) =>
          `<li><a href="https://${esc(p.url)}" target="_blank" rel="noopener" aria-label="${esc(ui.home.visitPrefix)} ${esc(p.url)} ${esc(sp.visitAriaSuffix)}">${pfShot(p)}<h3>${esc(p.name)}</h3><span class="eyebrow">${esc(p.segment)}</span></a></li>`,
      )
      .join("")}</ul>
  </div>
</section>`;
};

const processSection = (s: ServiceItem, lang: Locale): string => {
  const sp = getSiteContent(lang).ui.servicesPage;
  return `<section class="section section--soft" aria-labelledby="proc-title">
  <div class="wrap stack-lg">
    <div class="head" data-reveal><h2 id="proc-title" class="h2-md">${esc(sp.processTitle)}</h2></div>
    <ol class="steps">${(s.process ?? [])
      .map(
        ([t, d], i) =>
          `<li data-reveal style="--reveal-delay:${i * 85}ms"><span class="step-bar" style="width:${(i + 1) * 25}%"></span><h3 class="h3">${esc(t)}</h3><p class="muted">${esc(d)}</p></li>`,
      )
      .join("")}</ol>
  </div>
</section>`;
};

export const servicePageContent = (lang: Locale, s: ServiceItem) => {
  const { ui } = getSiteContent(lang);
  const meta = LOCALE_META[lang];
  const sp = ui.servicesPage;
  const pagePath = servicePath(lang, s.key);
  const url = absUrl(site.url, pagePath);

  const main = `
<section class="page-hero aurora">
  <div class="wrap hero-split">
    <div class="stack-md">
      ${breadcrumb([{ label: sp.breadcrumbRoot, href: servicesPath(lang) }, { label: s.name }], lang)}
      <h1 class="h1">${gradTitle(s.h1)}</h1>
      <p class="lead">${esc(s.sub)}</p>
      <div class="btn-row">${waBtn({ lang })}${ghostBtn({ href: `${homePath(lang)}#portfolio`, label: sp.viewPortfolio, cls: "hide-sm" })}</div>
    </div>
    <div class="card-g card-g--include"><div class="card-g-in"><h2 class="h3">${esc(sp.includedTitle)}</h2><ul class="checks checks--lg">${s.included.map(liCheck).join("")}</ul></div></div>
  </div>
</section>
${typesSection(s)}
${s.showPortfolio ? portfolioStrip(lang) : processSection(s, lang)}
<section class="section" aria-labelledby="faq-title">
  <div class="wrap faq-grid">
    <div class="head" data-reveal><h2 id="faq-title" class="h2-md">${esc(sp.faqTitle)}</h2></div>
    ${faq(s.faq)}
  </div>
</section>
${ctaBand({ lang, title: s.cta[0], text: s.cta[1] })}`;

  return {
    active: "servicos",
    main,
    schema: [
      breadcrumbSchema([
        { name: getBlogUI(lang).homeBreadcrumb, path: homePath(lang) },
        { name: sp.breadcrumbRoot, path: servicesPath(lang) },
        { name: s.name, path: pagePath },
      ]),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.name,
        serviceType: s.name,
        description: s.seoDescription,
        url,
        provider: { "@id": `${base}/#organization` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: s.typesTitle,
          itemListElement: s.types.map(([t, d]) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: t,
              description: d,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: s.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@type": "WebPage",
        url,
        name: s.seoTitle,
        description: s.seoDescription,
        inLanguage: meta.htmlLang,
        isPartOf: { "@id": `${base}/#website` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".h1", ".page-hero .lead", ".faq-item"],
        },
      },
    ],
  };
};

// ===================================================================== BLOG
export const blogIndexContent = (lang: Locale) => {
  const ui = getBlogUI(lang);
  const categories = getBlogCategories(lang);
  const sortedPosts = [...getBlogPosts(lang)].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
  const featuredPost = sortedPosts.find((p) => p.featured) ?? sortedPosts[0];
  const otherPosts = sortedPosts.filter((p) => p !== featuredPost);
  const meta = LOCALE_META[lang];
  const pagePath = blogPath(lang);
  const [t0, t1, t2] = ui.heroTitle;

  const main = `
<section class="page-hero aurora">
  <div class="wrap stack-md">
    ${eyebrow(ui.eyebrow)}
    <h1 class="h1">${esc(t0)}<span class="grad-text">${esc(t1)}</span>${esc(t2)}</h1>
    <p class="lead lead--wide">${esc(ui.heroLead)}</p>
  </div>
</section>
<section class="section section--tight" aria-label="${esc(ui.articlesAriaLabel)}">
  <div class="wrap stack-lg">
    <div class="filters" role="group" aria-label="${esc(ui.filterAriaLabel)}">
      <button class="chip is-active" type="button" data-filter="all" aria-pressed="true">${esc(ui.allFilter)}</button>
      ${categories.map((c) => `<button class="chip" type="button" data-filter="${esc(c.key)}" aria-pressed="false">${esc(c.label)}</button>`).join("")}
    </div>
    <article class="featured" data-reveal>
      <a href="${esc(blogPath(lang, featuredPost.slug))}" class="featured-cover" aria-hidden="true" tabindex="-1">${cover(featuredPost.cover, "cover--wide")}</a>
      <div class="featured-body">
        <span class="tag">${esc(ui.featuredLabel)} · ${esc(categoryOf(featuredPost.category, lang).singular)}</span>
        <h2><a href="${esc(blogPath(lang, featuredPost.slug))}">${esc(featuredPost.title)}</a></h2>
        <p class="muted">${esc(featuredPost.excerpt)}</p>
        <span class="meta">${fmtDate(featuredPost.date, lang)} · ${readTime(featuredPost.minutes, lang)}</span>
        <a class="card-link" href="${esc(blogPath(lang, featuredPost.slug))}">${esc(ui.readPrefix)} ${esc(categoryOf(featuredPost.category, lang).singular.toLowerCase())} →</a>
      </div>
    </article>
    <hr class="divider">
    <div class="post-grid" data-post-grid data-page-size="6">${otherPosts.map((p, i) => postCard(p, lang, { delay: (i % 3) * 70 })).join("")}</div>
    <p class="empty" data-empty hidden>${esc(ui.emptyCategory)}</p>
    <div class="center"><button class="btn-ghost" type="button" data-more hidden>${esc(ui.loadMore)}</button></div>
    ${newsletter(lang)}
  </div>
</section>`;

  return {
    active: "blog",
    main,
    schema: [
      breadcrumbSchema([
        { name: ui.homeBreadcrumb, path: homePath(lang) },
        { name: ui.blogBreadcrumb, path: pagePath },
      ]),
      {
        "@type": "Blog",
        name: ui.blogName,
        url: absUrl(site.url, pagePath),
        inLanguage: meta.htmlLang,
        publisher: { "@id": `${base}/#organization` },
        blogPost: sortedPosts.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          description: p.excerpt,
          datePublished: p.date,
          url: absUrl(site.url, blogPath(lang, p.slug)),
        })),
      },
    ],
  };
};

export const sidebarShare = (
  title: string,
  url: string,
  shareTitle: string,
  copyLinkLabel: string,
): string => `<div class="side-block"><h2 class="side-title">${esc(shareTitle)}</h2>
  <div class="share">
    <a href="https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}" target="_blank" rel="noopener">WhatsApp</a>
    <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}" target="_blank" rel="noopener">LinkedIn</a>
    <button type="button" data-copy="${esc(url)}">${esc(copyLinkLabel)}</button>
  </div></div>`;

export const toc = (body: string, title: string): string => {
  const hs = headingsOf(body);
  return hs.length
    ? `<div class="side-block"><h2 class="side-title">${esc(title)}</h2><ol class="toc">${hs.map((h) => `<li><a href="#${esc(h.id)}">${esc(h.text)}</a></li>`).join("")}</ol></div>`
    : "";
};

export const postPageContent = (lang: Locale, p: BlogPost) => {
  const ui = getBlogUI(lang);
  const allPosts = getBlogPosts(lang);
  const cat = categoryOf(p.category, lang);
  const meta = LOCALE_META[lang];
  const pagePath = blogPath(lang, p.slug);
  const url = absUrl(site.url, pagePath);
  const more = allPosts
    .filter((x) => x.slug !== p.slug)
    .sort(
      (a, b) =>
        Number(b.category === p.category) - Number(a.category === p.category) ||
        b.date.localeCompare(a.date),
    )
    .slice(0, 3);

  const main = `
<div class="read-progress" data-read-progress aria-hidden="true"></div>
<article>
<header class="article-head aurora">
  <div class="wrap-narrow stack-md center-text">
    ${breadcrumb([{ label: ui.blogBreadcrumb, href: blogPath(lang) }, { label: cat.label }], lang)}
    <span class="tag tag--solo">${esc(cat.singular)}</span>
    <h1 class="h1-article">${esc(p.title)}</h1>
    <p class="lead">${esc(p.excerpt)}</p>
    <div class="byline"><span class="avatar" aria-hidden="true"></span><span><b>${esc(ui.teamAuthor)}</b><br><span class="meta">${fmtDate(p.date, lang)} · ${readTime(p.minutes, lang)}</span></span></div>
  </div>
</header>
<div class="wrap-article">
  ${cover(p.cover, "cover--hero")}
  <div class="article-layout">
    <aside class="article-side" aria-label="${esc(ui.inThisArticle)}">
      <div class="side-sticky">${toc(p.body, ui.inThisArticle)}${sidebarShare(p.title, url, ui.shareTitle, ui.copyLink)}</div>
    </aside>
    <div class="prose">
      ${p.body}
      <ul class="tags" aria-label="${esc(ui.tagsAriaLabel)}">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    </div>
  </div>
</div>
</article>
<section class="section section--soft" aria-labelledby="more-title">
  <div class="wrap stack-lg">
    <div class="head head--row"><h2 id="more-title" class="h2-md">${esc(ui.keepReading)}</h2><a class="card-link" href="${esc(blogPath(lang))}">${esc(ui.viewBlog)}</a></div>
    <div class="post-grid post-grid--3">${more.map((m, i) => postCard(m, lang, { delay: i * 70 })).join("")}</div>
  </div>
</section>
${ctaBand({ lang })}`;

  return {
    active: "blog",
    main,
    schema: [
      breadcrumbSchema([
        { name: ui.homeBreadcrumb, path: homePath(lang) },
        { name: ui.blogBreadcrumb, path: blogPath(lang) },
        { name: p.title, path: pagePath },
      ]),
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: p.title,
        description: p.excerpt,
        articleSection: cat.label,
        datePublished: p.date,
        dateModified: p.date,
        timeRequired: `PT${p.minutes}M`,
        inLanguage: meta.htmlLang,
        mainEntityOfPage: url,
        keywords: p.tags.join(", "),
        author: { "@type": "Organization", name: ui.teamAuthor, url: base },
        publisher: { "@id": `${base}/#organization` },
        image: absUrl(site.url, "/assets/og-image.jpg"),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".h1-article", ".article-head .lead", ".prose h2"],
        },
      },
    ],
  };
};

// ================================================================== ACADEMY
const artKey = (a: AcademyArticle): string => `${a.trilha}/${a.slug}`;
const artUrl = (lang: Locale, a: AcademyArticle): string =>
  academyPath(lang, `${a.trilha}/${a.slug}`);
const glossHref = (lang: Locale, term: string): string =>
  `${glossaryPath(lang)}#${slugify(term)}`;

export const academyIndexContent = (lang: Locale) => {
  const ui = getAcademyUI(lang);
  const trilhas = getAcademyTrilhas(lang);
  const articles = getAcademyArticles(lang);
  const glossary = getAcademyGlossary(lang);
  const startHere = getAcademyStartHere(lang);
  const popularSearches = getAcademyPopularSearches(lang);
  const popularGlossary = getAcademyPopularGlossary(lang);
  const meta = LOCALE_META[lang];
  const pagePath = academyPath(lang);

  const byKey = Object.fromEntries(articles.map((a) => [artKey(a), a]));
  const inTrilha = (slug: string) => articles.filter((a) => a.trilha === slug);
  const countArt = (n: number) =>
    `${n} ${n === 1 ? ui.articleSingular : ui.articlePlural}`;
  const firstTrilha = trilhas[0];

  const searchData = [
    ...articles.map((a) => ({
      t: a.title,
      k: ui.searchKindArticle,
      u: artUrl(lang, a),
      d: a.lead,
    })),
    ...glossary.map((g) => ({
      t: g.term,
      k: ui.searchKindGlossary,
      u: g.article ? academyPath(lang, g.article) : glossHref(lang, g.term),
      d: g.def,
    })),
  ];

  const main = `
<section class="academy-hero aurora aurora--dark">
  <div class="wrap stack-md">
    <span class="eyebrow eyebrow--dark">${esc(ui.eyebrow)}</span>
    <h1 class="h1 h1--dark">${esc(ui.heroTitle[0])}<span class="grad-brand">${esc(ui.heroTitle[1])}</span></h1>
    <p class="lead lead--dark lead--wide">${esc(ui.heroLead)}</p>
    <div class="search" data-search>
      <form class="search-form" role="search" action="${esc(glossaryPath(lang))}" autocomplete="off">
        <label class="sr-only" for="academy-q">${esc(ui.searchLabel)}</label>
        <input id="academy-q" name="q" type="search" placeholder="${esc(ui.searchPlaceholder)}" autocomplete="off" aria-controls="academy-results" aria-expanded="false">
        <button type="submit" class="search-btn">${esc(ui.searchButton)}</button>
      </form>
      <ul class="search-results" id="academy-results" role="listbox" hidden></ul>
      <script type="application/json" id="academy-index">${JSON.stringify(searchData).replace(/</g, "\\u003c")}</script>
    </div>
    <div class="popular"><span class="sr-only">${esc(ui.popularSearchesSr)}</span>${popularSearches.map((t) => `<button type="button" class="chip chip--dark" data-term="${esc(t)}">${esc(t)}</button>`).join("")}</div>
  </div>
</section>

<section class="section" aria-labelledby="trilhas-title">
  <div class="wrap stack-lg">
    <div class="head" data-reveal>${eyebrow(ui.tracksEyebrow)}<h2 id="trilhas-title" class="h2-md">${esc(ui.tracksTitle)}</h2></div>
    <div class="grid-3">${trilhas
      .map((t, i) =>
        cardG(
          `<div class="trilha-top"><span class="eyebrow">${esc(t.n)}</span><span class="eyebrow">${esc(countArt(inTrilha(t.slug).length))}</span></div><h3 class="h3">${esc(t.name)}</h3><p class="muted">${esc(t.desc)}</p><a class="card-link" href="${esc(academyPath(lang, t.slug))}">${esc(ui.viewTrack)}</a>`,
          "card-g--trilha",
          `data-reveal style="--reveal-delay:${i * 70}ms"`,
        ),
      )
      .join("")}
      ${
        firstTrilha
          ? `<div class="trilha-dark aurora aurora--dark" data-reveal><h3 class="h3">${esc(ui.unsureTitle)}</h3><p>${esc(ui.unsureTextPrefix)} ${inTrilha(firstTrilha.slug).length} ${esc(ui.unsureTextSuffix)}</p><a class="card-link card-link--dark" href="${esc(academyPath(lang, firstTrilha.slug))}">${esc(ui.startNow)}</a></div>`
          : ""
      }
    </div>
  </div>
</section>

<section class="section section--soft" aria-labelledby="start-title">
  <div class="wrap start-grid">
    <div class="head" data-reveal>${eyebrow(ui.startHereEyebrow)}<h2 id="start-title" class="h2-md">${esc(ui.startHereTitle)}</h2><p class="lead">${esc(ui.startHereLead)}</p></div>
    <ol class="start-list">${startHere
      .map((k, i) => {
        const a = byKey[k];
        if (!a) return "";
        return `<li><a href="${esc(artUrl(lang, a))}"><span class="start-n">${i + 1}</span><span class="start-t">${esc(a.title)}</span><span class="muted">${a.minutes} min</span></a></li>`;
      })
      .join("")}</ol>
  </div>
</section>

<section class="section" aria-labelledby="gloss-title">
  <div class="wrap stack-lg">
    <div class="head head--row" data-reveal><div class="stack-md">${eyebrow(ui.glossaryEyebrow)}<h2 id="gloss-title" class="h2-md">${esc(ui.glossaryTitle)}</h2></div><a class="card-link" href="${esc(glossaryPath(lang))}">${esc(ui.viewGlossary)}</a></div>
    <ul class="gloss-grid">${popularGlossary
      .map((term) => glossary.find((g) => g.term === term))
      .filter((g): g is NonNullable<typeof g> => Boolean(g))
      .map(
        (g) =>
          `<li><a class="gloss-card" href="${esc(g.article ? academyPath(lang, g.article) : glossHref(lang, g.term))}"><b>${esc(g.term)}</b><span>${esc(g.def)}</span></a></li>`,
      )
      .join("")}</ul>
  </div>
</section>
${ctaBand({ lang, title: ui.ctaDefaultTitle, text: ui.ctaDefaultText })}`;

  return {
    active: "academy",
    main,
    schema: [
      breadcrumbSchema([
        { name: ui.homeBreadcrumb, path: homePath(lang) },
        { name: ui.academyBreadcrumb, path: pagePath },
      ]),
      {
        "@type": "CollectionPage",
        name: ui.collectionSchemaName,
        url: absUrl(site.url, pagePath),
        inLanguage: meta.htmlLang,
        isPartOf: { "@id": `${base}/#website` },
        hasPart: trilhas.map((t) => ({
          "@type": "Course",
          name: `${ui.trackSchemaPrefix} ${t.name}`,
          description: t.desc,
          url: absUrl(site.url, academyPath(lang, t.slug)),
          provider: { "@id": `${base}/#organization` },
        })),
      },
    ],
  };
};

export const trilhaPageContent = (lang: Locale, t: Trilha) => {
  const ui = getAcademyUI(lang);
  const articles = getAcademyArticles(lang);
  const list = articles.filter((a) => a.trilha === t.slug);
  const countArt = `${list.length} ${list.length === 1 ? ui.articleSingular : ui.articlePlural}`;
  const meta = LOCALE_META[lang];
  const pagePath = academyPath(lang, t.slug);

  const main = `
<section class="page-hero aurora">
  <div class="wrap stack-md">
    ${breadcrumb([{ label: ui.academyBreadcrumb, href: academyPath(lang) }, { label: t.name }], lang)}
    <h1 class="h1">${esc(t.name)} <span class="grad-text">${esc(ui.trackHeroSuffix)}</span></h1>
    <p class="lead lead--wide">${esc(t.desc)} ${esc(countArt)} ${esc(ui.trackLeadSuffix)}</p>
  </div>
</section>
<section class="section section--tight" aria-label="${esc(ui.trackArticlesAria)}">
  <div class="wrap">
    <ol class="trilha-list">${list
      .map(
        (a, i) =>
          `<li><a href="${esc(artUrl(lang, a))}"><span class="start-n">${i + 1}</span><span class="trilha-item"><b>${esc(a.title)}</b><span class="muted">${esc(a.lead)}</span></span><span class="meta">${esc(a.level)} · ${a.minutes} min</span></a></li>`,
      )
      .join("")}</ol>
  </div>
</section>
${ctaBand({ lang, title: ui.ctaDefaultTitle, text: ui.ctaDefaultText })}`;

  return {
    active: "academy",
    main,
    schema: [
      breadcrumbSchema([
        { name: ui.homeBreadcrumb, path: homePath(lang) },
        { name: ui.academyBreadcrumb, path: academyPath(lang) },
        { name: t.name, path: pagePath },
      ]),
      {
        "@type": "Course",
        name: `${ui.trackSchemaPrefix} ${t.name} | ${ui.eyebrow}`,
        description: t.desc,
        url: absUrl(site.url, pagePath),
        inLanguage: meta.htmlLang,
        provider: { "@id": `${base}/#organization` },
        hasPart: list.map((a, idx) => ({
          "@type": "LearningResource",
          position: idx + 1,
          name: a.title,
          description: a.lead,
          url: absUrl(site.url, artUrl(lang, a)),
        })),
      },
    ],
  };
};

const formulaBox = ([label, expr]: [string, string]): string =>
  `<div class="formula aurora aurora--dark"><span class="eyebrow eyebrow--dark">${esc(label)}</span><p>${esc(expr)}</p></div>`;

export const articlePageContent = (lang: Locale, a: AcademyArticle) => {
  const ui = getAcademyUI(lang);
  const trilhas = getAcademyTrilhas(lang);
  const articles = getAcademyArticles(lang);
  const glossary = getAcademyGlossary(lang);
  const meta = LOCALE_META[lang];
  const t = trilhas.find((x) => x.slug === a.trilha) ?? trilhas[0];
  const list = articles.filter((x) => x.trilha === a.trilha);
  const idx = list.findIndex((x) => x.slug === a.slug);
  const prev = idx > 0 ? list[idx - 1] : undefined;
  const next = idx >= 0 ? list[idx + 1] : undefined;
  const pagePath = artUrl(lang, a);
  const url = absUrl(site.url, pagePath);
  const body = a.body.replace("{{formula}}", a.formula ? formulaBox(a.formula) : "");
  const related = (a.related ?? []).filter((r) =>
    glossary.some((g) => g.term.toLowerCase() === r.toLowerCase()),
  );

  const trilhaBox = `<div class="side-block side-trilha" data-trilha="${esc(a.trilha)}">
    <h2 class="side-title">${esc(ui.inThisTrack)} · ${esc(t.name)}</h2>
    <ol class="trilha-steps">${list
      .map(
        (x) =>
          `<li data-key="${esc(artKey(x))}"${x.slug === a.slug ? ' class="is-current" aria-current="page"' : ""}><span class="dot" aria-hidden="true"></span>${x.slug === a.slug ? `<span>${esc(x.title)}</span>` : `<a href="${esc(artUrl(lang, x))}">${esc(x.title)}</a>`}</li>`,
      )
      .join("")}</ol>
    <div class="progress" role="progressbar" aria-label="${esc(ui.trackProgressAria)}" aria-valuemin="0" aria-valuemax="${list.length}" aria-valuenow="0"><span class="progress-bar" style="width:0%"></span></div>
    <span class="meta" data-progress-label>0 ${esc(ui.progressOf)} ${list.length} ${esc(ui.progressCompleted)}</span>
  </div>`;

  const main = `
<div class="read-progress" data-read-progress aria-hidden="true"></div>
<article>
<header class="article-head article-head--bordered aurora">
  <div class="wrap-article stack-md">
    ${breadcrumb([{ label: ui.academyBreadcrumb, href: academyPath(lang) }, { label: t.name, href: academyPath(lang, t.slug) }, { label: a.title }], lang)}
    <div class="badges"><span class="badge">${esc(a.level)}</span><span class="badge badge--ghost">${a.minutes} ${esc(ui.readTimeSuffix)}</span></div>
    <h1 class="h1-article">${gradTitle(a.h1)}</h1>
    <p class="lead">${esc(a.lead)}</p>
  </div>
</header>
<div class="wrap-article academy-layout">
  <div class="prose">
    <div class="summary"><h2>${esc(ui.quickSummary)}</h2><ul class="checks">${a.summary.map((s) => `<li>${checkDot}<span>${esc(s)}</span></li>`).join("")}</ul></div>
    ${body}
    ${related.length ? `<div class="related"><h2>${esc(ui.relatedTerms)}</h2><ul class="chips-static">${related.map((r) => `<li><a class="chip-static" href="${esc(glossHref(lang, r))}">${esc(r.charAt(0).toUpperCase() + r.slice(1))}</a></li>`).join("")}</ul></div>` : ""}
    <div class="done-row"><button type="button" class="btn-ghost" data-done="${esc(artKey(a))}" aria-pressed="false">${esc(ui.markCompleted)}</button></div>
    <nav class="pager" aria-label="${esc(ui.trackNavAria)}">
      ${prev ? `<a class="pager-prev" href="${esc(artUrl(lang, prev))}"><span class="meta">${esc(ui.previous)}</span><b>${esc(prev.title)}</b></a>` : "<span></span>"}
      ${next ? `<a class="pager-next" href="${esc(artUrl(lang, next))}"><span class="meta">${esc(ui.next)}</span><b>${esc(next.title)}</b></a>` : `<a class="pager-next" href="${esc(academyPath(lang))}"><span class="meta">${esc(ui.endOfTrack)}</span><b>${esc(ui.backToAcademy)}</b></a>`}
    </nav>
  </div>
  <aside class="academy-side" aria-label="${esc(ui.trackAndTocAria)}">
    <div class="side-sticky">${trilhaBox}${toc(body, ui.inThisArticle)}${sidebarShare(a.title, url, ui.shareTitle, ui.copyLink)}</div>
  </aside>
</div>
</article>
${ctaBand({ lang, title: a.trilhaId === "metrics" ? ui.ctaMetricsTitle : ui.ctaArticleTitle, text: ui.ctaArticleText })}`;

  return {
    active: "academy",
    main,
    schema: [
      breadcrumbSchema([
        { name: ui.homeBreadcrumb, path: homePath(lang) },
        { name: ui.academyBreadcrumb, path: academyPath(lang) },
        { name: t.name, path: academyPath(lang, t.slug) },
        { name: a.title, path: pagePath },
      ]),
      {
        "@type": ["TechArticle", "LearningResource"],
        "@id": `${url}#article`,
        headline: a.title,
        name: a.title,
        description: a.lead,
        educationalLevel: a.level,
        timeRequired: `PT${a.minutes}M`,
        teaches: a.summary,
        inLanguage: meta.htmlLang,
        mainEntityOfPage: url,
        isPartOf: {
          "@type": "Course",
          name: `${ui.trackSchemaPrefix} ${t.name}`,
          url: absUrl(site.url, academyPath(lang, t.slug)),
        },
        author: { "@id": `${base}/#organization` },
        publisher: { "@id": `${base}/#organization` },
        image: absUrl(site.url, "/assets/og-image.jpg"),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".h1-article", ".article-head .lead", ".summary"],
        },
      },
    ],
  };
};

export const glossaryPageContent = (lang: Locale) => {
  const ui = getAcademyUI(lang);
  const glossary = getAcademyGlossary(lang);
  const meta = LOCALE_META[lang];
  const sortedTerms = [...glossary].sort((x, y) =>
    x.term.localeCompare(y.term, meta.dateLocale),
  );
  const letters = [...new Set(sortedTerms.map((g) => g.term[0].toUpperCase()))];
  const pagePath = glossaryPath(lang);
  const glossUrl = absUrl(site.url, pagePath);

  const main = `
<section class="page-hero aurora">
  <div class="wrap stack-md">
    ${breadcrumb([{ label: ui.academyBreadcrumb, href: academyPath(lang) }, { label: ui.glossaryBreadcrumb }], lang)}
    <h1 class="h1">${gradTitle(ui.glossaryHeroTitle)}</h1>
    <p class="lead lead--wide">${esc(ui.glossaryHeroLead)}</p>
    <nav class="az" aria-label="${esc(ui.glossaryLettersAria)}">${letters.map((l) => `<a href="#letra-${esc(l)}">${esc(l)}</a>`).join("")}</nav>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap stack-lg">${letters
    .map(
      (l) => `<div class="az-group" id="letra-${esc(l)}"><h2 class="az-letter">${esc(l)}</h2><dl>${sortedTerms
        .filter((g) => g.term[0].toUpperCase() === l)
        .map(
          (g) =>
            `<div class="az-term" id="${slugify(g.term)}"><dt>${esc(g.term)}</dt><dd>${esc(g.def)}${g.article ? ` <a href="${esc(academyPath(lang, g.article))}">${esc(ui.glossaryReadArticle)}</a>` : ""}</dd></div>`,
        )
        .join("")}</dl></div>`,
    )
    .join("")}</div>
</section>
${ctaBand({ lang, title: ui.ctaDefaultTitle, text: ui.ctaDefaultText })}`;

  return {
    active: "academy",
    main,
    schema: [
      breadcrumbSchema([
        { name: ui.homeBreadcrumb, path: homePath(lang) },
        { name: ui.academyBreadcrumb, path: academyPath(lang) },
        { name: ui.glossaryBreadcrumb, path: pagePath },
      ]),
      {
        "@type": "DefinedTermSet",
        "@id": `${glossUrl}#glossary`,
        name: ui.glossarySchemaName,
        description: ui.glossarySchemaDescription,
        url: glossUrl,
        inLanguage: meta.htmlLang,
        hasDefinedTerm: sortedTerms.map((g) => ({
          "@type": "DefinedTerm",
          name: g.term,
          description: g.def,
          url: `${glossUrl}#${slugify(g.term)}`,
          inDefinedTermSet: `${glossUrl}#glossary`,
        })),
      },
    ],
  };
};

// ================================================================== CONTACT
export const contactPageContent = (lang: Locale) => {
  const { ui } = getSiteContent(lang);
  const meta = LOCALE_META[lang];
  const c = site.contact;
  const cp = ui.contactPage;
  const pagePath = contactPath(lang);

  const channels = [
    {
      label: ui.wa.navLabel,
      value: c.whatsappDisplay,
      sub: cp.waSub,
      href: getWaLink(lang, ui.wa.contactMessage),
      ext: true,
    },
    { label: cp.emailLabel, value: c.email, sub: "", href: `mailto:${c.email}`, ext: false },
    { label: "Instagram", value: c.instagramHandle, sub: "", href: c.instagramUrl, ext: true },
    { label: ui.availabilityLabel, value: ui.availabilityValue, sub: ui.hours, href: "", ext: false },
  ];

  const main = `
<section class="page-hero aurora">
  <div class="wrap contact-grid contact-grid--page">
    <div class="stack-md">
      ${eyebrow(ui.footer.contactTitle)}
      <h1 class="h1">${gradTitle(cp.h1)}</h1>
      <p class="lead">${esc(cp.lead)}</p>
      <ul class="channels">${channels
        .map((ch) => {
          const inner = `<span class="eyebrow">${esc(ch.label)}</span><span class="channel-value">${esc(ch.value)}</span>${ch.sub ? `<span class="muted small">${esc(ch.sub)}</span>` : ""}`;
          return ch.href
            ? `<li><a class="channel" href="${esc(ch.href)}"${ch.ext ? ' target="_blank" rel="noopener"' : ""}><span class="channel-text">${inner}</span><span class="channel-go" aria-hidden="true">→</span></a></li>`
            : `<li><div class="channel"><span class="channel-text">${inner}</span></div></li>`;
        })
        .join("")}</ul>
    </div>
    ${contactForm(lang)}
  </div>
</section>`;

  return {
    active: "contato",
    main,
    schema: [
      breadcrumbSchema([
        { name: getBlogUI(lang).homeBreadcrumb, path: homePath(lang) },
        { name: ui.footer.contactTitle, path: pagePath },
      ]),
      {
        "@type": "ContactPage",
        name: cp.seoTitle,
        url: absUrl(site.url, pagePath),
        inLanguage: meta.htmlLang,
        isPartOf: { "@id": `${base}/#website` },
        mainEntity: { "@id": `${base}/#organization` },
      },
    ],
  };
};

// ============================================================ ABOUT & TERMS
export const companyPageContent = (lang: Locale, key: CompanyPageKey) => {
  const page = COMPANY_PAGES[key][lang];
  const pagePath = companyPath(lang, key);

  return {
    active: "",
    main: `<section class="page-hero aurora">
  <div class="wrap stack-md">
    <h1 class="h1">${gradTitle(page.h1)}</h1>
    <p class="lead lead--wide">${esc(page.lead)}</p>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap"><div class="prose">${page.sections
    .map(
      (s) =>
        `<h2>${esc(s.title)}</h2>${s.paragraphs.map((t) => `<p>${esc(t)}</p>`).join("")}`,
    )
    .join("")}</div></div>
</section>`,
    schema: [
      breadcrumbSchema([
        { name: getBlogUI(lang).homeBreadcrumb, path: homePath(lang) },
        { name: page.label, path: pagePath },
      ]),
      {
        "@type": key === "about" ? "AboutPage" : "WebPage",
        name: page.seoTitle,
        description: page.seoDescription,
        url: absUrl(site.url, pagePath),
        inLanguage: LOCALE_META[lang].htmlLang,
        isPartOf: { "@id": `${base}/#website` },
        about: { "@id": `${base}/#organization` },
      },
    ],
  };
};

// =========================================================== THANKS & 404
export const notFoundPageContent = (lang: Locale) => {
  const { notFound } = getSiteContent(lang).ui;
  return {
    active: "",
    main: `<section class="page-hero aurora">
  <div class="wrap stack-md">
    ${eyebrow("404")}
    <h1 class="h1">${gradTitle(notFound.h1)}</h1>
    <p class="lead">${esc(notFound.lead)}</p>
    <div class="btn-row">${btn({ lang, href: homePath(lang), label: notFound.backHome })}${ghostBtn({ href: contactPath(lang), label: notFound.contactCta })}</div>
  </div>
</section>`,
    schema: [],
  };
};

export const thanksPageContent = (lang: Locale) => {
  const { thanksPage } = getSiteContent(lang).ui;
  return {
    active: "",
    main: `<section class="page-hero aurora">
  <div class="wrap stack-md">
    <span class="check-big" aria-hidden="true">✓</span>
    ${eyebrow(thanksPage.eyebrow)}
    <h1 class="h1">${gradTitle(thanksPage.h1)}</h1>
    <p class="lead">${esc(thanksPage.lead)}</p>
    <div class="btn-row">
      ${btn({ lang, href: homePath(lang), label: thanksPage.backHome })}
      ${waBtn({ lang, label: thanksPage.waCta })}
    </div>
  </div>
</section>`,
    schema: [],
  };
};
