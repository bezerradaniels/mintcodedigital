// Mintcode Academy content (tracks, articles, and glossary) localized for global audiences in EN, PT, and ES.

export type Locale = "en" | "pt" | "es";

export interface Trilha {
  id: string;
  slug: string;
  n: string;
  name: string;
  desc: string;
}

export interface AcademyArticle {
  id: string;
  trilhaId: string;
  trilha: string;
  slug: string;
  title: string;
  h1: [string, string];
  level: string;
  minutes: number;
  lead: string;
  summary: string[];
  formula?: [string, string];
  related: string[];
  body: string;
}

export interface GlossaryItem {
  id: string;
  term: string;
  def: string;
  article?: string;
}

export interface AcademyUI {
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: [string, string];
  heroLead: string;
  searchLabel: string;
  searchPlaceholder: string;
  searchButton: string;
  popularSearchesSr: string;
  searchKindArticle: string;
  searchKindGlossary: string;
  tracksEyebrow: string;
  tracksTitle: string;
  viewTrack: string;
  unsureTitle: string;
  unsureTextPrefix: string;
  unsureTextSuffix: string;
  startNow: string;
  startHereEyebrow: string;
  startHereTitle: string;
  startHereLead: string;
  glossaryEyebrow: string;
  glossaryTitle: string;
  viewGlossary: string;
  glossarySlug: string;
  glossaryBreadcrumb: string;
  glossaryMetaTitle: string;
  glossaryMetaDescription: string;
  glossaryHeroTitle: [string, string];
  glossaryHeroLead: string;
  glossaryLettersAria: string;
  glossaryReadArticle: string;
  glossarySchemaName: string;
  glossarySchemaDescription: string;
  homeBreadcrumb: string;
  academyBreadcrumb: string;
  trackHeroSuffix: string;
  trackLeadSuffix: string;
  trackArticlesAria: string;
  trackSchemaPrefix: string;
  articleSingular: string;
  articlePlural: string;
  readTimeSuffix: string;
  quickSummary: string;
  relatedTerms: string;
  markCompleted: string;
  trackNavAria: string;
  previous: string;
  next: string;
  endOfTrack: string;
  backToAcademy: string;
  trackAndTocAria: string;
  inThisTrack: string;
  trackProgressAria: string;
  progressOf: string;
  progressCompleted: string;
  inThisArticle: string;
  shareTitle: string;
  copyLink: string;
  ctaDefaultTitle: string;
  ctaDefaultText: string;
  ctaMetricsTitle: string;
  ctaArticleTitle: string;
  ctaArticleText: string;
  collectionSchemaName: string;
}

const ACADEMY_UI: Record<Locale, AcademyUI> = {
  en: {
    eyebrow: "Mintcode Academy",
    metaTitle: "Mintcode Academy — Learn Digital Marketing From Scratch",
    metaDescription:
      "Terms, channels, and metrics explained in plain language so you understand what drives results for your business online.",
    heroTitle: ["Learn digital marketing ", "from scratch."],
    heroLead:
      "Terms, channels, and metrics explained simply, so you understand what happens in your business online.",
    searchLabel: "Search a term",
    searchPlaceholder: 'Search a term, like "ROAS"',
    searchButton: "Search",
    popularSearchesSr: "Popular searches:",
    searchKindArticle: "Article",
    searchKindGlossary: "Glossary",
    tracksEyebrow: "Learning tracks",
    tracksTitle: "Choose where to start.",
    viewTrack: "View track →",
    unsureTitle: "Not sure where to start?",
    unsureTextPrefix: "Start with Fundamentals. There are",
    unsureTextSuffix: "short articles.",
    startNow: "Start now →",
    startHereEyebrow: "Start here",
    startHereTitle: "First steps in digital marketing.",
    startHereLead: "Five quick reads that explain the foundation of everything.",
    glossaryEyebrow: "Glossary",
    glossaryTitle: "Most searched terms.",
    viewGlossary: "View A–Z glossary →",
    glossarySlug: "glossary",
    glossaryBreadcrumb: "Glossary",
    glossaryMetaTitle: "Digital Marketing Glossary A–Z | Mintcode Academy",
    glossaryMetaDescription:
      "Clear definitions of the core concepts and metrics in digital marketing, websites, paid traffic, and SEO.",
    glossaryHeroTitle: ["Digital marketing ", "glossary."],
    glossaryHeroLead:
      "The most used terms across websites, ads, and SEO, from A to Z, in plain language.",
    glossaryLettersAria: "Letters",
    glossaryReadArticle: "Read the article →",
    glossarySchemaName: "Digital Marketing Glossary A–Z | Mintcode Academy",
    glossarySchemaDescription:
      "Clear definitions of the main concepts and metrics in digital marketing, websites, paid traffic, and SEO.",
    homeBreadcrumb: "Home",
    academyBreadcrumb: "Academy",
    trackHeroSuffix: "in practice.",
    trackLeadSuffix: "to read at your own pace.",
    trackArticlesAria: "Track articles",
    trackSchemaPrefix: "Track",
    articleSingular: "article",
    articlePlural: "articles",
    readTimeSuffix: "min read",
    quickSummary: "Quick summary",
    relatedTerms: "Related terms",
    markCompleted: "Mark as completed",
    trackNavAria: "Track navigation",
    previous: "← Previous",
    next: "Next →",
    endOfTrack: "End of track",
    backToAcademy: "Back to Academy",
    trackAndTocAria: "Track and table of contents",
    inThisTrack: "In this track",
    trackProgressAria: "Track progress",
    progressOf: "of",
    progressCompleted: "completed",
    inThisArticle: "In this article",
    shareTitle: "Share",
    copyLink: "Link",
    ctaDefaultTitle: "Prefer us to handle it for you?",
    ctaDefaultText: "Our team takes care of your website, your ads, and your SEO.",
    ctaMetricsTitle: "Want better numbers from your campaigns?",
    ctaArticleTitle: "Want help putting this into practice?",
    ctaArticleText:
      "Our team analyzes your website, campaigns, and search presence to show where your budget can perform better.",
    collectionSchemaName: "Mintcode Academy: Learn digital marketing from scratch",
  },
  pt: {
    eyebrow: "Mintcode Academy",
    metaTitle: "Mintcode Academy — Aprenda Marketing Digital do Zero",
    metaDescription:
      "Termos, canais e métricas explicados de forma simples para você entender o que traz resultado para o seu negócio online.",
    heroTitle: ["Aprenda marketing digital ", "do zero."],
    heroLead:
      "Termos, canais e métricas explicados de forma simples, para você entender o que acontece no seu negócio online.",
    searchLabel: "Buscar um termo",
    searchPlaceholder: 'Buscar um termo, como "ROAS"',
    searchButton: "Buscar",
    popularSearchesSr: "Buscas populares:",
    searchKindArticle: "Artigo",
    searchKindGlossary: "Glossário",
    tracksEyebrow: "Trilhas de aprendizado",
    tracksTitle: "Escolha por onde começar.",
    viewTrack: "Ver trilha →",
    unsureTitle: "Não sabe por onde começar?",
    unsureTextPrefix: "Comece por Fundamentos. São",
    unsureTextSuffix: "artigos curtos.",
    startNow: "Começar agora →",
    startHereEyebrow: "Comece por aqui",
    startHereTitle: "Primeiros passos em marketing digital.",
    startHereLead: "Cinco leituras rápidas que explicam a base de tudo.",
    glossaryEyebrow: "Glossário",
    glossaryTitle: "Termos mais buscados.",
    viewGlossary: "Ver glossário A–Z →",
    glossarySlug: "glossario",
    glossaryBreadcrumb: "Glossário",
    glossaryMetaTitle: "Glossário de Marketing Digital A–Z | Mintcode Academy",
    glossaryMetaDescription:
      "Definições claras dos principais conceitos e métricas de marketing digital, sites, tráfego pago e SEO.",
    glossaryHeroTitle: ["Glossário de ", "marketing digital."],
    glossaryHeroLead:
      "Os termos mais usados em sites, anúncios e SEO, de A a Z, em linguagem simples.",
    glossaryLettersAria: "Letras",
    glossaryReadArticle: "Ler o artigo →",
    glossarySchemaName: "Glossário de Marketing Digital A–Z | Mintcode Academy",
    glossarySchemaDescription:
      "Definições claras dos principais conceitos e métricas de marketing digital, sites, tráfego pago e SEO.",
    homeBreadcrumb: "Início",
    academyBreadcrumb: "Academy",
    trackHeroSuffix: "na prática.",
    trackLeadSuffix: "para ler no seu ritmo.",
    trackArticlesAria: "Artigos da trilha",
    trackSchemaPrefix: "Trilha",
    articleSingular: "artigo",
    articlePlural: "artigos",
    readTimeSuffix: "min de leitura",
    quickSummary: "Resumo rápido",
    relatedTerms: "Termos relacionados",
    markCompleted: "Marcar como concluído",
    trackNavAria: "Navegação da trilha",
    previous: "← Anterior",
    next: "Próximo →",
    endOfTrack: "Fim da trilha",
    backToAcademy: "Voltar para Academy",
    trackAndTocAria: "Trilha e sumário",
    inThisTrack: "Nesta trilha",
    trackProgressAria: "Progresso na trilha",
    progressOf: "de",
    progressCompleted: "concluídos",
    inThisArticle: "Neste artigo",
    shareTitle: "Compartilhar",
    copyLink: "Link",
    ctaDefaultTitle: "Prefere que façamos isso por você?",
    ctaDefaultText: "Nossa equipe cuida do seu site, dos seus anúncios e do seu SEO.",
    ctaMetricsTitle: "Quer números melhores nas suas campanhas?",
    ctaArticleTitle: "Quer ajuda para colocar isso em prática?",
    ctaArticleText:
      "Nossa equipe analisa seu site, suas campanhas e suas buscas e mostra onde seu investimento pode render mais.",
    collectionSchemaName: "Mintcode Academy: Aprenda marketing digital do zero",
  },
  es: {
    eyebrow: "Mintcode Academy",
    metaTitle: "Mintcode Academy — Aprende Marketing Digital Desde Cero",
    metaDescription:
      "Términos, canales y métricas explicados de forma simple, para que entiendas qué sucede en tu negocio online.",
    heroTitle: ["Aprende marketing digital ", "desde cero."],
    heroLead:
      "Términos, canales y métricas explicados de forma simple, para que entiendas qué sucede en tu negocio online.",
    searchLabel: "Buscar un término",
    searchPlaceholder: 'Buscar un término, como "ROAS"',
    searchButton: "Buscar",
    popularSearchesSr: "Búsquedas populares:",
    searchKindArticle: "Artículo",
    searchKindGlossary: "Glosario",
    tracksEyebrow: "Rutas de aprendizaje",
    tracksTitle: "Elige por dónde empezar.",
    viewTrack: "Ver ruta →",
    unsureTitle: "¿No sabes por dónde empezar?",
    unsureTextPrefix: "Comienza por Fundamentos. Son",
    unsureTextSuffix: "artículos cortos.",
    startNow: "Empezar ahora →",
    startHereEyebrow: "Empieza por aquí",
    startHereTitle: "Primeros pasos en marketing digital.",
    startHereLead: "Cinco lecturas rápidas que explican la base de todo.",
    glossaryEyebrow: "Glosario",
    glossaryTitle: "Términos más buscados.",
    viewGlossary: "Ver glosario A–Z →",
    glossarySlug: "glosario",
    glossaryBreadcrumb: "Glosario",
    glossaryMetaTitle: "Glosario de Marketing Digital A–Z | Mintcode Academy",
    glossaryMetaDescription:
      "Definiciones claras de los principales conceptos y métricas de marketing digital, sitios web, tráfico pago y SEO.",
    glossaryHeroTitle: ["Glosario de ", "marketing digital."],
    glossaryHeroLead:
      "Los términos más usados en sitios web, anuncios y SEO, de la A a la Z, en lenguaje simple.",
    glossaryLettersAria: "Letras",
    glossaryReadArticle: "Leer el artículo →",
    glossarySchemaName: "Glosario de Marketing Digital A–Z | Mintcode Academy",
    glossarySchemaDescription:
      "Definiciones claras de los principales conceptos y métricas de marketing digital, sitios web, tráfico pago y SEO.",
    homeBreadcrumb: "Inicio",
    academyBreadcrumb: "Academy",
    trackHeroSuffix: "en la práctica.",
    trackLeadSuffix: "para leer a tu propio ritmo.",
    trackArticlesAria: "Artículos de la ruta",
    trackSchemaPrefix: "Ruta",
    articleSingular: "artículo",
    articlePlural: "artículos",
    readTimeSuffix: "min de lectura",
    quickSummary: "Resumen rápido",
    relatedTerms: "Términos relacionados",
    markCompleted: "Marcar como completado",
    trackNavAria: "Navegación de la ruta",
    previous: "← Anterior",
    next: "Siguiente →",
    endOfTrack: "Fin de la ruta",
    backToAcademy: "Volver a Academy",
    trackAndTocAria: "Ruta y sumario",
    inThisTrack: "En esta ruta",
    trackProgressAria: "Progreso en la ruta",
    progressOf: "de",
    progressCompleted: "completados",
    inThisArticle: "En este artículo",
    shareTitle: "Compartir",
    copyLink: "Enlace",
    ctaDefaultTitle: "¿Prefieres que lo hagamos por ti?",
    ctaDefaultText: "Nuestro equipo se encarga de tu sitio web, tus anuncios y tu SEO.",
    ctaMetricsTitle: "¿Quieres mejores números en tus campañas?",
    ctaArticleTitle: "¿Quieres ayuda para poner esto en práctica?",
    ctaArticleText:
      "Nuestro equipo analiza tu sitio web, tus campañas y tus búsquedas y te muestra dónde puede rendir más tu inversión.",
    collectionSchemaName: "Mintcode Academy: Aprende marketing digital desde cero",
  },
};

const TRILHAS: Record<Locale, Trilha[]> = {
  en: [
    {
      id: "fundamentals",
      slug: "fundamentals",
      n: "01",
      name: "Fundamentals",
      desc: "The essentials of digital marketing, without jargon.",
    },
    {
      id: "paid-traffic",
      slug: "paid-traffic",
      n: "02",
      name: "Paid traffic",
      desc: "Google Ads, Meta Ads, and how to measure your campaigns.",
    },
    {
      id: "seo",
      slug: "seo",
      n: "03",
      name: "SEO",
      desc: "How to show up on Google and in AI search answers.",
    },
    {
      id: "websites-and-landing-pages",
      slug: "websites-and-landing-pages",
      n: "04",
      name: "Websites & landing pages",
      desc: "What makes a page convert visitors into customers.",
    },
    {
      id: "metrics",
      slug: "metrics",
      n: "05",
      name: "Metrics",
      desc: "The numbers that matter and how to read each one.",
    },
  ],
  pt: [
    {
      id: "fundamentals",
      slug: "fundamentos",
      n: "01",
      name: "Fundamentos",
      desc: "O essencial do marketing digital, sem termos complicados.",
    },
    {
      id: "paid-traffic",
      slug: "trafego-pago",
      n: "02",
      name: "Tráfego pago",
      desc: "Google Ads, Meta Ads e como medir suas campanhas.",
    },
    {
      id: "seo",
      slug: "seo",
      n: "03",
      name: "SEO",
      desc: "Como aparecer no Google e nas respostas de IA.",
    },
    {
      id: "websites-and-landing-pages",
      slug: "sites-e-landing-pages",
      n: "04",
      name: "Sites e landing pages",
      desc: "O que faz uma página converter visitas em clientes.",
    },
    {
      id: "metrics",
      slug: "metricas",
      n: "05",
      name: "Métricas",
      desc: "Os números que importam e como interpretar cada um.",
    },
  ],
  es: [
    {
      id: "fundamentals",
      slug: "fundamentos",
      n: "01",
      name: "Fundamentos",
      desc: "Lo esencial del marketing digital, sin tecnicismos.",
    },
    {
      id: "paid-traffic",
      slug: "trafico-pago",
      n: "02",
      name: "Tráfico pago",
      desc: "Google Ads, Meta Ads y cómo medir tus campañas.",
    },
    {
      id: "seo",
      slug: "seo",
      n: "03",
      name: "SEO",
      desc: "Cómo aparecer en Google y en las respuestas de IA.",
    },
    {
      id: "websites-and-landing-pages",
      slug: "sitios-y-landing-pages",
      n: "04",
      name: "Sitios y landing pages",
      desc: "Qué hace que una página convierta visitas en clientes.",
    },
    {
      id: "metrics",
      slug: "metricas",
      n: "05",
      name: "Métricas",
      desc: "Los números que importan y cómo interpretar cada uno.",
    },
  ],
};

const START_HERE: Record<Locale, string[]> = {
  en: [
    "fundamentals/what-is-digital-marketing",
    "fundamentals/organic-and-paid-traffic",
    "fundamentals/what-is-a-landing-page",
    "fundamentals/what-is-seo",
    "fundamentals/how-to-measure-results",
  ],
  pt: [
    "fundamentos/o-que-e-marketing-digital",
    "fundamentos/trafego-organico-e-trafego-pago",
    "fundamentos/o-que-e-uma-landing-page",
    "fundamentos/o-que-e-seo",
    "fundamentos/como-medir-os-resultados",
  ],
  es: [
    "fundamentos/que-es-el-marketing-digital",
    "fundamentos/trafico-organico-y-trafico-pago",
    "fundamentos/que-es-una-landing-page",
    "fundamentos/que-es-seo",
    "fundamentos/como-medir-los-resultados",
  ],
};

const ARTICLES: Record<Locale, AcademyArticle[]> = {
  en: [
    // ------------------------------------------------------------ Fundamentals
    {
      id: "what-is-digital-marketing",
      trilhaId: "fundamentals",
      trilha: "fundamentals",
      slug: "what-is-digital-marketing",
      title: "What is digital marketing",
      h1: ["What is digital marketing ", "and how it works."],
      level: "Beginner",
      minutes: 4,
      lead: "Understand what digital marketing is, its main channels, and where your company can start.",
      summary: [
        "Digital marketing means promoting your company and selling online through your website, search engines, social media, and ads.",
        "Its biggest advantage is being able to measure the exact return of every action.",
        "For any business, the essentials are being easy to find and making contact effortless.",
      ],
      related: ["organic traffic", "paid traffic", "landing page"],
      body: `
<h2 id="what-it-is">What digital marketing is</h2>
<p>Digital marketing is the set of actions a company takes online to be found, attract interested people, and turn them into customers. It includes your website, Google search, social media, paid ads, and customer communication via WhatsApp or email.</p>
<h2 id="main-channels">Main channels</h2>
<ul>
<li><strong>Website:</strong> your own space on the internet, where customers learn about your offer and make decisions.</li>
<li><strong>SEO:</strong> the ongoing work to appear organically in search engines.</li>
<li><strong>Paid traffic:</strong> ads on Google, Instagram, and Facebook to attract customers right away.</li>
<li><strong>Social media:</strong> presence, content, and ongoing relationships with your audience.</li>
</ul>
<h2 id="where-to-start">Where to start</h2>
<p>The foundation is a fast website, a well-maintained Google presence, and a direct path for customers to reach you via WhatsApp or a form. From there, ads and content accelerate growth.</p>`,
    },
    {
      id: "organic-vs-paid-traffic",
      trilhaId: "fundamentals",
      trilha: "fundamentals",
      slug: "organic-and-paid-traffic",
      title: "Organic traffic and paid traffic",
      h1: ["Organic traffic and paid traffic: ", "what is the difference."],
      level: "Beginner",
      minutes: 5,
      lead: "Two ways to bring visitors to your website. See how each works and when to use them.",
      summary: [
        "Traffic is the name given to the visits arriving at your website or profile.",
        "Organic traffic comes from search engines and social content without paying per click.",
        "Paid traffic comes from ads: you invest a budget and receive visits while the campaign is active.",
      ],
      related: ["organic traffic", "paid traffic", "SEO"],
      body: `
<h2 id="organic-traffic">Organic traffic</h2>
<p>These are visitors who arrive on their own, usually after searching on Google. You do not pay per click, but it takes consistent work: your site must be well structured and offer useful content. It takes longer to build, yet keeps bringing visits continuously.</p>
<h2 id="paid-traffic">Paid traffic</h2>
<p>These are visitors who arrive through an ad. You set the budget and audience, and pay Google or Meta for reach or clicks. Results arrive quickly and stay active as long as you fund the campaign.</p>
<h2 id="which-to-choose">Which one to choose</h2>
<p>In practice, both complement each other. Paid traffic brings fast results and validates offers; organic traffic builds a lasting asset that lowers acquisition cost over the medium term.</p>`,
    },
    {
      id: "what-is-a-landing-page",
      trilhaId: "fundamentals",
      trilha: "fundamentals",
      slug: "what-is-a-landing-page",
      title: "What is a landing page",
      h1: ["What is a landing page ", "and what it is for."],
      level: "Beginner",
      minutes: 4,
      lead: "A page built for a single offer or action — essential for digital advertising campaigns.",
      summary: [
        "A landing page focuses on one goal, such as requesting a quote or booking a call.",
        "It removes distractions: no sprawling menus or competing exit paths.",
        "It is the ideal destination page to get more return from your ads.",
      ],
      related: ["landing page", "conversion", "conversion rate"],
      body: `
<h2 id="definition">Definition</h2>
<p>A landing page is a dedicated page designed to welcome a visitor and guide them toward one concrete action: requesting a quote, booking a meeting, messaging on WhatsApp, or making a purchase.</p>
<h2 id="difference-from-website">Difference from a standard website</h2>
<p>A corporate website presents the whole company with multiple sections and links. A landing page presents a focused offer with a primary call to action. Fewer distractions mean a higher conversion rate.</p>
<h2 id="when-to-use-it">When to use it</h2>
<p>Whenever you launch a campaign with a specific goal. The ad sparks interest, and the landing page delivers exactly what was promised.</p>`,
    },
    {
      id: "what-is-seo",
      trilhaId: "fundamentals",
      trilha: "fundamentals",
      slug: "what-is-seo",
      title: "What is SEO",
      h1: ["What is SEO and ", "how it works."],
      level: "Beginner",
      minutes: 6,
      lead: "SEO is the set of practices that helps your site rank higher in search engines without paying per click.",
      summary: [
        "SEO stands for Search Engine Optimization.",
        "It rests on three pillars: technical foundation, relevant content, and authority.",
        "It is a compounding, measurable asset for your company.",
      ],
      related: ["SEO", "keyword", "local SEO"],
      body: `
<h2 id="what-is-seo">What is SEO</h2>
<p>SEO is the work of making your website easy to find, understand, and navigate for both Google and people. The goal is to appear when someone searches for the solutions you offer.</p>
<h2 id="three-pillars">The three pillars of SEO</h2>
<ul>
<li><strong>Technical:</strong> loading speed, mobile usability, and clean code that search engines can index.</li>
<li><strong>Content:</strong> pages and articles that clearly answer your customers' real questions.</li>
<li><strong>Authority:</strong> reviews, mentions, and links from other relevant websites.</li>
</ul>
<h2 id="how-long-it-takes">How long it takes</h2>
<p>Technical improvements can show impact in a few weeks, while competitive rankings build month after month. That is why SEO is one of the highest-return investments over the medium and long term.</p>`,
    },
    {
      id: "how-to-measure-results",
      trilhaId: "fundamentals",
      trilha: "fundamentals",
      slug: "how-to-measure-results",
      title: "How to measure results",
      h1: ["How to measure ", "digital marketing results."],
      level: "Beginner",
      minutes: 5,
      lead: "Which indicators to track so you know whether your marketing spend is generating real return.",
      summary: [
        "Measure what sits closest to revenue: qualified leads, quotes, and closed deals.",
        "Visits and likes help, but they do not pay the bills.",
        "A simple monthly report transforms decision-making.",
      ],
      related: ["conversion", "CPA", "ROAS"],
      body: `
<h2 id="start-with-the-goal">Start with the goal</h2>
<p>Before looking at charts, define what success means for your business: more WhatsApp inquiries, more booked meetings, or more online sales? That outcome should guide every analysis.</p>
<h2 id="numbers-that-matter">Numbers that matter</h2>
<ul>
<li><strong>Conversions:</strong> how many people completed the key action.</li>
<li><strong>CPA:</strong> how much it costs to generate each lead or sale.</li>
<li><strong>ROAS:</strong> how much revenue you earned for every dollar spent on ads.</li>
</ul>
<h2 id="simple-routine">A simple routine</h2>
<p>Pick a handful of metrics, review them on a regular cadence, and compare them with the previous month. Consistent measurement is what lets you scale safely.</p>`,
    },

    // --------------------------------------------------------------- Metrics
    {
      id: "what-is-cpc",
      trilhaId: "metrics",
      trilha: "metrics",
      slug: "what-is-cpc",
      title: "What is CPC",
      h1: ["What is CPC and ", "how to calculate it."],
      level: "Beginner",
      minutes: 4,
      lead: "Understand cost per click and why on its own it does not tell you if a campaign is profitable.",
      summary: [
        "CPC stands for Cost Per Click.",
        "It shows how much you pay, on average, for each click on your ad.",
        "A low CPC does not guarantee sales: always look at conversions.",
      ],
      formula: ["Formula", "CPC = Ad Spend ÷ Clicks"],
      related: ["CTR", "CPA", "conversion"],
      body: `
<h2 id="what-is-cpc">What is CPC</h2>
<p>CPC is the average amount you pay each time someone clicks your ad. It is one of the most common metrics in Google Ads and Meta Ads.</p>
<h2 id="how-to-calculate">How to calculate it</h2>
{{formula}}
<p>Example: if you spent $500 and received 250 clicks, your average CPC was $2.</p>
<h2 id="is-low-cpc-good">Is a low CPC always good?</h2>
<p>Not necessarily. A cheap click that never turns into a lead ends up expensive. Always analyze CPC alongside conversion rate and CPA.</p>`,
    },
    {
      id: "what-is-ctr",
      trilhaId: "metrics",
      trilha: "metrics",
      slug: "what-is-ctr",
      title: "What is CTR",
      h1: ["What is CTR and ", "how to calculate it."],
      level: "Beginner",
      minutes: 4,
      lead: "Click-through rate shows how effectively your ads and search listings capture attention.",
      summary: [
        "CTR stands for Click-Through Rate.",
        "It is the percentage of people who saw the ad and clicked it.",
        "A low CTR signals that the message, creative, or audience needs adjustment.",
      ],
      formula: ["Formula", "CTR = (Clicks ÷ Impressions) × 100"],
      related: ["CPC", "ROAS", "conversion"],
      body: `
<h2 id="what-is-ctr">What is CTR</h2>
<p>CTR is the percentage of people who clicked an ad or link compared to the total number of times it was shown (impressions). The higher it is, the stronger the interest your message generated.</p>
<h2 id="how-to-calculate">How to calculate it</h2>
{{formula}}
<p>Example: if your ad was shown 10,000 times and received 300 clicks, your CTR was 3%.</p>
<h2 id="how-to-improve">How to improve it</h2>
<p>Test different headlines and visuals, sharpen audience targeting, and make it unmistakable what people will find when they click.</p>`,
    },
    {
      id: "what-is-roas",
      trilhaId: "metrics",
      trilha: "metrics",
      slug: "what-is-roas",
      title: "What is ROAS",
      h1: ["What is ROAS and ", "how to calculate it."],
      level: "Beginner",
      minutes: 5,
      lead: "Learn the metric that shows how much revenue came back for every dollar invested in advertising.",
      summary: [
        "ROAS stands for Return on Ad Spend.",
        "It shows how much revenue you generated for every $1 spent on ads.",
        "A ROAS above 1 means revenue exceeded ad spend.",
      ],
      formula: ["Formula", "ROAS = Revenue ÷ Ad Spend"],
      related: ["CPA", "CPC", "conversion", "average order value"],
      body: `
<h2 id="what-is-roas">What is ROAS</h2>
<p>ROAS is a paid-traffic metric comparing revenue generated by ads against the amount spent on them. It is one of the most direct ways to evaluate a campaign's commercial performance.</p>
<h2 id="how-to-calculate">How to calculate it</h2>
{{formula}}
<p><strong>Example:</strong> a company invested $1,000 in ads and generated $4,000 in direct sales from those campaigns. ROAS is 4 (or 4×): every $1 spent produced $4 in sales.</p>
<h2 id="roas-is-not-profit">ROAS is not net profit</h2>
<p>ROAS measures gross revenue. To find true profit, remember to subtract product or service costs, taxes, and operating expenses.</p>`,
    },
    {
      id: "what-is-cpa",
      trilhaId: "metrics",
      trilha: "metrics",
      slug: "what-is-cpa",
      title: "What is CPA",
      h1: ["What is CPA and ", "how to calculate it."],
      level: "Beginner",
      minutes: 5,
      lead: "Cost per acquisition shows what it really costs to earn each lead or sale.",
      summary: [
        "CPA stands for Cost Per Acquisition.",
        "It shows how much you spend, on average, for each lead or sale achieved.",
        "Always evaluate CPA against the value each customer brings to your business.",
      ],
      formula: ["Formula", "CPA = Ad Spend ÷ Conversions"],
      related: ["CPC", "ROAS", "conversion"],
      body: `
<h2 id="what-is-cpa">What is CPA</h2>
<p>CPA is the average cost of achieving one acquisition — whether that is an online purchase, a WhatsApp inquiry, or a submitted form, depending on your campaign goal.</p>
<h2 id="how-to-calculate">How to calculate it</h2>
{{formula}}
<p>Example: if you spent $800 and earned 40 qualified leads, your CPA was $20 per lead.</p>
<h2 id="how-to-interpret">How to interpret it</h2>
<p>Whether a CPA is good or bad depends on your margin and close rate. If each lead costs $20 and one in five converts into a $500 sale, the campaign is highly profitable.</p>`,
    },
    {
      id: "how-to-calculate-campaign-profit",
      trilhaId: "metrics",
      trilha: "metrics",
      slug: "how-to-calculate-campaign-profit",
      title: "How to calculate campaign profit",
      h1: ["How to calculate ", "campaign profit."],
      level: "Intermediate",
      minutes: 6,
      lead: "Revenue is not the same as profit. See how to calculate the true net return of your campaigns.",
      summary: [
        "Profit is what remains after deducting every associated cost.",
        "Include ad spend, product or service delivery costs, and taxes.",
        "Knowing your break-even point lets you scale campaigns safely.",
      ],
      formula: ["Formula", "Profit = Revenue − Ad Spend − Costs"],
      related: ["ROAS", "CPA", "average order value"],
      body: `
<h2 id="what-goes-into-the-math">What goes into the calculation</h2>
<p>To calculate a campaign's real profit, add up every cost required to fulfill those sales: ad spend, direct product or service cost, payment processing fees, taxes, and fulfillment.</p>
<h2 id="how-to-calculate">How to calculate it</h2>
{{formula}}
<p>Example: if a campaign generated $4,000 in sales with $1,000 in ad spend and $2,000 in product and operating costs, net profit was $1,000.</p>
<h2 id="break-even-point">Break-even point</h2>
<p>Calculate the minimum ROAS where your company neither loses nor makes money. Above that threshold, every sale adds real profit.</p>`,
    },

    // ----------------------------------------------------------- Paid traffic
    {
      id: "what-is-remarketing",
      trilhaId: "paid-traffic",
      trilha: "paid-traffic",
      slug: "what-is-remarketing",
      title: "What is remarketing",
      h1: ["What is remarketing and ", "when to use it."],
      level: "Beginner",
      minutes: 4,
      lead: "Ads shown to people who already visited your website, reminding them to return and take the next step.",
      summary: [
        "Remarketing shows ads to people who have already interacted with your brand.",
        "It works through a pixel or tag installed on your website.",
        "It usually converts at a much higher rate because the audience already knows you.",
      ],
      related: ["pixel", "conversion"],
      body: `
<h2 id="how-it-works">How it works</h2>
<p>When someone visits your website, the pixel records that action. From there, you can show tailored ads on Instagram, Facebook, YouTube, or across Google's network to stay top of mind.</p>
<h2 id="when-to-use-it">When to use it</h2>
<p>It works best when buyers compare options before deciding: they viewed your service but did not request a quote yet. The ad reinforces trust and makes coming back effortless.</p>
<h2 id="best-practices">Best practices</h2>
<p>Watch frequency so you do not fatigue users, set a sensible time window, and offer a clear message inviting a conversation.</p>`,
    },
    {
      id: "what-is-a-pixel",
      trilhaId: "paid-traffic",
      trilha: "paid-traffic",
      slug: "what-is-a-pixel",
      title: "What is a Pixel",
      h1: ["What is a Pixel and ", "why install it."],
      level: "Beginner",
      minutes: 4,
      lead: "The snippet of code that records visitor actions on your site and powers your campaign intelligence.",
      summary: [
        "A pixel is a small piece of code that measures what users do on your site.",
        "It lets you track real conversions and build remarketing audiences.",
        "Without it, ad platforms optimize in the dark.",
      ],
      related: ["remarketing", "conversion", "CPA"],
      body: `
<h2 id="what-it-is">What a Pixel is</h2>
<p>A pixel is a small code snippet provided by platforms like Meta and Google to install on your website. It records key events such as viewing a page, clicking WhatsApp, or submitting a form.</p>
<h2 id="what-it-does">What it is used for</h2>
<ul>
<li>Accurately measuring how many conversions each ad produced.</li>
<li>Building custom remarketing audiences.</li>
<li>Training the algorithm to find people more likely to buy.</li>
</ul>
<h2 id="how-to-install">How to install it</h2>
<p>Install it through Google Tag Manager and verify that every event fires properly before turning on campaign spend.</p>`,
    },
    {
      id: "what-is-performance-max",
      trilhaId: "paid-traffic",
      trilha: "paid-traffic",
      slug: "what-is-performance-max",
      title: "What is Performance Max",
      h1: ["What is Performance Max ", "in Google Ads."],
      level: "Intermediate",
      minutes: 6,
      lead: "Google's campaign type that unifies multiple channels in one place and optimizes toward your business goals.",
      summary: [
        "Performance Max combines Search, YouTube, Display, Discover, Gmail, and Maps.",
        "It depends on accurate conversion goals and strong creative assets.",
        "It performs best when fed real lead and sales data.",
      ],
      related: ["conversion", "CPA", "ROAS"],
      body: `
<h2 id="what-it-is">What it is</h2>
<p>Performance Max lets you advertise across Google's full inventory from a single campaign. You define conversion goals, budget, and creative assets, and the system automates delivery.</p>
<h2 id="what-you-control">What you control</h2>
<ul>
<li>Which actions count as primary conversions.</li>
<li>Geographic targeting and daily budget.</li>
<li>Copy, images, videos, and audience signals.</li>
</ul>
<h2 id="what-to-watch">What to watch closely</h2>
<p>Because distribution is automated, configuring conversions cleanly in Google Tag Manager and auditing search terms regularly is essential to protect profitability.</p>`,
    },

    // -------------------------------------------------------------------- SEO
    {
      id: "what-is-a-keyword",
      trilhaId: "seo",
      trilha: "seo",
      slug: "what-is-a-keyword",
      title: "What is a keyword",
      h1: ["What is a keyword ", "and how to choose it."],
      level: "Beginner",
      minutes: 5,
      lead: "The term someone types into Google — and the signal that shapes your website structure and campaigns.",
      summary: [
        "A keyword is the phrase a user searches for on Google.",
        "It reveals what problem they want solved and how close they are to buying.",
        "Choosing the right terms attracts visits with genuine commercial intent.",
      ],
      related: ["SEO", "local SEO"],
      body: `
<h2 id="what-it-is">What a keyword is</h2>
<p>It is the exact word or phrase someone types into a search engine when looking for information, a product, or a service.</p>
<h2 id="how-to-choose">How to choose it</h2>
<ul>
<li>Think about how your customer speaks, not only industry jargon.</li>
<li>Prioritize phrases showing buying intent, such as "quote", "pricing", "agency", or "specialist".</li>
<li>Check which pages currently rank for those terms and build a clearer, more complete answer.</li>
</ul>
<h2 id="where-to-use-it">Where to use it</h2>
<p>In the main heading (H1), subheadings (H2), metadata, and body copy — always written naturally for humans.</p>`,
    },
    {
      id: "what-is-local-seo",
      trilhaId: "seo",
      trilha: "seo",
      slug: "what-is-local-seo",
      title: "What is local SEO",
      h1: ["What is local SEO ", "and how to stand out on Google Maps."],
      level: "Beginner",
      minutes: 5,
      lead: "How to make your company show up when someone searches for a service with immediate intent to reach out.",
      summary: [
        "Local SEO positions your company in proximity searches and on Google Maps.",
        "Your Google Business Profile is the centerpiece of this strategy.",
        "Authentic reviews and consistent business details boost visibility.",
      ],
      related: ["SEO", "keyword"],
      body: `
<h2 id="what-it-is">What local SEO is</h2>
<p>It is the branch of SEO focused on ranking businesses for users looking for ready-to-hire solutions, highlighting results on Google Maps and at the top of search results.</p>
<h2 id="business-profile">Google Business Profile</h2>
<p>Fill out every field: primary category, hours, phone, website, real photos, and service list. Keep everything current and reply to reviews consistently.</p>
<h2 id="other-signals">Other signals that help</h2>
<ul>
<li>Consistent contact details across your website and digital profiles.</li>
<li>Fast pages with clear information about every service.</li>
<li>Authentic reviews from satisfied customers.</li>
</ul>`,
    },

    // ---------------------------------------------- Websites & landing pages
    {
      id: "what-makes-a-page-convert",
      trilhaId: "websites-and-landing-pages",
      trilha: "websites-and-landing-pages",
      slug: "what-makes-a-page-convert",
      title: "What makes a page convert",
      h1: ["What makes a page ", "convert visitors into customers."],
      level: "Beginner",
      minutes: 5,
      lead: "The three elements that help a visitor take action: clarity, trust, and ease.",
      summary: [
        "A high-converting page makes its offer and next step unmistakable.",
        "Trust signals reduce hesitation: real case studies, clients, and outcomes.",
        "The simpler the path to contact, the higher the conversion rate.",
      ],
      related: ["landing page", "conversion", "conversion rate"],
      body: `
<h2 id="clarity">Clarity</h2>
<p>Within seconds, visitors should understand what you do, who you serve, and how to take the next step. A direct headline and visible action button do most of the heavy lifting.</p>
<h2 id="trust">Trust</h2>
<p>Real portfolio projects, client logos, testimonials, and clear contact channels show genuine credibility behind the screen.</p>
<h2 id="ease">Ease</h2>
<p>Concise forms and quick access to WhatsApp remove friction. Every unnecessary field lowers the share of people who finish reaching out.</p>`,
    },
    {
      id: "why-website-speed-matters",
      trilhaId: "websites-and-landing-pages",
      trilha: "websites-and-landing-pages",
      slug: "why-website-speed-matters",
      title: "Why website speed matters",
      h1: ["Why your website's ", "speed matters."],
      level: "Beginner",
      minutes: 4,
      lead: "A slow site loses customers before even showing your offer. Understand its impact and how to optimize it.",
      summary: [
        "Slow websites multiply bounce rates, especially on mobile devices.",
        "Google uses speed and page experience as ranking signals.",
        "WebP images, clean code, and solid hosting make all the difference.",
      ],
      related: ["SEO", "conversion"],
      body: `
<h2 id="the-impact">The impact</h2>
<p>Most visits come from smartphones. If a page takes several seconds to respond, users hit back and pick another provider.</p>
<h2 id="what-slows-a-site-down">What slows a website down</h2>
<ul>
<li>Heavy images without modern compression (such as WebP or AVIF).</li>
<li>Excessive plugins, third-party scripts, and unused fonts.</li>
<li>Slow servers or missing caching.</li>
</ul>
<h2 id="how-to-improve">How to improve it</h2>
<p>Optimize every image, prioritize loading the main above-the-fold element (LCP), and measure performance regularly with PageSpeed Insights.</p>`,
    },
  ],
  pt: [
    // ------------------------------------------------------------ Fundamentos
    {
      id: "what-is-digital-marketing",
      trilhaId: "fundamentals",
      trilha: "fundamentos",
      slug: "o-que-e-marketing-digital",
      title: "O que é marketing digital",
      h1: ["O que é marketing digital ", "e como funciona."],
      level: "Iniciante",
      minutes: 4,
      lead: "Entenda o que é marketing digital, quais são os principais canais e por onde sua empresa pode começar.",
      summary: [
        "Marketing digital é divulgar sua empresa e vender usando a internet: site, buscadores, redes sociais e anúncios.",
        "Sua grande vantagem é poder medir o resultado que cada ação traz.",
        "Para qualquer negócio, o essencial é ser encontrado e facilitar o contato.",
      ],
      related: ["tráfego orgânico", "tráfego pago", "landing page"],
      body: `
<h2 id="o-que-e">O que é marketing digital</h2>
<p>Marketing digital é o conjunto de ações que uma empresa realiza na internet para ser encontrada, atrair pessoas interessadas e transformá-las em clientes. Inclui o site, as buscas no Google, as redes sociais, os anúncios pagos e o atendimento por WhatsApp ou e-mail.</p>
<h2 id="principais-canais">Principais canais</h2>
<ul>
<li><strong>Site:</strong> seu espaço próprio na internet, onde o cliente conhece sua proposta e toma decisões.</li>
<li><strong>SEO:</strong> o trabalho contínuo para aparecer de forma orgânica nos buscadores.</li>
<li><strong>Tráfego pago:</strong> anúncios no Google, Instagram e Facebook para atrair clientes imediatamente.</li>
<li><strong>Redes sociais:</strong> presença, conteúdo e relacionamento diário com seu público.</li>
</ul>
<h2 id="por-onde-comecar">Por onde começar</h2>
<p>A base é contar com um site rápido, uma presença bem cuidada no Google e um caminho direto para o cliente falar com você por WhatsApp ou formulário. A partir daí, anúncios e conteúdo aceleram o crescimento.</p>`,
    },
    {
      id: "organic-vs-paid-traffic",
      trilhaId: "fundamentals",
      trilha: "fundamentos",
      slug: "trafego-organico-e-trafego-pago",
      title: "Tráfego orgânico e tráfego pago",
      h1: ["Tráfego orgânico e tráfego pago: ", "qual é a diferença."],
      level: "Iniciante",
      minutes: 5,
      lead: "Duas formas de levar visitantes ao seu site. Veja como cada uma funciona e quando usar.",
      summary: [
        "Tráfego é o nome dado às visitas que chegam ao seu site ou perfil.",
        "O tráfego orgânico vem de buscadores e redes, sem pagar por cada clique.",
        "O tráfego pago vem de anúncios: você investe e recebe visitas enquanto a campanha está ativa.",
      ],
      related: ["tráfego orgânico", "tráfego pago", "SEO"],
      body: `
<h2 id="trafego-organico">Tráfego orgânico</h2>
<p>É o visitante que chega por conta própria, normalmente depois de fazer uma busca no Google. Não há pagamento por clique, mas exige trabalho: o site precisa ser bem estruturado e oferecer conteúdo útil. Leva mais tempo para construir, mas continua atraindo visitas de forma contínua.</p>
<h2 id="trafego-pago">Tráfego pago</h2>
<p>É o visitante que chega por meio de um anúncio. Você define orçamento e público e paga ao Google ou à Meta pelo alcance ou pelos cliques. O resultado é rápido e permanece ativo enquanto você investe na campanha.</p>
<h2 id="qual-escolher">Qual escolher</h2>
<p>Na prática, os dois se complementam. O tráfego pago traz resultados rápidos e ajuda a validar ofertas; o orgânico constrói uma base sólida que reduz o custo de aquisição no médio prazo.</p>`,
    },
    {
      id: "what-is-a-landing-page",
      trilhaId: "fundamentals",
      trilha: "fundamentos",
      slug: "o-que-e-uma-landing-page",
      title: "O que é uma landing page",
      h1: ["O que é uma landing page ", "e para que serve."],
      level: "Iniciante",
      minutes: 4,
      lead: "A página criada para uma única oferta ou ação, indispensável em campanhas de mídia paga.",
      summary: [
        "Uma landing page é uma página focada em um único objetivo, como pedir orçamento ou agendar uma reunião.",
        "Elimina distrações: sem menus extensos nem vários caminhos de saída.",
        "É a página de destino ideal para aumentar o retorno dos seus anúncios.",
      ],
      related: ["landing page", "conversão", "taxa de conversão"],
      body: `
<h2 id="definicao">Definição</h2>
<p>Uma landing page, ou página de destino, é uma página projetada para receber o visitante e guiá-lo até uma ação concreta: solicitar um orçamento, agendar uma conversa, chamar no WhatsApp ou comprar.</p>
<h2 id="diferenca-para-o-site">Diferença em relação a um site tradicional</h2>
<p>Um site institucional apresenta toda a empresa, com várias seções e links. A landing page apresenta uma oferta específica com uma chamada principal para ação. Menos distrações significam maior taxa de conversão.</p>
<h2 id="quando-usar">Quando usar</h2>
<p>Sempre que lançar uma campanha com um objetivo específico. O anúncio desperta o interesse e a landing page entrega exatamente o que foi prometido.</p>`,
    },
    {
      id: "what-is-seo",
      trilhaId: "fundamentals",
      trilha: "fundamentos",
      slug: "o-que-e-seo",
      title: "O que é SEO",
      h1: ["O que é SEO e ", "como funciona."],
      level: "Iniciante",
      minutes: 6,
      lead: "SEO é o conjunto de práticas para fazer seu site aparecer melhor posicionado nos buscadores, sem pagar por clique.",
      summary: [
        "SEO significa Search Engine Optimization (otimização para mecanismos de busca).",
        "Combina três pilares: base técnica, conteúdo relevante e autoridade.",
        "É um ativo cumulativo e mensurável para a sua empresa.",
      ],
      related: ["SEO", "palavra-chave", "SEO local"],
      body: `
<h2 id="o-que-e-seo">O que é SEO</h2>
<p>SEO é o trabalho de tornar seu site fácil de encontrar, entender e navegar tanto para o Google quanto para as pessoas. O objetivo é aparecer quando alguém pesquisa pelas soluções que você oferece.</p>
<h2 id="tres-pilares">Os três pilares do SEO</h2>
<ul>
<li><strong>Técnico:</strong> velocidade de carregamento, adaptação para celular e código limpo que os buscadores consigam indexar.</li>
<li><strong>Conteúdo:</strong> páginas e artigos que respondem com clareza às dúvidas reais dos seus clientes.</li>
<li><strong>Autoridade:</strong> avaliações, menções e links de outros sites relevantes.</li>
</ul>
<h2 id="quanto-tempo-leva">Quanto tempo leva</h2>
<p>Melhorias técnicas podem gerar impacto em poucas semanas, enquanto o posicionamento competitivo se consolida mês após mês. Por isso o SEO é um dos investimentos mais rentáveis no médio e longo prazo.</p>`,
    },
    {
      id: "how-to-measure-results",
      trilhaId: "fundamentals",
      trilha: "fundamentos",
      slug: "como-medir-os-resultados",
      title: "Como medir os resultados",
      h1: ["Como medir os resultados ", "do marketing digital."],
      level: "Iniciante",
      minutes: 5,
      lead: "Quais indicadores acompanhar para saber se o investimento em marketing está gerando retorno real.",
      summary: [
        "Meça o que está perto da venda: contatos qualificados, orçamentos e fechamentos.",
        "Visitas e curtidas ajudam, mas não pagam as contas.",
        "Um relatório simples todo mês transforma a tomada de decisão.",
      ],
      related: ["conversão", "CPA", "ROAS"],
      body: `
<h2 id="comece-pelo-objetivo">Comece pelo objetivo</h2>
<p>Antes de olhar gráficos, defina o que significa sucesso para o seu negócio: mais mensagens no WhatsApp, mais reuniões agendadas ou mais vendas online? Esse resultado deve guiar toda a análise.</p>
<h2 id="numeros-que-importam">Os números que importam</h2>
<ul>
<li><strong>Conversões:</strong> quantas pessoas realizaram a ação principal.</li>
<li><strong>CPA:</strong> quanto custa gerar cada contato ou cada venda.</li>
<li><strong>ROAS:</strong> quanto você faturou para cada unidade monetária investida em anúncios.</li>
</ul>
<h2 id="rotina-simples">Uma rotina simples</h2>
<p>Escolha poucos indicadores, revise-os periodicamente e compare com o mês anterior. A consistência ao medir é o que permite escalar com segurança.</p>`,
    },

    // --------------------------------------------------------------- Métricas
    {
      id: "what-is-cpc",
      trilhaId: "metrics",
      trilha: "metricas",
      slug: "o-que-e-cpc",
      title: "O que é CPC",
      h1: ["O que é CPC e ", "como calcular."],
      level: "Iniciante",
      minutes: 4,
      lead: "Entenda o custo por clique e por que ele sozinho não diz se uma campanha é lucrativa.",
      summary: [
        "CPC significa Custo por Clique.",
        "Mostra quanto você paga, em média, por cada clique no seu anúncio.",
        "Um CPC baixo não garante vendas: olhe sempre para as conversões.",
      ],
      formula: ["Fórmula", "CPC = Investimento ÷ Cliques"],
      related: ["CTR", "CPA", "conversão"],
      body: `
<h2 id="o-que-e-cpc">O que é CPC</h2>
<p>CPC é o valor médio que você paga cada vez que alguém clica no seu anúncio. É uma das métricas mais comuns no Google Ads e no Meta Ads.</p>
<h2 id="como-calcular">Como calcular</h2>
{{formula}}
<p>Exemplo: se você investiu $500 e recebeu 250 cliques, seu CPC médio foi de $2.</p>
<h2 id="cpc-baixo-e-bom">CPC baixo é sempre bom?</h2>
<p>Nem sempre. Um clique barato que nunca se transforma em contato acaba saindo caro. Por isso, analise sempre o CPC junto com a taxa de conversão e o CPA.</p>`,
    },
    {
      id: "what-is-ctr",
      trilhaId: "metrics",
      trilha: "metricas",
      slug: "o-que-e-ctr",
      title: "O que é CTR",
      h1: ["O que é CTR e ", "como calcular."],
      level: "Iniciante",
      minutes: 4,
      lead: "A taxa de cliques mostra o quanto seus anúncios e resultados de busca chamam atenção.",
      summary: [
        "CTR significa Click-Through Rate, ou taxa de cliques.",
        "É a porcentagem de pessoas que viram o anúncio e clicaram.",
        "Um CTR baixo indica que a mensagem, o criativo ou o público precisam de ajustes.",
      ],
      formula: ["Fórmula", "CTR = (Cliques ÷ Impressões) × 100"],
      related: ["CPC", "ROAS", "conversão"],
      body: `
<h2 id="o-que-e-ctr">O que é CTR</h2>
<p>CTR é a porcentagem de pessoas que clicaram em um anúncio ou link em relação ao total de vezes em que ele foi exibido (impressões). Quanto mais alto, maior o interesse despertado pela sua proposta.</p>
<h2 id="como-calcular">Como calcular</h2>
{{formula}}
<p>Exemplo: se seu anúncio foi exibido 10.000 vezes e recebeu 300 cliques, o CTR foi de 3%.</p>
<h2 id="como-melhorar">Como melhorar</h2>
<p>Teste diferentes títulos e imagens, refine a segmentação e deixe bem claro no anúncio o que a pessoa vai encontrar ao clicar.</p>`,
    },
    {
      id: "what-is-roas",
      trilhaId: "metrics",
      trilha: "metricas",
      slug: "o-que-e-roas",
      title: "O que é ROAS",
      h1: ["O que é ROAS e ", "como calcular."],
      level: "Iniciante",
      minutes: 5,
      lead: "Conheça a métrica que mostra quanto voltou em vendas para cada dólar investido em anúncios.",
      summary: [
        "ROAS significa Return on Ad Spend (retorno sobre o investimento em anúncios).",
        "Mostra quanto você faturou para cada $1 investido em mídia.",
        "Um ROAS maior que 1 indica que a receita superou o gasto em anúncios.",
      ],
      formula: ["Fórmula", "ROAS = Receita ÷ Investimento"],
      related: ["CPA", "CPC", "conversão", "ticket médio"],
      body: `
<h2 id="o-que-e-roas">O que é ROAS</h2>
<p>ROAS é uma métrica de tráfego pago que compara a receita gerada pelos anúncios com o valor investido neles. É uma das formas mais diretas de avaliar o desempenho comercial de uma campanha.</p>
<h2 id="como-calcular">Como calcular</h2>
{{formula}}
<p><strong>Exemplo:</strong> uma empresa investiu $1.000 em anúncios e gerou $4.000 em vendas diretas a partir dessas campanhas. O ROAS é 4 (ou 4×): cada $1 investido produziu $4 em vendas.</p>
<h2 id="roas-nao-e-lucro">ROAS não é lucro líquido</h2>
<p>O ROAS mede faturamento bruto. Para conhecer o lucro real, lembre-se de descontar o custo do produto ou serviço, impostos e despesas operacionais.</p>`,
    },
    {
      id: "what-is-cpa",
      trilhaId: "metrics",
      trilha: "metricas",
      slug: "o-que-e-cpa",
      title: "O que é CPA",
      h1: ["O que é CPA e ", "como calcular."],
      level: "Iniciante",
      minutes: 5,
      lead: "O custo por aquisição mostra quanto realmente custa conquistar cada contato ou cada venda.",
      summary: [
        "CPA significa Custo por Aquisição.",
        "Mostra quanto você investe, em média, por cada lead ou venda conquistada.",
        "Avalie sempre o CPA frente ao valor que cada cliente traz para sua empresa.",
      ],
      formula: ["Fórmula", "CPA = Investimento ÷ Conversões"],
      related: ["CPC", "ROAS", "conversão"],
      body: `
<h2 id="o-que-e-cpa">O que é CPA</h2>
<p>CPA é o custo médio para alcançar uma aquisição — que pode ser uma venda online, um contato no WhatsApp ou um formulário enviado, conforme o objetivo definido.</p>
<h2 id="como-calcular">Como calcular</h2>
{{formula}}
<p>Exemplo: se você investiu $800 e obteve 40 contatos qualificados, seu CPA foi de $20 por contato.</p>
<h2 id="como-interpretar">Como interpretar</h2>
<p>Um CPA é bom ou ruim conforme sua margem e taxa de fechamento. Se cada contato custa $20 e um em cada cinco vira uma venda de $500, a campanha é altamente rentável.</p>`,
    },
    {
      id: "how-to-calculate-campaign-profit",
      trilhaId: "metrics",
      trilha: "metricas",
      slug: "como-calcular-o-lucro-de-uma-campanha",
      title: "Como calcular o lucro de uma campanha",
      h1: ["Como calcular o ", "lucro de uma campanha."],
      level: "Intermediário",
      minutes: 6,
      lead: "Faturar não é o mesmo que lucrar. Veja como calcular o retorno líquido real das suas campanhas.",
      summary: [
        "Lucro é o que sobra depois de descontar todos os custos envolvidos.",
        "Inclua o investimento em anúncios, o custo do produto ou serviço e os impostos.",
        "Conhecer seu ponto de equilíbrio permite escalar campanhas com segurança.",
      ],
      formula: ["Fórmula", "Lucro = Receita − Investimento − Custos"],
      related: ["ROAS", "CPA", "ticket médio"],
      body: `
<h2 id="o-que-entra-na-conta">O que entra na conta</h2>
<p>Para calcular o lucro real de uma campanha, some todos os custos necessários para entregar essas vendas: investimento em anúncios, custo direto do produto ou serviço, taxas de pagamento, impostos e operação.</p>
<h2 id="como-calcular">Como calcular</h2>
{{formula}}
<p>Exemplo: se a campanha gerou $4.000 em vendas, com $1.000 de investimento em anúncios e $2.000 em custos operacionais e de produto, o lucro líquido foi de $1.000.</p>
<h2 id="ponto-de-equilibrio">Ponto de equilíbrio</h2>
<p>Calcule o ROAS mínimo em que sua empresa não perde nem ganha dinheiro. Acima desse número você passa a gerar lucro real em cada venda.</p>`,
    },

    // ----------------------------------------------------------- Tráfego pago
    {
      id: "what-is-remarketing",
      trilhaId: "paid-traffic",
      trilha: "trafego-pago",
      slug: "o-que-e-remarketing",
      title: "O que é remarketing",
      h1: ["O que é remarketing e ", "quando usar."],
      level: "Iniciante",
      minutes: 4,
      lead: "Anúncios direcionados a quem já visitou seu site, lembrando essas pessoas de voltar e dar o próximo passo.",
      summary: [
        "O remarketing exibe anúncios para pessoas que já interagiram com sua marca.",
        "Funciona por meio de um pixel ou tag instalada no seu site.",
        "Costuma ter uma taxa de conversão bem mais alta porque o público já conhece você.",
      ],
      related: ["pixel", "conversão"],
      body: `
<h2 id="como-funciona">Como funciona</h2>
<p>Quando alguém visita seu site, o pixel registra essa ação. A partir daí, você pode exibir anúncios específicos no Instagram, Facebook, YouTube ou na rede do Google para manter sua proposta presente.</p>
<h2 id="quando-usar">Quando usar</h2>
<p>É ideal quando o cliente compara opções antes de decidir: viu seu serviço, mas ainda não pediu orçamento. O anúncio reforça a confiança e facilita o retorno.</p>
<h2 id="boas-praticas">Boas práticas</h2>
<p>Controle a frequência para não cansar o usuário, defina uma janela de tempo adequada e apresente uma mensagem clara convidando para a conversa.</p>`,
    },
    {
      id: "what-is-a-pixel",
      trilhaId: "paid-traffic",
      trilha: "trafego-pago",
      slug: "o-que-e-o-pixel",
      title: "O que é o Pixel",
      h1: ["O que é o Pixel e ", "por que instalar."],
      level: "Iniciante",
      minutes: 4,
      lead: "O código que registra as ações dos visitantes no seu site e alimenta a inteligência das suas campanhas.",
      summary: [
        "O pixel é um trecho de código que mede o que os usuários fazem no seu site.",
        "Permite registrar conversões reais e criar públicos de remarketing.",
        "Sem ele, as plataformas de anúncios otimizam no escuro.",
      ],
      related: ["remarketing", "conversão", "CPA"],
      body: `
<h2 id="o-que-e">O que é o Pixel</h2>
<p>O pixel é um pequeno código fornecido por plataformas como Meta e Google para instalar no seu site. Ele registra eventos importantes como visitar uma página, clicar no WhatsApp ou enviar um formulário.</p>
<h2 id="para-que-serve">Para que serve</h2>
<ul>
<li>Medir com exatidão quantas conversões cada anúncio gerou.</li>
<li>Criar públicos personalizados de remarketing.</li>
<li>Treinar o algoritmo para encontrar pessoas com maior chance de compra.</li>
</ul>
<h2 id="como-instalar">Como instalar</h2>
<p>Recomenda-se instalar via Google Tag Manager e testar cada evento antes de ativar o orçamento da campanha.</p>`,
    },
    {
      id: "what-is-performance-max",
      trilhaId: "paid-traffic",
      trilha: "trafego-pago",
      slug: "o-que-e-performance-max",
      title: "O que é Performance Max",
      h1: ["O que é Performance Max ", "no Google Ads."],
      level: "Intermediário",
      minutes: 6,
      lead: "A campanha do Google que integra múltiplos canais em um só lugar e otimiza conforme suas metas de negócio.",
      summary: [
        "O Performance Max combina Pesquisa, YouTube, Display, Discover, Gmail e Maps.",
        "Depende de metas de conversão precisas e bons criativos.",
        "Rende melhor quando alimentado com dados reais de contato e venda.",
      ],
      related: ["conversão", "CPA", "ROAS"],
      body: `
<h2 id="o-que-e">O que é</h2>
<p>O Performance Max permite anunciar em todo o inventário do Google a partir de uma única campanha. Você define as metas de conversão, o orçamento e as peças criativas, e o sistema automatiza a entrega.</p>
<h2 id="o-que-voce-controla">O que você controla</h2>
<ul>
<li>Quais ações são contabilizadas como conversão principal.</li>
<li>Segmentação geográfica e orçamento diário.</li>
<li>Textos, imagens, vídeos e sinais de público.</li>
</ul>
<h2 id="pontos-de-atencao">Pontos de atenção</h2>
<p>Como a distribuição é automática, configurar bem as conversões no Google Tag Manager e auditar os termos de busca é essencial para proteger a rentabilidade.</p>`,
    },

    // -------------------------------------------------------------------- SEO
    {
      id: "what-is-a-keyword",
      trilhaId: "seo",
      trilha: "seo",
      slug: "o-que-e-uma-palavra-chave",
      title: "O que é uma palavra-chave",
      h1: ["O que é uma palavra-chave ", "e como escolher."],
      level: "Iniciante",
      minutes: 5,
      lead: "O termo que a pessoa digita no Google e que orienta a estrutura do seu site e das suas campanhas.",
      summary: [
        "Uma palavra-chave é a frase que o usuário pesquisa no Google.",
        "Revela qual problema ele quer resolver e o quão perto está de comprar.",
        "Escolher os termos certos atrai visitas com real intenção comercial.",
      ],
      related: ["SEO", "SEO local"],
      body: `
<h2 id="o-que-e">O que é uma palavra-chave</h2>
<p>É a palavra ou frase exata que alguém digita em um buscador quando precisa de uma informação, produto ou serviço.</p>
<h2 id="como-escolher">Como escolher</h2>
<ul>
<li>Pense em como o seu cliente fala, não apenas nos termos técnicos do seu setor.</li>
<li>Priorize frases que demonstrem intenção de contratação, como "orçamento", "preço", "agência" ou "especialista".</li>
<li>Analise quais páginas aparecem hoje para esses termos e ofereça uma resposta mais clara e completa.</li>
</ul>
<h2 id="onde-usar">Onde usar</h2>
<p>No título principal (H1), subtítulos (H2), metadados e texto da página, sempre escrevendo com naturalidade para pessoas.</p>`,
    },
    {
      id: "what-is-local-seo",
      trilhaId: "seo",
      trilha: "seo",
      slug: "o-que-e-seo-local",
      title: "O que é SEO local",
      h1: ["O que é SEO local ", "e como se destacar no Google Maps."],
      level: "Iniciante",
      minutes: 5,
      lead: "Como fazer sua empresa aparecer quando alguém busca um serviço com intenção imediata de contato.",
      summary: [
        "O SEO local posiciona sua empresa nas buscas por proximidade e no Google Maps.",
        "O Perfil da Empresa no Google é a peça central dessa estratégia.",
        "Avaliações reais e informações consistentes impulsionam sua visibilidade.",
      ],
      related: ["SEO", "palavra-chave"],
      body: `
<h2 id="o-que-e">O que é SEO local</h2>
<p>É a frente de SEO voltada para posicionar negócios diante de usuários que buscam soluções prontas para contratar, destacando resultados no Google Maps e no topo do buscador.</p>
<h2 id="perfil-da-empresa">Perfil da Empresa no Google</h2>
<p>Preencha todos os campos: categoria principal, horários, telefone, site, fotos reais e lista de serviços. Mantenha tudo atualizado e responda sempre às avaliações.</p>
<h2 id="outros-sinais">Outros sinais que ajudam</h2>
<ul>
<li>Dados de contato consistentes no seu site e perfis digitais.</li>
<li>Páginas rápidas com informações claras sobre cada serviço.</li>
<li>Avaliações autênticas de clientes satisfeitos.</li>
</ul>`,
    },

    // ------------------------------------------------- Sites e landing pages
    {
      id: "what-makes-a-page-convert",
      trilhaId: "websites-and-landing-pages",
      trilha: "sites-e-landing-pages",
      slug: "o-que-faz-uma-pagina-converter",
      title: "O que faz uma página converter",
      h1: ["O que faz uma página ", "converter visitas em clientes."],
      level: "Iniciante",
      minutes: 5,
      lead: "Os três elementos que ajudam o visitante a agir: clareza, confiança e facilidade.",
      summary: [
        "Uma página que converte deixa claro o que oferece e qual é o próximo passo.",
        "Provas de confiança reduzem dúvidas: casos reais, clientes e resultados.",
        "Quanto mais simples o caminho até o contato, maior a conversão.",
      ],
      related: ["landing page", "conversão", "taxa de conversão"],
      body: `
<h2 id="clareza">Clareza</h2>
<p>Em poucos segundos o visitante precisa entender o que você faz, para quem e como dar o próximo passo. Um título direto e um botão de ação visível resolvem grande parte da jornada.</p>
<h2 id="confianca">Confiança</h2>
<p>Projetos reais no portfólio, logotipos de clientes, depoimentos e canais de contato claros demonstram solidez profissional por trás da tela.</p>
<h2 id="facilidade">Facilidade</h2>
<p>Formulários objetivos e acesso rápido ao WhatsApp evitam atrito. Cada campo desnecessário reduz a porcentagem de pessoas que concluem o contato.</p>`,
    },
    {
      id: "why-website-speed-matters",
      trilhaId: "websites-and-landing-pages",
      trilha: "sites-e-landing-pages",
      slug: "por-que-a-velocidade-do-site-importa",
      title: "Por que a velocidade do site importa",
      h1: ["Por que importa a ", "velocidade do seu site."],
      level: "Iniciante",
      minutes: 4,
      lead: "Um site lento perde clientes antes mesmo de mostrar sua oferta. Entenda o impacto e como otimizar.",
      summary: [
        "Sites lentos multiplicam o abandono, especialmente em celulares.",
        "O Google usa velocidade e experiência de página como fator de ranqueamento.",
        "Imagens em WebP, código limpo e bom servidor fazem toda a diferença.",
      ],
      related: ["SEO", "conversão"],
      body: `
<h2 id="o-impacto">O impacto</h2>
<p>A maioria das visitas vem do celular. Se a página demora vários segundos para responder, o usuário volta e escolhe outro fornecedor.</p>
<h2 id="o-que-deixa-um-site-lento">O que deixa um site lento</h2>
<ul>
<li>Imagens pesadas sem compressão moderna (como WebP ou AVIF).</li>
<li>Excesso de plugins, scripts de terceiros e fontes desnecessárias.</li>
<li>Servidores lentos ou sem cache adequado.</li>
</ul>
<h2 id="como-melhorar">Como melhorar</h2>
<p>Otimize cada imagem, carregue com prioridade o elemento principal da tela (LCP) e meça periodicamente o desempenho no PageSpeed Insights.</p>`,
    },
  ],
  es: [
    // ------------------------------------------------------------ Fundamentos
    {
      id: "what-is-digital-marketing",
      trilhaId: "fundamentals",
      trilha: "fundamentos",
      slug: "que-es-el-marketing-digital",
      title: "Qué es el marketing digital",
      h1: ["Qué es el marketing digital ", "y cómo funciona."],
      level: "Principiante",
      minutes: 4,
      lead: "Entiende qué es el marketing digital, cuáles son los canales principales y por dónde puede empezar tu empresa.",
      summary: [
        "Marketing digital es dar a conocer tu empresa y vender usando internet: sitio web, buscadores, redes sociales y anuncios.",
        "Su gran ventaja es poder medir qué resultado trae cada acción.",
        "Para cualquier negocio, lo esencial es ser encontrado y facilitar el contacto.",
      ],
      related: ["tráfico orgánico", "tráfico pago", "landing page"],
      body: `
<h2 id="que-es">Qué es el marketing digital</h2>
<p>El marketing digital es el conjunto de acciones que una empresa realiza en internet para ser encontrada, atraer personas interesadas y transformarlas en clientes. Incluye el sitio web, las búsquedas en Google, las redes sociales, los anuncios pagos y la atención por WhatsApp o correo electrónico.</p>
<h2 id="principales-canales">Principales canales</h2>
<ul>
<li><strong>Sitio web:</strong> tu espacio propio en internet, donde el cliente conoce tu propuesta y toma decisiones.</li>
<li><strong>SEO:</strong> el trabajo continuo para aparecer de forma orgánica en los buscadores.</li>
<li><strong>Tráfico pago:</strong> anuncios en Google, Instagram y Facebook para atraer clientes de inmediato.</li>
<li><strong>Redes sociales:</strong> presencia, contenido y relación diaria con tu audiencia.</li>
</ul>
<h2 id="por-donde-empezar">Por dónde empezar</h2>
<p>La base es contar con un sitio web rápido, una presencia bien cuidada en Google y una vía directa para que el cliente te escriba por WhatsApp o formulario. A partir de ahí, los anuncios y el contenido aceleran el crecimiento.</p>`,
    },
    {
      id: "organic-vs-paid-traffic",
      trilhaId: "fundamentals",
      trilha: "fundamentos",
      slug: "trafico-organico-y-trafico-pago",
      title: "Tráfico orgánico y tráfico pago",
      h1: ["Tráfico orgánico y tráfico pago: ", "cuál es la diferencia."],
      level: "Principiante",
      minutes: 5,
      lead: "Dos formas de llevar visitantes a tu sitio web. Mira cómo funciona cada una y cuándo utilizarlas.",
      summary: [
        "Tráfico es el nombre que reciben las visitas que llegan a tu sitio o perfil.",
        "El tráfico orgánico llega desde buscadores y redes, sin pagar por cada clic.",
        "El tráfico pago proviene de anuncios: inviertes y recibes visitas mientras la campaña está activa.",
      ],
      related: ["tráfico orgánico", "tráfico pago", "SEO"],
      body: `
<h2 id="trafico-organico">Tráfico orgánico</h2>
<p>Es el visitante que llega por cuenta propia, normalmente después de realizar una búsqueda en Google. No hay un pago por clic, pero sí requiere trabajo: el sitio debe estar bien estructurado y ofrecer contenido útil. Toma más tiempo construirlo, pero sigue atrayendo visitas de forma continua.</p>
<h2 id="trafico-pago">Tráfico pago</h2>
<p>Es el visitante que llega a través de un anuncio. Defines el presupuesto y el público, y pagas a Google o Meta por el alcance o los clics. El resultado es rápido y se mantiene activo mientras inviertes en la campaña.</p>
<h2 id="cual-elegir">Cuál elegir</h2>
<p>En la práctica, ambos se complementan. El tráfico pago trae resultados rápidos y permite validar ofertas; el orgánico construye una base sólida que reduce el costo de adquisición a mediano plazo.</p>`,
    },
    {
      id: "what-is-a-landing-page",
      trilhaId: "fundamentals",
      trilha: "fundamentos",
      slug: "que-es-una-landing-page",
      title: "Qué es una landing page",
      h1: ["Qué es una landing page ", "y para qué sirve."],
      level: "Principiante",
      minutes: 4,
      lead: "La página creada para una única oferta o acción, indispensable en campañas de publicidad digital.",
      summary: [
        "Una landing page es una página enfocada en un solo objetivo, como solicitar una cotización o agendar una cita.",
        "Elimina distracciones: sin menús extensos ni múltiples caminos de fuga.",
        "Es la página de destino ideal para rentabilizar tus anuncios.",
      ],
      related: ["landing page", "conversión", "tasa de conversión"],
      body: `
<h2 id="definicion">Definición</h2>
<p>Una landing page, o página de aterrizaje, es una página diseñada para recibir al visitante y guiarlo hacia una acción concreta: pedir un presupuesto, agendar una reunión, escribir por WhatsApp o comprar.</p>
<h2 id="diferencia-con-el-sitio">Diferencia frente a un sitio tradicional</h2>
<p>Un sitio institucional presenta toda la empresa, con varias secciones y enlaces. La landing page presenta una oferta puntual con un llamado a la acción principal. Menos distracciones significan mayor tasa de conversión.</p>
<h2 id="cuando-usarla">Cuándo usarla</h2>
<p>Siempre que lances una campaña con un objetivo específico. El anuncio despierta el interés y la landing page entrega exactamente lo prometido.</p>`,
    },
    {
      id: "what-is-seo",
      trilhaId: "fundamentals",
      trilha: "fundamentos",
      slug: "que-es-seo",
      title: "Qué es SEO",
      h1: ["Qué es SEO y ", "cómo funciona."],
      level: "Principiante",
      minutes: 6,
      lead: "SEO es el conjunto de prácticas para que tu sitio aparezca mejor posicionado en los buscadores, sin pagar por clic.",
      summary: [
        "SEO significa Search Engine Optimization (optimización para motores de búsqueda).",
        "Combina tres pilares: base técnica, contenido relevante y autoridad.",
        "Es un activo acumulativo y medible para tu empresa.",
      ],
      related: ["SEO", "palabra clave", "SEO local"],
      body: `
<h2 id="que-es-seo">Qué es SEO</h2>
<p>El SEO es el trabajo de hacer que tu sitio web sea fácil de encontrar, entender y navegar tanto para Google como para las personas. El objetivo es aparecer cuando alguien busca las soluciones que ofreces.</p>
<h2 id="tres-pilares">Los tres pilares del SEO</h2>
<ul>
<li><strong>Técnico:</strong> velocidad de carga, adaptación móvil y código limpio que los buscadores puedan indexar.</li>
<li><strong>Contenido:</strong> páginas y artículos que responden con claridad a las dudas reales de tus clientes.</li>
<li><strong>Autoridad:</strong> reseñas, menciones y enlaces desde otros sitios relevantes.</li>
</ul>
<h2 id="cuanto-tiempo-toma">Cuánto tiempo toma</h2>
<p>Las mejoras técnicas pueden impactar en pocas semanas, mientras que el posicionamiento competitivo se consolida mes a mes. Por eso el SEO es una de las inversiones más rentables a mediano y largo plazo.</p>`,
    },
    {
      id: "how-to-measure-results",
      trilhaId: "fundamentals",
      trilha: "fundamentos",
      slug: "como-medir-los-resultados",
      title: "Cómo medir los resultados",
      h1: ["Cómo medir los resultados ", "del marketing digital."],
      level: "Principiante",
      minutes: 5,
      lead: "Qué indicadores seguir para saber si tu inversión en marketing está generando retorno real.",
      summary: [
        "Mide lo que está cerca de la venta: contactos calificados, presupuestos y cierres.",
        "Las visitas y los 'me gusta' ayudan, pero no pagan las cuentas.",
        "Un reporte simple cada mes transforma la toma de decisiones.",
      ],
      related: ["conversión", "CPA", "ROAS"],
      body: `
<h2 id="empieza-por-el-objetivo">Empieza por el objetivo</h2>
<p>Antes de mirar gráficos, define qué significa éxito para tu negocio: ¿más mensajes de WhatsApp, más citas agendadas, más ventas en línea? Ese resultado debe guiar todo el análisis.</p>
<h2 id="numeros-que-importan">Los números que importan</h2>
<ul>
<li><strong>Conversiones:</strong> cuántas personas realizaron la acción clave.</li>
<li><strong>CPA:</strong> cuánto cuesta generar cada contacto o cada venta.</li>
<li><strong>ROAS:</strong> cuánto facturaste por cada unidad monetaria invertida en anuncios.</li>
</ul>
<h2 id="rutina-simple">Una rutina simple</h2>
<p>Elige pocos indicadores, revísalos de forma periódica y compáralos con el mes anterior. La consistencia al medir es lo que permite escalar con seguridad.</p>`,
    },

    // --------------------------------------------------------------- Métricas
    {
      id: "what-is-cpc",
      trilhaId: "metrics",
      trilha: "metricas",
      slug: "que-es-cpc",
      title: "Qué es CPC",
      h1: ["Qué es CPC y ", "cómo calcularlo."],
      level: "Principiante",
      minutes: 4,
      lead: "Entiende el costo por clic y por qué por sí solo no dice si una campaña es rentable.",
      summary: [
        "CPC significa Costo por Clic.",
        "Muestra cuánto pagas, en promedio, por cada clic en tu anuncio.",
        "Un CPC bajo no garantiza ventas: mira siempre las conversiones.",
      ],
      formula: ["Fórmula", "CPC = Inversión ÷ Clics"],
      related: ["CTR", "CPA", "conversión"],
      body: `
<h2 id="que-es-cpc">Qué es CPC</h2>
<p>El CPC es el valor promedio que pagas cada vez que alguien hace clic en tu anuncio. Es una de las métricas más frecuentes en Google Ads y Meta Ads.</p>
<h2 id="como-calcular">Cómo calcularlo</h2>
{{formula}}
<p>Ejemplo: si invertiste $500 y recibiste 250 clics, tu CPC promedio fue de $2.</p>
<h2 id="cpc-bajo-es-bueno">¿Un CPC bajo es siempre bueno?</h2>
<p>No necesariamente. Un clic barato que nunca se convierte en contacto termina saliendo caro. Por eso, analiza siempre el CPC junto con la tasa de conversión y el CPA.</p>`,
    },
    {
      id: "what-is-ctr",
      trilhaId: "metrics",
      trilha: "metricas",
      slug: "que-es-ctr",
      title: "Qué es CTR",
      h1: ["Qué es CTR y ", "cómo calcularlo."],
      level: "Principiante",
      minutes: 4,
      lead: "La tasa de clics muestra qué tanto llaman la atención tus anuncios y resultados de búsqueda.",
      summary: [
        "CTR significa Click-Through Rate, o tasa de clics.",
        "Es el porcentaje de personas que vieron el anuncio y hicieron clic.",
        "Un CTR bajo indica que el mensaje, el diseño o el público necesitan ajustes.",
      ],
      formula: ["Fórmula", "CTR = (Clics ÷ Impresiones) × 100"],
      related: ["CPC", "ROAS", "conversión"],
      body: `
<h2 id="que-es-ctr">Qué es CTR</h2>
<p>El CTR es el porcentaje de personas que hicieron clic en un anuncio o enlace en relación con el total de veces que fue mostrado (impresiones). Cuanto más alto, mayor interés despertó tu propuesta.</p>
<h2 id="como-calcular">Cómo calcularlo</h2>
{{formula}}
<p>Ejemplo: si tu anuncio se mostró 10.000 veces y recibió 300 clics, el CTR fue del 3%.</p>
<h2 id="como-mejorar">Cómo mejorarlo</h2>
<p>Prueba diferentes títulos e imágenes, afina la segmentación y deja muy claro en el anuncio qué encontrará la persona al hacer clic.</p>`,
    },
    {
      id: "what-is-roas",
      trilhaId: "metrics",
      trilha: "metricas",
      slug: "que-es-roas",
      title: "Qué es ROAS",
      h1: ["Qué es ROAS y ", "cómo calcularlo."],
      level: "Principiante",
      minutes: 5,
      lead: "Conoce la métrica que muestra cuánto volvió en ventas por cada dólar invertido en publicidad.",
      summary: [
        "ROAS significa Return on Ad Spend (retorno sobre la inversión publicitaria).",
        "Muestra cuánto facturaste por cada $1 invertido en anuncios.",
        "Un ROAS mayor a 1 indica que los ingresos superaron el gasto publicitario.",
      ],
      formula: ["Fórmula", "ROAS = Ingresos ÷ Inversión"],
      related: ["CPA", "CPC", "conversión", "ticket promedio"],
      body: `
<h2 id="que-es-roas">Qué es ROAS</h2>
<p>El ROAS es una métrica de tráfico pago que compara los ingresos generados por los anuncios con el monto invertido en ellos. Es una de las formas más directas de evaluar el rendimiento comercial de una campaña.</p>
<h2 id="como-calcular">Cómo calcularlo</h2>
{{formula}}
<p><strong>Ejemplo:</strong> una empresa invirtió $1.000 en anuncios y generó $4.000 en ventas directas desde esas campañas. El ROAS es 4 (o 4×): cada $1 invertido produjo $4 en ventas.</p>
<h2 id="roas-no-es-ganancia">ROAS no es ganancia neta</h2>
<p>El ROAS mide facturación bruta. Para conocer la utilidad real, recuerda descontar el costo del producto o servicio, impuestos y gastos operativos.</p>`,
    },
    {
      id: "what-is-cpa",
      trilhaId: "metrics",
      trilha: "metricas",
      slug: "que-es-cpa",
      title: "Qué es CPA",
      h1: ["Qué es CPA y ", "cómo calcularlo."],
      level: "Principiante",
      minutes: 5,
      lead: "El costo por adquisición muestra cuánto cuesta realmente conseguir cada contacto o cada venta.",
      summary: [
        "CPA significa Costo por Adquisición.",
        "Muestra cuánto inviertes, en promedio, por cada lead o venta lograda.",
        "Evalúa siempre el CPA frente al valor que cada cliente aporta a tu empresa.",
      ],
      formula: ["Fórmula", "CPA = Inversión ÷ Conversiones"],
      related: ["CPC", "ROAS", "conversión"],
      body: `
<h2 id="que-es-cpa">Qué es CPA</h2>
<p>El CPA es el costo promedio para lograr una adquisición, que puede ser una venta en línea, un contacto por WhatsApp o un formulario enviado, según lo que hayas definido como objetivo.</p>
<h2 id="como-calcular">Cómo calcularlo</h2>
{{formula}}
<p>Ejemplo: si invertiste $800 y obtuviste 40 contactos calificados, tu CPA fue de $20 por contacto.</p>
<h2 id="como-interpretarlo">Cómo interpretarlo</h2>
<p>Un CPA es bueno o malo en función de tu margen y tasa de cierre. Si cada contacto cuesta $20 y uno de cada cinco se convierte en una venta de $500, la campaña es altamente rentable.</p>`,
    },
    {
      id: "how-to-calculate-campaign-profit",
      trilhaId: "metrics",
      trilha: "metricas",
      slug: "como-calcular-la-ganancia-de-una-campana",
      title: "Cómo calcular la ganancia de una campaña",
      h1: ["Cómo calcular la ", "ganancia de una campaña."],
      level: "Intermedio",
      minutes: 6,
      lead: "Facturar no es lo mismo que ganar. Mira cómo calcular el retorno neto real de tus campañas.",
      summary: [
        "La ganancia es lo que queda después de descontar todos los costos asociados.",
        "Incluye la inversión publicitaria, el costo del producto o servicio y los impuestos.",
        "Conocer tu punto de equilibrio te permite escalar campañas con seguridad.",
      ],
      formula: ["Fórmula", "Ganancia = Ingresos − Inversión − Costos"],
      related: ["ROAS", "CPA", "ticket promedio"],
      body: `
<h2 id="que-entra-en-la-cuenta">Qué entra en la cuenta</h2>
<p>Para calcular la ganancia real de una campaña, suma todos los costos necesarios para entregar esas ventas: la inversión en anuncios, el costo directo del producto o servicio, comisiones de pasarela de pago, impuestos y logística.</p>
<h2 id="como-calcular">Cómo calcularla</h2>
{{formula}}
<p>Ejemplo: si la campaña generó $4.000 en ventas, con $1.000 de inversión en anuncios y $2.000 en costos operativos y de producto, la ganancia neta fue de $1.000.</p>
<h2 id="punto-de-equilibrio">Punto de equilibrio</h2>
<p>Calcula el ROAS mínimo en el que tu empresa no pierde ni gana dinero. Por encima de ese número comienzas a generar utilidad real en cada venta.</p>`,
    },

    // ----------------------------------------------------------- Tráfico pago
    {
      id: "what-is-remarketing",
      trilhaId: "paid-traffic",
      trilha: "trafico-pago",
      slug: "que-es-remarketing",
      title: "Qué es remarketing",
      h1: ["Qué es remarketing y ", "cuándo usarlo."],
      level: "Principiante",
      minutes: 4,
      lead: "Anuncios dirigidos a quienes ya visitaron tu sitio web, recordándoles volver y dar el siguiente paso.",
      summary: [
        "El remarketing muestra anuncios a personas que ya interactuaron con tu marca.",
        "Funciona mediante un píxel o etiqueta instalada en tu sitio web.",
        "Suele tener una tasa de conversión mucho más alta porque el público ya te conoce.",
      ],
      related: ["píxel", "conversión"],
      body: `
<h2 id="como-funciona">Cómo funciona</h2>
<p>Cuando alguien visita tu sitio web, el píxel registra esa acción. A partir de ahí, puedes mostrarle anuncios específicos en Instagram, Facebook, YouTube o la red de Google para mantener tu propuesta presente.</p>
<h2 id="cuando-usarlo">Cuándo usarlo</h2>
<p>Es ideal cuando el cliente compara opciones antes de decidir: vio tu servicio, pero aún no pidió presupuesto. El anuncio refuerza la confianza y facilita el regreso.</p>
<h2 id="buenas-practicas">Buenas prácticas</h2>
<p>Cuida la frecuencia para no saturar al usuario, define una ventana de tiempo adecuada y ofrece un mensaje claro que invite a conversar.</p>`,
    },
    {
      id: "what-is-a-pixel",
      trilhaId: "paid-traffic",
      trilha: "trafico-pago",
      slug: "que-es-el-pixel",
      title: "Qué es el Píxel",
      h1: ["Qué es el Píxel y ", "por qué instalarlo."],
      level: "Principiante",
      minutes: 4,
      lead: "El código que registra las acciones de los visitantes en tu sitio web y alimenta la inteligencia de tus campañas.",
      summary: [
        "El píxel es un fragmento de código que mide qué hacen los usuarios en tu sitio.",
        "Permite registrar conversiones reales y crear públicos de remarketing.",
        "Sin él, las plataformas de anuncios optimizan a ciegas.",
      ],
      related: ["remarketing", "conversión", "CPA"],
      body: `
<h2 id="que-es">Qué es el Píxel</h2>
<p>El píxel es un pequeño código que plataformas como Meta y Google proporcionan para instalar en tu sitio web. Registra eventos clave como ver una página, hacer clic en WhatsApp o completar un formulario.</p>
<h2 id="para-que-sirve">Para qué sirve</h2>
<ul>
<li>Medir con exactitud cuántas conversiones produjo cada anuncio.</li>
<li>Crear audiencias personalizadas de remarketing.</li>
<li>Entrenar al algoritmo para encontrar personas con mayor probabilidad de compra.</li>
</ul>
<h2 id="como-instalarlo">Cómo instalarlo</h2>
<p>Se recomienda instalarlo a través de Google Tag Manager y verificar que cada evento dispare correctamente antes de activar el presupuesto de campaña.</p>`,
    },
    {
      id: "what-is-performance-max",
      trilhaId: "paid-traffic",
      trilha: "trafico-pago",
      slug: "que-es-performance-max",
      title: "Qué es Performance Max",
      h1: ["Qué es Performance Max ", "en Google Ads."],
      level: "Intermedio",
      minutes: 6,
      lead: "La campaña de Google que integra múltiples canales en un solo lugar y optimiza según tus metas de negocio.",
      summary: [
        "Performance Max combina Búsqueda, YouTube, Display, Discover, Gmail y Maps.",
        "Depende de metas de conversión precisas y buenos recursos creativos.",
        "Rinde mejor cuando se alimenta con datos reales de contacto y venta.",
      ],
      related: ["conversión", "CPA", "ROAS"],
      body: `
<h2 id="que-es">Qué es</h2>
<p>Performance Max permite anunciar en todo el inventario de Google desde una única campaña. Tú defines las metas de conversión, el presupuesto y las piezas creativas, y el sistema automatiza la entrega.</p>
<h2 id="que-controlas">Qué controlas tú</h2>
<ul>
<li>Qué acciones se contabilizan como conversión principal.</li>
<li>La segmentación geográfica y el presupuesto diario.</li>
<li>Los textos, imágenes, videos y señales de audiencia.</li>
</ul>
<h2 id="puntos-de-atencion">Puntos de atención</h2>
<p>Dado que la distribución es automática, configurar bien las conversiones en Google Tag Manager y auditar los términos de búsqueda es fundamental para cuidar la rentabilidad.</p>`,
    },

    // -------------------------------------------------------------------- SEO
    {
      id: "what-is-a-keyword",
      trilhaId: "seo",
      trilha: "seo",
      slug: "que-es-una-palabra-clave",
      title: "Qué es una palabra clave",
      h1: ["Qué es una palabra clave ", "y cómo elegirla."],
      level: "Principiante",
      minutes: 5,
      lead: "El término que la persona escribe en Google y que orienta la estructura de tu sitio web y tus campañas.",
      summary: [
        "Una palabra clave es la frase que el usuario busca en Google.",
        "Revela qué problema quiere resolver y qué tan cerca está de comprar.",
        "Elegir los términos correctos atrae visitas con verdadera intención comercial.",
      ],
      related: ["SEO", "SEO local"],
      body: `
<h2 id="que-es">Qué es una palabra clave</h2>
<p>Es la palabra o frase exacta que alguien escribe en un buscador cuando necesita información, un producto o un servicio.</p>
<h2 id="como-elegirla">Cómo elegirla</h2>
<ul>
<li>Piensa en cómo habla tu cliente, no solo en los términos técnicos de tu sector.</li>
<li>Prioriza frases que demuestren intención de contratación, como "presupuesto", "precio", "agencia" o "especialista".</li>
<li>Analiza qué páginas aparecen hoy para esos términos y ofrece una respuesta más clara y completa.</li>
</ul>
<h2 id="donde-usarla">Dónde usarla</h2>
<p>En el título principal (H1), subtítulos (H2), metadatos y texto de la página, siempre escribiendo con naturalidad para las personas.</p>`,
    },
    {
      id: "what-is-local-seo",
      trilhaId: "seo",
      trilha: "seo",
      slug: "que-es-seo-local",
      title: "Qué es SEO local",
      h1: ["Qué es SEO local ", "y cómo destacar en Google Maps."],
      level: "Principiante",
      minutes: 5,
      lead: "Cómo lograr que tu empresa aparezca cuando alguien busca un servicio con intención inmediata de contacto.",
      summary: [
        "El SEO local posiciona tu empresa en las búsquedas de proximidad y en Google Maps.",
        "El Perfil de Negocio en Google es la pieza central de esta estrategia.",
        "Las reseñas reales y la información consistente impulsan tu visibilidad.",
      ],
      related: ["SEO", "palabra clave"],
      body: `
<h2 id="que-es">Qué es SEO local</h2>
<p>Es la rama del SEO enfocada en posicionar negocios ante usuarios que buscan soluciones listas para contratar, mostrando resultados destacados en el mapa de Google y en la parte superior del buscador.</p>
<h2 id="perfil-de-negocio">Perfil de Negocio en Google</h2>
<p>Completa todos los campos: categoría principal, horarios, teléfono, sitio web, fotografías reales y lista de servicios. Mantén todo actualizado y responde siempre a las reseñas.</p>
<h2 id="otras-senales">Otras señales que ayudan</h2>
<ul>
<li>Datos de contacto consistentes en tu sitio web y perfiles digitales.</li>
<li>Páginas rápidas con información clara sobre cada servicio.</li>
<li>Valoraciones auténticas de clientes satisfechos.</li>
</ul>`,
    },

    // ---------------------------------------------------- Sitios y landing pages
    {
      id: "what-makes-a-page-convert",
      trilhaId: "websites-and-landing-pages",
      trilha: "sitios-y-landing-pages",
      slug: "que-hace-que-una-pagina-convierta",
      title: "Qué hace que una página convierta",
      h1: ["Qué hace que una página ", "convierta visitas en clientes."],
      level: "Principiante",
      minutes: 5,
      lead: "Los tres elementos que ayudan al visitante a tomar acción: claridad, confianza y facilidad.",
      summary: [
        "Una página que convierte deja claro qué ofrece y cuál es el siguiente paso.",
        "Las pruebas de confianza reducen la duda: casos reales, clientes y resultados.",
        "Mientras más simple sea el camino hacia el contacto, mayor será la conversión.",
      ],
      related: ["landing page", "conversión", "tasa de conversión"],
      body: `
<h2 id="claridad">Claridad</h2>
<p>En pocos segundos el visitante debe entender qué haces, para quién y cómo dar el siguiente paso. Un titular directo y un botón de acción visible resuelven la mayor parte del recorrido.</p>
<h2 id="confianza">Confianza</h2>
<p>Proyectos reales en el portafolio, logotipos de clientes, testimonios y canales de contacto claros demuestran solidez profesional detrás de la pantalla.</p>
<h2 id="facilidad">Facilidad</h2>
<p>Formularios directos y acceso rápido a WhatsApp evitan fricciones. Cada campo innecesario reduce el porcentaje de personas que completan el pedido.</p>`,
    },
    {
      id: "why-website-speed-matters",
      trilhaId: "websites-and-landing-pages",
      trilha: "sitios-y-landing-pages",
      slug: "por-que-importa-la-velocidad-del-sitio",
      title: "Por qué importa la velocidad del sitio",
      h1: ["Por qué importa la ", "velocidad de tu sitio web."],
      level: "Principiante",
      minutes: 4,
      lead: "Un sitio lento pierde clientes antes siquiera de mostrar tu oferta. Conoce su impacto y cómo optimizarlo.",
      summary: [
        "Los sitios lentos multiplican el abandono, especialmente en teléfonos móviles.",
        "Google utiliza la velocidad y la experiencia de página como factor de posicionamiento.",
        "Imágenes en WebP, código limpio y buen servidor marcan la diferencia.",
      ],
      related: ["SEO", "conversión"],
      body: `
<h2 id="el-impacto">El impacto</h2>
<p>La mayoría de las visitas provienen del celular. Si la página tarda varios segundos en responder, el usuario vuelve atrás y elige a otro proveedor.</p>
<h2 id="que-hace-lento-un-sitio">Qué vuelve lento a un sitio</h2>
<ul>
<li>Imágenes pesadas sin compresión moderna (como WebP o AVIF).</li>
<li>Exceso de plugins, scripts de terceros y fuentes innecesarias.</li>
<li>Servidores lentos o sin caché adecuada.</li>
</ul>
<h2 id="como-mejorar">Cómo mejorarlo</h2>
<p>Optimiza cada imagen, carga con prioridad el elemento principal de la pantalla (LCP) y mide periódicamente tu rendimiento con PageSpeed Insights.</p>`,
    },
  ],
};

const GLOSSARY: Record<Locale, GlossaryItem[]> = {
  en: [
    {
      id: "average-order-value",
      term: "Average order value",
      def: "Average sales value per customer or order.",
    },
    {
      id: "conversion",
      term: "Conversion",
      def: "A valuable action taken by a visitor, such as submitting a form, messaging on WhatsApp, or making a purchase.",
    },
    {
      id: "conversion-rate",
      term: "Conversion rate",
      def: "Percentage of website visitors who complete the desired action.",
    },
    {
      id: "cpa",
      term: "CPA",
      def: "Cost per acquisition: how much it costs to earn each qualified lead or sale.",
      article: "metrics/what-is-cpa",
    },
    {
      id: "cpc",
      term: "CPC",
      def: "Cost per click: how much you pay each time someone clicks an ad.",
      article: "metrics/what-is-cpc",
    },
    {
      id: "ctr",
      term: "CTR",
      def: "Click-through rate: the percentage of people who saw an ad or link and clicked it.",
      article: "metrics/what-is-ctr",
    },
    {
      id: "keyword",
      term: "Keyword",
      def: "The term or phrase a person types into Google when looking for a solution.",
      article: "seo/what-is-a-keyword",
    },
    {
      id: "landing-page",
      term: "Landing page",
      def: "A dedicated page built around a single offer or conversion action.",
      article: "fundamentals/what-is-a-landing-page",
    },
    {
      id: "lead",
      term: "Lead",
      def: "A person or company that showed interest and shared their contact details.",
    },
    {
      id: "local-seo",
      term: "Local SEO",
      def: "Optimization focused on standing out in high-intent proximity searches and on Google Maps.",
      article: "seo/what-is-local-seo",
    },
    {
      id: "organic-traffic",
      term: "Organic traffic",
      def: "Visits arriving naturally from search engines and content, without paying per click.",
      article: "fundamentals/organic-and-paid-traffic",
    },
    {
      id: "paid-traffic",
      term: "Paid traffic",
      def: "Visits arriving at your site through paid advertising campaigns.",
      article: "fundamentals/organic-and-paid-traffic",
    },
    {
      id: "performance-max",
      term: "Performance Max",
      def: "A Google Ads campaign type that advertises across multiple channels while optimizing for your conversion goals.",
      article: "paid-traffic/what-is-performance-max",
    },
    {
      id: "pixel",
      term: "Pixel",
      def: "A code snippet installed on your site that records visitor actions to measure and optimize ads.",
      article: "paid-traffic/what-is-a-pixel",
    },
    {
      id: "remarketing",
      term: "Remarketing",
      def: "A strategy for showing ads to people who already visited your site or interacted with your brand.",
      article: "paid-traffic/what-is-remarketing",
    },
    {
      id: "roas",
      term: "ROAS",
      def: "Return on ad spend: revenue generated for every unit invested in ads.",
      article: "metrics/what-is-roas",
    },
    {
      id: "seo",
      term: "SEO",
      def: "Search engine optimization aimed at ranking higher organically.",
      article: "fundamentals/what-is-seo",
    },
  ],
  pt: [
    {
      id: "conversion",
      term: "Conversão",
      def: "Ação valiosa realizada pelo visitante, como enviar um formulário, chamar no WhatsApp ou comprar.",
    },
    {
      id: "cpa",
      term: "CPA",
      def: "Custo por aquisição: quanto custa conquistar cada contato qualificado ou cada venda.",
      article: "metricas/o-que-e-cpa",
    },
    {
      id: "cpc",
      term: "CPC",
      def: "Custo por clique: quanto você paga cada vez que alguém clica em um anúncio.",
      article: "metricas/o-que-e-cpc",
    },
    {
      id: "ctr",
      term: "CTR",
      def: "Taxa de cliques: a porcentagem de pessoas que viram um anúncio ou link e clicaram.",
      article: "metricas/o-que-e-ctr",
    },
    {
      id: "landing-page",
      term: "Landing page",
      def: "Página de destino criada para uma única oferta ou ação de conversão.",
      article: "fundamentos/o-que-e-uma-landing-page",
    },
    {
      id: "lead",
      term: "Lead",
      def: "Pessoa ou empresa que demonstrou interesse e deixou seus dados de contato.",
    },
    {
      id: "keyword",
      term: "Palavra-chave",
      def: "O termo ou frase que uma pessoa digita no Google ao procurar uma solução.",
      article: "seo/o-que-e-uma-palavra-chave",
    },
    {
      id: "performance-max",
      term: "Performance Max",
      def: "Campanha do Google Ads que anuncia em múltiplos canais otimizando conforme suas metas de conversão.",
      article: "trafego-pago/o-que-e-performance-max",
    },
    {
      id: "pixel",
      term: "Pixel",
      def: "Código instalado no site que registra as ações dos visitantes para medir e otimizar anúncios.",
      article: "trafego-pago/o-que-e-o-pixel",
    },
    {
      id: "remarketing",
      term: "Remarketing",
      def: "Estratégia para exibir anúncios a pessoas que já visitaram seu site ou interagiram com sua marca.",
      article: "trafego-pago/o-que-e-remarketing",
    },
    {
      id: "roas",
      term: "ROAS",
      def: "Retorno sobre o investimento em anúncios: receita gerada para cada unidade investida em mídia.",
      article: "metricas/o-que-e-roas",
    },
    {
      id: "seo",
      term: "SEO",
      def: "Otimização para mecanismos de busca com o objetivo de aparecer melhor posicionado de forma orgânica.",
      article: "fundamentos/o-que-e-seo",
    },
    {
      id: "local-seo",
      term: "SEO local",
      def: "Otimização focada em se destacar em buscas com intenção comercial direta e no Google Maps.",
      article: "seo/o-que-e-seo-local",
    },
    {
      id: "conversion-rate",
      term: "Taxa de conversão",
      def: "Porcentagem de visitantes do site que concluem a ação desejada.",
    },
    {
      id: "average-order-value",
      term: "Ticket médio",
      def: "Valor médio de venda por cliente ou pedido.",
    },
    {
      id: "organic-traffic",
      term: "Tráfego orgânico",
      def: "Visitas que chegam naturalmente de buscadores e conteúdos, sem pagar por clique.",
      article: "fundamentos/trafego-organico-e-trafego-pago",
    },
    {
      id: "paid-traffic",
      term: "Tráfego pago",
      def: "Visitas que chegam ao site por meio de campanhas de anúncios pagos.",
      article: "fundamentos/trafego-organico-e-trafego-pago",
    },
  ],
  es: [
    {
      id: "conversion",
      term: "Conversión",
      def: "Acción valiosa realizada por el visitante, como enviar un formulario, escribir por WhatsApp o comprar.",
    },
    {
      id: "cpa",
      term: "CPA",
      def: "Costo por adquisición: cuánto cuesta lograr cada contacto calificado o cada venta.",
      article: "metricas/que-es-cpa",
    },
    {
      id: "cpc",
      term: "CPC",
      def: "Costo por clic: cuánto pagas cada vez que alguien hace clic en un anuncio.",
      article: "metricas/que-es-cpc",
    },
    {
      id: "ctr",
      term: "CTR",
      def: "Tasa de clics: el porcentaje de personas que vieron un anuncio o enlace e hicieron clic.",
      article: "metricas/que-es-ctr",
    },
    {
      id: "landing-page",
      term: "Landing page",
      def: "Página de aterrizaje creada para una única oferta o acción de conversión.",
      article: "fundamentos/que-es-una-landing-page",
    },
    {
      id: "lead",
      term: "Lead",
      def: "Persona o empresa que demostró interés y dejó sus datos de contacto.",
    },
    {
      id: "keyword",
      term: "Palabra clave",
      def: "El término o frase que una persona escribe en Google al buscar una solución.",
      article: "seo/que-es-una-palabra-clave",
    },
    {
      id: "performance-max",
      term: "Performance Max",
      def: "Campaña de Google Ads que anuncia en múltiples canales optimizando según tus metas de conversión.",
      article: "trafico-pago/que-es-performance-max",
    },
    {
      id: "pixel",
      term: "Píxel",
      def: "Código instalado en el sitio que registra las acciones de los visitantes para medir y optimizar anuncios.",
      article: "trafico-pago/que-es-el-pixel",
    },
    {
      id: "remarketing",
      term: "Remarketing",
      def: "Estrategia para mostrar anuncios a personas que ya visitaron tu sitio o interactuaron con tu marca.",
      article: "trafico-pago/que-es-remarketing",
    },
    {
      id: "roas",
      term: "ROAS",
      def: "Retorno sobre la inversión publicitaria: ingresos generados por cada unidad invertida en anuncios.",
      article: "metricas/que-es-roas",
    },
    {
      id: "seo",
      term: "SEO",
      def: "Optimización para motores de búsqueda con el fin de aparecer mejor posicionado de forma orgánica.",
      article: "fundamentos/que-es-seo",
    },
    {
      id: "local-seo",
      term: "SEO local",
      def: "Optimización enfocada en destacar en búsquedas con intención comercial directa y en Google Maps.",
      article: "seo/que-es-seo-local",
    },
    {
      id: "conversion-rate",
      term: "Tasa de conversión",
      def: "Porcentaje de visitantes del sitio que completan la acción deseada.",
    },
    {
      id: "average-order-value",
      term: "Ticket promedio",
      def: "Valor promedio de venta por cada cliente o pedido.",
    },
    {
      id: "organic-traffic",
      term: "Tráfico orgánico",
      def: "Visitas que llegan de forma natural desde buscadores y contenidos, sin pagar por clic.",
      article: "fundamentos/trafico-organico-y-trafico-pago",
    },
    {
      id: "paid-traffic",
      term: "Tráfico pago",
      def: "Visitas que llegan al sitio a través de campañas de anuncios pagos.",
      article: "fundamentos/trafico-organico-y-trafico-pago",
    },
  ],
};

const POPULAR_SEARCHES: Record<Locale, string[]> = {
  en: ["CPC", "Local SEO", "Pixel", "Performance Max"],
  pt: ["CPC", "SEO local", "Pixel", "Performance Max"],
  es: ["CPC", "SEO local", "Píxel", "Performance Max"],
};

const POPULAR_GLOSSARY: Record<Locale, string[]> = {
  en: ["CPC", "CTR", "ROAS", "CPA", "Pixel", "Keyword", "Landing page", "Remarketing"],
  pt: ["CPC", "CTR", "ROAS", "CPA", "Pixel", "Palavra-chave", "Landing page", "Remarketing"],
  es: ["CPC", "CTR", "ROAS", "CPA", "Píxel", "Palabra clave", "Landing page", "Remarketing"],
};

export function getAcademyTrilhas(lang: Locale): Trilha[] {
  return TRILHAS[lang] ?? TRILHAS.en;
}

export function getAcademyArticles(lang: Locale): AcademyArticle[] {
  return ARTICLES[lang] ?? ARTICLES.en;
}

export function getAcademyGlossary(lang: Locale): GlossaryItem[] {
  return GLOSSARY[lang] ?? GLOSSARY.en;
}

export function getAcademyStartHere(lang: Locale): string[] {
  return START_HERE[lang] ?? START_HERE.en;
}

export function getAcademyPopularSearches(lang: Locale): string[] {
  return POPULAR_SEARCHES[lang] ?? POPULAR_SEARCHES.en;
}

export function getAcademyPopularGlossary(lang: Locale): string[] {
  return POPULAR_GLOSSARY[lang] ?? POPULAR_GLOSSARY.en;
}

export function getAcademyUI(lang: Locale): AcademyUI {
  return ACADEMY_UI[lang] ?? ACADEMY_UI.en;
}

export function getEquivalentTrilhaSlug(
  fromLang: Locale,
  slug: string,
  toLang: Locale,
): string | null {
  const sourceTrilha = getAcademyTrilhas(fromLang).find((t) => t.slug === slug);
  if (!sourceTrilha) return null;
  const targetTrilha = getAcademyTrilhas(toLang).find((t) => t.id === sourceTrilha.id);
  return targetTrilha ? targetTrilha.slug : null;
}

export function getEquivalentArticlePath(
  fromLang: Locale,
  trilhaSlug: string,
  articleSlug: string,
  toLang: Locale,
): { trilha: string; slug: string } | null {
  const sourceArticle = getAcademyArticles(fromLang).find(
    (a) => a.trilha === trilhaSlug && a.slug === articleSlug,
  );
  if (!sourceArticle) return null;
  const targetArticle = getAcademyArticles(toLang).find((a) => a.id === sourceArticle.id);
  return targetArticle ? { trilha: targetArticle.trilha, slug: targetArticle.slug } : null;
}

// Backwards-compatible default exports (Spanish) while pages migrate to locale getters.
export const trilhas: Trilha[] = TRILHAS.es;
export const startHere: string[] = START_HERE.es;
export const articles: AcademyArticle[] = ARTICLES.es;
export const glossary: GlossaryItem[] = GLOSSARY.es;
export const popularSearches: string[] = POPULAR_SEARCHES.es;
export const popularGlossary: string[] = POPULAR_GLOSSARY.es;
