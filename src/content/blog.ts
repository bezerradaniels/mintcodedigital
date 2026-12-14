// Mintcode Blog content (updates, news, and analysis) localized for global audiences in EN, PT, and ES.

export type Locale = "en" | "pt" | "es";

export interface BlogCategory {
  key: string;
  label: string;
  singular: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  category: string;
  featured?: boolean;
  date: string;
  minutes: number;
  cover: "a" | "b" | "c" | "d" | "e";
  title: string;
  excerpt: string;
  tags: string[];
  body: string;
}

export interface BlogUI {
  eyebrow: string;
  heroTitle: [string, string, string];
  heroLead: string;
  metaTitle: string;
  metaDescription: string;
  articlesAriaLabel: string;
  filterAriaLabel: string;
  allFilter: string;
  featuredLabel: string;
  readPrefix: string;
  emptyCategory: string;
  loadMore: string;
  blogBreadcrumb: string;
  homeBreadcrumb: string;
  teamAuthor: string;
  inThisArticle: string;
  shareTitle: string;
  copyLink: string;
  tagsAriaLabel: string;
  keepReading: string;
  viewBlog: string;
  readTimeUnit: string;
  blogName: string;
}

const BLOG_UI: Record<Locale, BlogUI> = {
  en: {
    eyebrow: "Mintcode Blog",
    heroTitle: ["Updates, news, and ", "analysis", " on digital marketing."],
    heroLead:
      "What is changing across Google, Meta, and search engines — and what it means for your business.",
    metaTitle: "Blog — Digital Marketing Updates, News & Analysis | Mintcode",
    metaDescription:
      "Digital marketing updates, news, and analysis: Google Ads, Meta Ads, SEO, and AI search explained clearly for growing businesses.",
    articlesAriaLabel: "Articles",
    filterAriaLabel: "Filter by category",
    allFilter: "All",
    featuredLabel: "Featured",
    readPrefix: "Read",
    emptyCategory: "No articles in this category yet.",
    loadMore: "Load more articles",
    blogBreadcrumb: "Blog",
    homeBreadcrumb: "Home",
    teamAuthor: "Mintcode Team",
    inThisArticle: "In this article",
    shareTitle: "Share",
    copyLink: "Link",
    tagsAriaLabel: "Tags",
    keepReading: "Keep reading",
    viewBlog: "View blog →",
    readTimeUnit: "min read",
    blogName: "Mintcode Blog",
  },
  pt: {
    eyebrow: "Blog Mintcode",
    heroTitle: ["Novidades, notícias e ", "análises", " de marketing digital."],
    heroLead:
      "O que está mudando no Google, na Meta e nos buscadores — e o que isso significa para a sua empresa.",
    metaTitle: "Blog — Novidades, Notícias e Análises de Marketing Digital | Mintcode",
    metaDescription:
      "Novidades, notícias e análises de marketing digital: Google Ads, Meta Ads, SEO e buscas com IA explicados com clareza para sua empresa.",
    articlesAriaLabel: "Artigos",
    filterAriaLabel: "Filtrar por categoria",
    allFilter: "Todos",
    featuredLabel: "Destaque",
    readPrefix: "Ler",
    emptyCategory: "Ainda não há artigos nesta categoria.",
    loadMore: "Carregar mais artigos",
    blogBreadcrumb: "Blog",
    homeBreadcrumb: "Início",
    teamAuthor: "Equipe Mintcode",
    inThisArticle: "Neste artigo",
    shareTitle: "Compartilhar",
    copyLink: "Link",
    tagsAriaLabel: "Tags",
    keepReading: "Continue lendo",
    viewBlog: "Ver blog →",
    readTimeUnit: "min de leitura",
    blogName: "Blog Mintcode",
  },
  es: {
    eyebrow: "Blog Mintcode",
    heroTitle: ["Novedades, noticias y ", "análisis", " de marketing digital."],
    heroLead:
      "Lo que está cambiando en Google, Meta y los buscadores, y lo que eso significa para tu empresa.",
    metaTitle: "Blog — Novedades, Noticias y Análisis de Marketing Digital | Mintcode",
    metaDescription:
      "Novedades, noticias y análisis de marketing digital: Google Ads, Meta Ads, SEO y búsquedas con IA, explicados con claridad para tu empresa.",
    articlesAriaLabel: "Artículos",
    filterAriaLabel: "Filtrar por categoría",
    allFilter: "Todos",
    featuredLabel: "Destacado",
    readPrefix: "Leer",
    emptyCategory: "Aún no hay artículos en esta categoría.",
    loadMore: "Cargar más artículos",
    blogBreadcrumb: "Blog",
    homeBreadcrumb: "Inicio",
    teamAuthor: "Equipo Mintcode",
    inThisArticle: "En este artículo",
    shareTitle: "Compartir",
    copyLink: "Enlace",
    tagsAriaLabel: "Etiquetas",
    keepReading: "Sigue leyendo",
    viewBlog: "Ver blog →",
    readTimeUnit: "min de lectura",
    blogName: "Blog Mintcode",
  },
};

const BLOG_CATEGORIES: Record<Locale, BlogCategory[]> = {
  en: [
    { key: "updates", label: "Updates", singular: "Update" },
    { key: "news", label: "News", singular: "News" },
    { key: "analysis", label: "Analysis", singular: "Analysis" },
  ],
  pt: [
    { key: "updates", label: "Novidades", singular: "Novidade" },
    { key: "news", label: "Notícias", singular: "Notícia" },
    { key: "analysis", label: "Análises", singular: "Análise" },
  ],
  es: [
    { key: "updates", label: "Novedades", singular: "Novedad" },
    { key: "news", label: "Noticias", singular: "Noticia" },
    { key: "analysis", label: "Análisis", singular: "Análisis" },
  ],
};

const BLOG_POSTS: Record<Locale, BlogPost[]> = {
  en: [
    {
      id: "performance-max",
      slug: "performance-max-for-businesses-what-works",
      category: "analysis",
      featured: true,
      date: "2026-11-12",
      minutes: 8,
      cover: "a",
      title: "Performance Max for businesses: what works and what to avoid",
      excerpt:
        "We analyzed campaigns from service and retail businesses to understand where budget performs best and where it gets wasted.",
      tags: ["Performance Max", "Google Ads", "Performance"],
      body: `
<p>Performance Max brings Search, YouTube, Display, Gmail, and Maps together in a single campaign. For many businesses this sounds convenient, but without the right signals, budget spreads across channels that do not bring real customers.</p>
<h2 id="the-landscape">The landscape</h2>
<p>Over the past months we analyzed campaigns for gyms, clinics, and retail businesses. The pattern was clear: accounts with well-configured conversion goals achieved far more stable results than those that left the campaign to "learn on its own."</p>
<p>Performance Max decides where to advertise based on the goals you set. If the goal is vague, the system optimizes for what is easiest to measure — and that is not always what drives sales.</p>
<h2 id="where-budget-performs">Where budget performs best</h2>
<ul>
<li>Targeting aligned with your real audience and operational reach.</li>
<li>WhatsApp, form, and phone call conversions marked as primary goals.</li>
<li>Creative assets refreshed every 30 days.</li>
</ul>
<blockquote>A good campaign measures sales, not just clicks.</blockquote>
<h2 id="most-common-mistakes">Most common mistakes</h2>
<p>Using a single campaign for every service, leaving the audience too broad, and failing to exclude your own brand terms are the most frequent mistakes. The first dilutes budget, the second attracts casual browsers without buying intent, and the third makes the campaign "buy" customers who were already looking for you.</p>
<h2 id="how-to-start">How to get started</h2>
<p>Start with one campaign per objective, clear conversion goals, and a four-week test budget. At the end, compare your cost per lead against what you can afford to invest per customer and decide whether to scale, adjust, or pause.</p>`,
    },
    {
      id: "google-ads-smb-changes",
      slug: "google-ads-changes-for-small-and-medium-businesses",
      category: "news",
      date: "2026-11-10",
      minutes: 5,
      cover: "b",
      title: "What is changing in Google Ads for small and medium businesses",
      excerpt:
        "What to review in your account and Business Profile so you do not lose visibility in high-intent searches.",
      tags: ["Google Ads", "SMBs"],
      body: `
<p>Google updates ad formats and assets frequently. Rather than chasing every announcement, it pays to keep a simple review routine so your company continues showing up strongly for people searching for your services.</p>
<h2 id="business-profile">Start with your Business Profile</h2>
<p>Key details like opening hours, phone number, website, and reviews come directly from it. Complete, up-to-date profiles help both organic results and ads that pull that information.</p>
<h2 id="what-to-review">What to review in your ad account</h2>
<ul>
<li>Targeting and reach configured in each campaign.</li>
<li>Active call extensions, sitelinks, and ad assets.</li>
<li>Call, form, and WhatsApp conversions accurately tracked.</li>
</ul>
<h2 id="next-steps">Next steps</h2>
<p>Set aside time each month to check these points. If you prefer, our team can run this audit and show you exactly what can be improved.</p>`,
    },
    {
      id: "instagram-or-google-first-budget",
      slug: "instagram-or-google-first-ad-budget",
      category: "analysis",
      date: "2026-11-06",
      minutes: 7,
      cover: "c",
      title: "Instagram or Google: where to invest your first ad budget",
      excerpt:
        "A simple way to decide between advertising to people already searching for you or to people who do not know your brand yet.",
      tags: ["Meta Ads", "Google Ads", "Budget"],
      body: `
<p>Anyone starting to invest in digital advertising wonders which channel to choose first. The answer depends on one question: are people already searching on Google for what you sell?</p>
<h2 id="existing-demand">When Google makes more sense</h2>
<p>Google captures existing demand. If someone types the exact service you offer into the search bar, that person is ready to compare and choose. Urgent services and direct-decision offers tend to perform very well here.</p>
<h2 id="creating-demand">When Instagram makes more sense</h2>
<p>Instagram and Facebook help build interest and recall. They work especially well for visual products, launches, and businesses where the decision relies on brand image and trust.</p>
<h2 id="how-to-decide">How to decide</h2>
<ul>
<li>Is there already active search demand for what you sell? Start with Google.</li>
<li>Does your product rely on visuals, discovery, and desire? Start with Instagram.</li>
<li>Still unsure? Split your test budget and compare cost per qualified lead.</li>
</ul>
<p>What matters most is measuring from day one so you make decisions based on numbers, not guesswork.</p>`,
    },
    {
      id: "ai-search-website-traffic",
      slug: "ai-search-and-website-traffic",
      category: "updates",
      date: "2026-11-03",
      minutes: 6,
      cover: "d",
      title: "AI Search: how Google's AI answers are changing website traffic",
      excerpt:
        "AI-generated answers are changing where people click. See how to adapt your content.",
      tags: ["SEO", "Artificial Intelligence"],
      body: `
<p>Search engines now display AI-generated answers at the top of the page. For website owners, this changes how content is planned: it is no longer enough to rank — you need to be the source the answer cites.</p>
<h2 id="what-changes">What changes for your website</h2>
<p>Many basic questions are answered directly on the results page. Because of that, generic content loses ground, while clear, specific, and trustworthy content is much more likely to be cited and visited.</p>
<h2 id="how-to-adapt">How to adapt</h2>
<ul>
<li>Answer your customers' real questions directly at the top of each page.</li>
<li>Keep your company information up to date: services, differentiators, and contact channels.</li>
<li>Use clear headings and structured data (Schema) so search engines and AI models can parse your pages easily.</li>
</ul>
<h2 id="what-to-measure">What to measure</h2>
<p>Track impressions and clicks per page in Search Console, and monitor leads generated on your site. Isolated pageviews tell you far less than they used to.</p>`,
    },
    {
      id: "sales-report-by-channel",
      slug: "sales-report-by-channel",
      category: "updates",
      date: "2026-10-28",
      minutes: 3,
      cover: "e",
      title: "Mintcode launches channel-by-channel sales report for clients",
      excerpt:
        "A single summary shows where every lead comes from: ads, organic search, or direct WhatsApp.",
      tags: ["Mintcode", "Reports"],
      body: `
<p>Knowing how much you spent is easy. The hard part is knowing where each customer actually came from. That is why our clients receive a clear report organizing results by channel.</p>
<h2 id="what-the-report-shows">What the report shows</h2>
<ul>
<li>Leads and sales generated from Google Ads and Meta Ads.</li>
<li>Visits and leads coming from organic search.</li>
<li>Conversations started directly from the website's WhatsApp button.</li>
</ul>
<h2 id="why-it-matters">Why it matters</h2>
<p>With every channel side by side, it becomes obvious where to invest more and what needs adjustment. Want to see an example? Get in touch.</p>`,
    },
    {
      id: "7-signs-website-losing-clients",
      slug: "7-signs-your-website-is-losing-clients",
      category: "analysis",
      date: "2026-10-22",
      minutes: 6,
      cover: "a",
      title: "7 signs your website is losing customers",
      excerpt:
        "Common issues that drive visitors away — and how to spot each one in minutes.",
      tags: ["Websites", "Conversion"],
      body: `
<p>The problem is not always a lack of traffic. Often visitors arrive and leave because the site does not help them take the next step. Check these seven signs.</p>
<h2 id="technical-signs">Technical signs</h2>
<ol>
<li><strong>Slow loading times.</strong> On mobile, a few extra seconds are enough for visitors to abandon the page.</li>
<li><strong>Poor mobile experience.</strong> Tiny text, cramped buttons, or hard-to-use menus.</li>
<li><strong>Not showing up on Google.</strong> Search your company name and the main service you sell.</li>
</ol>
<h2 id="content-signs">Content signs</h2>
<ol start="4">
<li><strong>No visible WhatsApp or contact button.</strong> Anyone who has to hunt for how to reach you usually gives up.</li>
<li><strong>Unclear offer.</strong> What you do, how you work, and how to hire you should be obvious in seconds.</li>
<li><strong>No trust signals.</strong> Testimonials, real case studies, and client work help people decide.</li>
<li><strong>No tracking.</strong> If you do not know how many leads your site generates, you do not know if it is working.</li>
</ol>
<h2 id="what-to-do-now">What to do now</h2>
<p>Open your site on your phone, search for your service, and try to contact yourself as if you were a new customer. Whatever slows down that journey is the first thing to fix.</p>`,
    },
    {
      id: "meta-whatsapp-conversion-tracking",
      slug: "meta-whatsapp-conversion-tracking-update",
      category: "news",
      date: "2026-10-15",
      minutes: 4,
      cover: "b",
      title: "Meta updates conversion tracking for Click-to-WhatsApp campaigns",
      excerpt:
        "Running ads that send people to WhatsApp? See what to check in your account to keep measuring leads accurately.",
      tags: ["Meta Ads", "WhatsApp"],
      body: `
<p>Click-to-WhatsApp campaigns are among the most effective ways to start sales conversations, and their performance depends on how tracking is configured. Whenever the platform updates its rules, it is worth reviewing the essentials.</p>
<h2 id="what-to-review">What to review</h2>
<ul>
<li>Which event is being counted as the primary campaign result.</li>
<li>Whether reported conversations match the messages actually arriving in WhatsApp.</li>
<li>Whether your account is properly connected to your website and pixel.</li>
</ul>
<h2 id="why-it-matters">Why it matters</h2>
<p>When tracking is inaccurate, the algorithm optimizes for the wrong outcome, silently driving up your cost per lead.</p>`,
    },
  ],
  pt: [
    {
      id: "performance-max",
      slug: "performance-max-para-empresas-o-que-funciona",
      category: "analysis",
      featured: true,
      date: "2026-11-12",
      minutes: 8,
      cover: "a",
      title: "Performance Max para empresas: o que funciona e o que evitar",
      excerpt:
        "Analisamos campanhas de empresas de serviços e comércio para entender onde o orçamento rende mais e onde se perde.",
      tags: ["Performance Max", "Google Ads", "Performance"],
      body: `
<p>O Performance Max reúne Pesquisa, YouTube, Display, Gmail e Maps em uma única campanha. Para muitas empresas isso parece prático, mas sem os sinais corretos o orçamento se dispersa em canais que não trazem clientes reais.</p>
<h2 id="o-cenario">O cenário</h2>
<p>Nos últimos meses analisamos campanhas de academias, clínicas e comércios. O padrão foi claro: contas com metas de conversão bem configuradas obtiveram resultados muito mais estáveis do que aquelas que deixaram a campanha "aprender sozinha".</p>
<p>O Performance Max decide onde anunciar com base nas metas que você define. Se a meta é ambígua, o sistema otimiza para o que é fácil de medir — e isso nem sempre é o que gera vendas.</p>
<h2 id="onde-o-orcamento-rende">Onde o orçamento rende mais</h2>
<ul>
<li>Segmentação ajustada ao público e ao alcance real da sua operação.</li>
<li>Conversões de WhatsApp, formulários e ligações marcadas como principais.</li>
<li>Recursos criativos atualizados a cada 30 dias.</li>
</ul>
<blockquote>Uma boa campanha é aquela que mede vendas, não apenas cliques.</blockquote>
<h2 id="erros-mais-comuns">Erros mais comuns</h2>
<p>Usar a mesma campanha para todos os serviços, deixar o público aberto demais e não excluir termos da própria marca são os erros mais frequentes. O primeiro dilui o orçamento, o segundo atrai curiosos sem intenção de compra e o terceiro faz a campanha "comprar" clientes que já estavam procurando por você.</p>
<h2 id="como-comecar">Como começar</h2>
<p>Comece com uma campanha por objetivo, metas de conversão claras e um orçamento de teste de quatro semanas. Ao final, compare o custo por contato com o que você pode investir por cliente e decida se escala, ajusta ou pausa.</p>`,
    },
    {
      id: "google-ads-smb-changes",
      slug: "mudancas-nos-anuncios-do-google-para-pmes",
      category: "news",
      date: "2026-11-10",
      minutes: 5,
      cover: "b",
      title: "O que muda nos anúncios do Google para pequenas e médias empresas",
      excerpt:
        "O que revisar na sua conta e no Perfil da Empresa para não perder espaço nas buscas com intenção de compra.",
      tags: ["Google Ads", "PMEs"],
      body: `
<p>O Google ajusta formatos e recursos de anúncios com frequência. Em vez de perseguir cada novidade, vale manter uma rotina simples de revisão para que sua empresa continue aparecendo bem para quem busca seus serviços.</p>
<h2 id="perfil-da-empresa">Comece pelo Perfil da Empresa</h2>
<p>De lá saem dados essenciais como horários, telefone, site e avaliações. Perfis completos e atualizados ajudam tanto nos resultados orgânicos quanto nos anúncios que utilizam essas informações.</p>
<h2 id="o-que-revisar">O que revisar na conta de anúncios</h2>
<ul>
<li>Segmentação e alcance configurados em cada campanha.</li>
<li>Extensões de chamada, sitelinks e recursos ativos.</li>
<li>Conversões de ligações, formulários e WhatsApp corretamente medidas.</li>
</ul>
<h2 id="proximos-passos">Próximos passos</h2>
<p>Reserve um momento todo mês para verificar esses pontos. Se preferir, nossa equipe realiza essa auditoria e mostra exatamente o que pode ser melhorado.</p>`,
    },
    {
      id: "instagram-or-google-first-budget",
      slug: "instagram-ou-google-primeiro-orcamento",
      category: "analysis",
      date: "2026-11-06",
      minutes: 7,
      cover: "c",
      title: "Instagram ou Google: onde investir seu primeiro orçamento de anúncios",
      excerpt:
        "Uma forma simples de decidir entre anunciar para quem já procura por você ou para quem ainda não conhece sua marca.",
      tags: ["Meta Ads", "Google Ads", "Orçamento"],
      body: `
<p>Quem começa a investir em publicidade digital costuma se perguntar qual canal escolher. A resposta depende de uma pergunta anterior: as pessoas já pesquisam no Google pelo que você vende?</p>
<h2 id="demanda-existente">Quando faz mais sentido o Google</h2>
<p>O Google captura demanda que já existe. Se alguém digita no buscador o serviço exato que você oferece, essa pessoa está pronta para comparar e escolher. Serviços de urgência ou decisão direta costumam funcionar muito bem aqui.</p>
<h2 id="criar-demanda">Quando faz mais sentido o Instagram</h2>
<p>Instagram e Facebook ajudam a gerar interesse e lembrança de marca. Funcionam muito bem para produtos visuais, lançamentos e negócios em que a decisão passa pela imagem e pela confiança.</p>
<h2 id="como-decidir">Como decidir</h2>
<ul>
<li>Já existe busca ativa pelo que você vende? Comece pelo Google.</li>
<li>Seu produto depende de imagem, descoberta e desejo? Comece pelo Instagram.</li>
<li>Ficou em dúvida? Divida o orçamento de teste e compare o custo por contato qualificado.</li>
</ul>
<p>O importante é medir desde o primeiro dia para decidir com números, e não com suposições.</p>`,
    },
    {
      id: "ai-search-website-traffic",
      slug: "busca-com-ia-e-o-trafego-dos-sites",
      category: "updates",
      date: "2026-11-03",
      minutes: 6,
      cover: "d",
      title: "Busca com IA: como as respostas do Google estão mudando o tráfego dos sites",
      excerpt:
        "As respostas geradas por IA mudam onde as pessoas clicam. Veja como adaptar seu conteúdo.",
      tags: ["SEO", "Inteligência Artificial"],
      body: `
<p>Os buscadores agora exibem respostas geradas por inteligência artificial no topo da página. Para quem tem um site, isso muda a forma de pensar o conteúdo: já não basta aparecer, é preciso ser a fonte que a resposta cita.</p>
<h2 id="o-que-muda">O que muda para o seu site</h2>
<p>Parte das dúvidas básicas é respondida diretamente na página de resultados. Por isso, o conteúdo genérico perde espaço, enquanto o conteúdo claro, específico e confiável tem muito mais chance de ser citado e visitado.</p>
<h2 id="como-se-adaptar">Como se adaptar</h2>
<ul>
<li>Responda às dúvidas reais dos seus clientes de forma direta logo no início de cada página.</li>
<li>Mantenha as informações da empresa atualizadas: serviços, diferenciais e canais de contato.</li>
<li>Use títulos claros e dados estruturados (Schema) para facilitar a leitura por buscadores e modelos de IA.</li>
</ul>
<h2 id="o-que-medir">O que medir</h2>
<p>Acompanhe no Search Console as impressões e cliques por página e, no seu site, os contatos gerados. Visitas isoladas dizem muito menos do que antes.</p>`,
    },
    {
      id: "sales-report-by-channel",
      slug: "relatorio-de-vendas-por-canal",
      category: "updates",
      date: "2026-10-28",
      minutes: 3,
      cover: "e",
      title: "Mintcode lança relatório de vendas por canal para clientes",
      excerpt:
        "Um resumo único mostra de onde vem cada contato: anúncios, buscas orgânicas ou WhatsApp direto.",
      tags: ["Mintcode", "Relatórios"],
      body: `
<p>Saber quanto foi investido é fácil. O difícil costuma ser saber de onde veio cada cliente. Por isso nossos clientes recebem um relatório claro que organiza os resultados por canal.</p>
<h2 id="o-que-mostra">O que o relatório mostra</h2>
<ul>
<li>Contatos e vendas gerados pelo Google Ads e pelo Meta Ads.</li>
<li>Visitas e contatos vindos de buscas orgânicas.</li>
<li>Conversas iniciadas diretamente pelo botão de WhatsApp do site.</li>
</ul>
<h2 id="para-que-serve">Para que serve</h2>
<p>Com todos os canais lado a lado, fica claro onde vale investir mais e o que precisa de ajustes. Quer ver um exemplo? Fale conosco.</p>`,
    },
    {
      id: "7-signs-website-losing-clients",
      slug: "7-sinais-de-que-seu-site-esta-perdendo-clientes",
      category: "analysis",
      date: "2026-10-22",
      minutes: 6,
      cover: "a",
      title: "7 sinais de que seu site está perdendo clientes",
      excerpt:
        "Problemas comuns que afastam visitantes e como identificar cada um em poucos minutos.",
      tags: ["Sites", "Conversão"],
      body: `
<p>Nem sempre o problema é falta de visitas. Muitas vezes o visitante chega e vai embora porque o site não o ajuda a dar o próximo passo. Confira estes sete sinais.</p>
<h2 id="sinais-tecnicos">Sinais técnicos</h2>
<ol>
<li><strong>Demora para carregar.</strong> No celular, poucos segundos extras fazem a pessoa abandonar a página.</li>
<li><strong>Não se adapta bem ao celular.</strong> Textos pequenos, botões apertados ou menus difíceis de usar.</li>
<li><strong>Não aparece no Google.</strong> Pesquise o nome da sua empresa e o principal serviço que você vende.</li>
</ol>
<h2 id="sinais-de-conteudo">Sinais de conteúdo</h2>
<ol start="4">
<li><strong>Sem botão de WhatsApp ou contato visível.</strong> Quem precisa procurar como falar com você costuma desistir.</li>
<li><strong>Sem informação clara.</strong> O que você faz, como trabalha e como contratar devem ficar claros em segundos.</li>
<li><strong>Sem provas de confiança.</strong> Depoimentos, casos reais e clientes atendidos ajudam na decisão.</li>
<li><strong>Sem medição.</strong> Se você não sabe quantos contatos seu site gera, não sabe se ele está funcionando.</li>
</ol>
<h2 id="o-que-fazer">O que fazer agora</h2>
<p>Abra seu site no celular, faça uma busca pelo seu serviço e tente entrar em contato como se fosse um cliente novo. O que travar esse caminho é o primeiro ponto a corrigir.</p>`,
    },
    {
      id: "meta-whatsapp-conversion-tracking",
      slug: "meta-e-a-medicao-de-conversoes-no-whatsapp",
      category: "news",
      date: "2026-10-15",
      minutes: 4,
      cover: "b",
      title: "Meta atualiza a medição de conversões em campanhas para WhatsApp",
      excerpt:
        "Faz anúncios direcionados para o WhatsApp? Veja o que revisar na sua conta para continuar medindo contatos corretamente.",
      tags: ["Meta Ads", "WhatsApp"],
      body: `
<p>As campanhas com destino ao WhatsApp estão entre as mais eficazes para gerar conversas comerciais, e o desempenho depende de como a medição está configurada. Quando a plataforma atualiza suas regras, vale revisar o essencial.</p>
<h2 id="o-que-revisar">O que revisar</h2>
<ul>
<li>Qual evento está sendo contado como resultado principal da campanha.</li>
<li>Se o número de conversas iniciadas bate com as mensagens que realmente chegam ao WhatsApp.</li>
<li>Se a conta está conectada corretamente ao site e ao pixel.</li>
</ul>
<h2 id="por-que-importa">Por que importa</h2>
<p>Se a medição estiver imprecisa, o algoritmo otimiza para o resultado errado, elevando o custo por contato sem que você perceba.</p>`,
    },
  ],
  es: [
    {
      id: "performance-max",
      slug: "performance-max-para-empresas-que-funcionan",
      category: "analysis",
      featured: true,
      date: "2026-11-12",
      minutes: 8,
      cover: "a",
      title: "Performance Max para negocios: qué funciona y qué evitar",
      excerpt:
        "Analizamos campañas de empresas de servicios y comercio para entender dónde rinde más el presupuesto y dónde se pierde.",
      tags: ["Performance Max", "Google Ads", "Rendimiento"],
      body: `
<p>Performance Max reúne Búsqueda, YouTube, Display, Gmail y Maps en una sola campaña. Para muchas empresas esto suena práctico, pero sin las señales adecuadas el presupuesto se dispersa en canales que no traen clientes reales.</p>
<h2 id="el-escenario">El escenario</h2>
<p>En los últimos meses analizamos campañas de gimnasios, clínicas y comercios. El patrón fue claro: las cuentas con metas de conversión bien configuradas obtuvieron resultados mucho más estables que aquellas que dejaron que la campaña "aprendiera sola".</p>
<p>Performance Max decide dónde anunciar en función de las metas que defines. Si la meta es ambigua, el sistema optimiza para lo que es fácil de medir, y eso no siempre es lo que genera ventas.</p>
<h2 id="donde-rinde-el-presupuesto">Dónde rinde el presupuesto</h2>
<ul>
<li>Segmentación ajustada al público y alcance real de tu operación.</li>
<li>Conversiones de WhatsApp, formularios y llamadas marcadas como principales.</li>
<li>Recursos creativos actualizados cada 30 días.</li>
</ul>
<blockquote>Una buena campaña es la que mide ventas, no solo clics.</blockquote>
<h2 id="errores-mas-comunes">Errores más comunes</h2>
<p>Usar una misma campaña para todos los servicios, dejar la audiencia demasiado abierta y no excluir términos de la propia marca son los errores más frecuentes. El primero diluye el presupuesto, el segundo atrae curiosos sin intención de compra y el tercero hace que la campaña "compre" clientes que ya te estaban buscando.</p>
<h2 id="como-empezar">Cómo empezar</h2>
<p>Comienza con una campaña por objetivo, metas de conversión claras y un presupuesto de prueba de cuatro semanas. Al finalizar, compara el costo por contacto con lo que puedes invertir por cliente y decide si escalas, ajustas o pausas.</p>`,
    },
    {
      id: "google-ads-smb-changes",
      slug: "cambios-en-anuncios-de-google-para-pymes",
      category: "news",
      date: "2026-11-10",
      minutes: 5,
      cover: "b",
      title: "Qué cambia en los anuncios de Google para pequeñas y medianas empresas",
      excerpt:
        "Qué revisar en tu cuenta y en tu Perfil de Negocio para no perder espacio en las búsquedas con intención de compra.",
      tags: ["Google Ads", "PyMEs"],
      body: `
<p>Google ajusta formatos y recursos de anuncios con frecuencia. En lugar de perseguir cada novedad, conviene mantener una rutina simple de revisión para que tu empresa siga apareciendo bien ante quienes buscan tus servicios.</p>
<h2 id="perfil-de-negocio">Comienza por el Perfil de Negocio</h2>
<p>De ahí salen datos clave como horarios, teléfono, sitio web y reseñas. Los perfiles completos y actualizados ayudan tanto en los resultados orgánicos como en los anuncios que utilizan esa información.</p>
<h2 id="que-revisar">Qué revisar en la cuenta de anuncios</h2>
<ul>
<li>Segmentación y alcance configurados en cada campaña.</li>
<li>Extensiones de llamada, enlaces de sitio y recursos activos.</li>
<li>Conversiones de llamadas, formularios y WhatsApp correctamente medidas.</li>
</ul>
<h2 id="proximos-pasos">Próximos pasos</h2>
<p>Reserva un momento cada mes para verificar estos puntos. Si lo prefieres, nuestro equipo realiza esa auditoría y te muestra qué se puede mejorar.</p>`,
    },
    {
      id: "instagram-or-google-first-budget",
      slug: "instagram-o-google-primer-presupuesto",
      category: "analysis",
      date: "2026-11-06",
      minutes: 7,
      cover: "c",
      title: "Instagram o Google: dónde invertir tu primer presupuesto de anuncios",
      excerpt:
        "Una forma simple de decidir entre anunciar para quien ya te busca o para quien todavía no conoce tu marca.",
      tags: ["Meta Ads", "Google Ads", "Presupuesto"],
      body: `
<p>Quien empieza a invertir en publicidad digital suele preguntarse qué canal elegir. La respuesta depende de una pregunta previa: ¿las personas ya buscan en Google lo que vendes?</p>
<h2 id="demanda-existente">Cuándo tiene más sentido Google</h2>
<p>Google captura demanda que ya existe. Si alguien escribe en el buscador el servicio exacto que ofreces, esa persona está lista para comparar y elegir. Los servicios de urgencia o de decisión directa suelen funcionar muy bien aquí.</p>
<h2 id="crear-demanda">Cuándo tiene más sentido Instagram</h2>
<p>Instagram y Facebook ayudan a generar interés y recordación. Funcionan muy bien para productos visuales, lanzamientos y negocios donde la decisión pasa por la imagen y la confianza en la marca.</p>
<h2 id="como-decidir">Cómo decidir</h2>
<ul>
<li>¿Ya existe búsqueda activa por lo que vendes? Empieza por Google.</li>
<li>¿Tu producto depende de imagen, descubrimiento y deseo? Empieza por Instagram.</li>
<li>¿Tienes dudas? Divide el presupuesto de prueba y compara el costo por contacto calificado.</li>
</ul>
<p>Lo importante es medir desde el primer día, para decidir con números y no con suposiciones.</p>`,
    },
    {
      id: "ai-search-website-traffic",
      slug: "busqueda-con-ia-y-el-trafico-de-los-sitios",
      category: "updates",
      date: "2026-11-03",
      minutes: 6,
      cover: "d",
      title: "Búsqueda con IA: cómo las respuestas de Google están cambiando el tráfico web",
      excerpt:
        "Las respuestas generadas por IA cambian dónde hacen clic las personas. Mira cómo adaptar tu contenido.",
      tags: ["SEO", "Inteligencia artificial"],
      body: `
<p>Los buscadores ahora muestran respuestas generadas por inteligencia artificial en la parte superior de la página. Para quien tiene un sitio web, esto cambia la forma de pensar el contenido: ya no basta con aparecer, es necesario ser la fuente que la respuesta cita.</p>
<h2 id="que-cambia">Qué cambia para tu sitio</h2>
<p>Parte de las preguntas básicas se responden directamente en la página de resultados. Por eso, el contenido genérico pierde espacio, mientras que el contenido claro, específico y confiable tiene mucha más probabilidad de ser citado y visitado.</p>
<h2 id="como-adaptarse">Cómo adaptarse</h2>
<ul>
<li>Responde las dudas reales de tus clientes de forma directa al inicio de cada página.</li>
<li>Mantén la información de tu empresa actualizada: servicios, diferenciales y canales de contacto.</li>
<li>Utiliza títulos claros y datos estructurados (Schema) para facilitar la lectura por parte de buscadores y modelos de IA.</li>
</ul>
<h2 id="que-medir">Qué medir</h2>
<p>Sigue en Search Console las impresiones y los clics por página, y en tu sitio los contactos generados. Las visitas aisladas dicen mucho menos que antes.</p>`,
    },
    {
      id: "sales-report-by-channel",
      slug: "reporte-de-ventas-por-canal",
      category: "updates",
      date: "2026-10-28",
      minutes: 3,
      cover: "e",
      title: "Mintcode lanza reporte de ventas por canal para clientes",
      excerpt:
        "Un resumen único muestra de dónde viene cada contacto: anuncios, búsquedas orgánicas o WhatsApp directo.",
      tags: ["Mintcode", "Reportes"],
      body: `
<p>Saber cuánto se invirtió es fácil. Lo difícil suele ser saber de dónde vino cada cliente. Por eso nuestros clientes reciben un reporte claro que organiza los resultados por canal.</p>
<h2 id="que-muestra">Qué muestra el reporte</h2>
<ul>
<li>Contactos y ventas generados desde Google Ads y Meta Ads.</li>
<li>Visitas y contactos provenientes de búsquedas orgánicas.</li>
<li>Conversaciones iniciadas directamente desde el botón de WhatsApp del sitio.</li>
</ul>
<h2 id="para-que-sirve">Para qué sirve</h2>
<p>Con todos los canales lado a lado, queda claro dónde conviene invertir más y qué necesita ajustes. ¿Quieres ver un ejemplo? Contáctanos.</p>`,
    },
    {
      id: "7-signs-website-losing-clients",
      slug: "7-senales-de-que-tu-sitio-esta-perdiendo-clientes",
      category: "analysis",
      date: "2026-10-22",
      minutes: 6,
      cover: "a",
      title: "7 señales de que tu sitio web está perdiendo clientes",
      excerpt:
        "Problemas comunes que alejan a los visitantes y cómo identificar cada uno en pocos minutos.",
      tags: ["Sitios web", "Conversión"],
      body: `
<p>No siempre el problema es la falta de visitas. Muchas veces el visitante llega y se va porque el sitio no le ayuda a dar el siguiente paso. Revisa estas siete señales.</p>
<h2 id="senales-tecnicas">Señales técnicas</h2>
<ol>
<li><strong>Tarda en cargar.</strong> En el celular, unos pocos segundos extra hacen que la persona abandone la página.</li>
<li><strong>No se adapta bien al celular.</strong> Textos pequeños, botones apretados o menús difíciles de usar.</li>
<li><strong>No aparece en Google.</strong> Busca el nombre de tu empresa y el servicio principal que vendes.</li>
</ol>
<h2 id="senales-de-contenido">Señales de contenido</h2>
<ol start="4">
<li><strong>Sin botón de WhatsApp o contacto visible.</strong> Quien tiene que buscar cómo contactarte suele desistir.</li>
<li><strong>Sin información clara.</strong> Qué haces, cómo trabajas y cómo contratarte debe entenderse en segundos.</li>
<li><strong>Sin pruebas de confianza.</strong> Testimonios, casos reales y clientes atendidos ayudan a tomar la decisión.</li>
<li><strong>Sin medición.</strong> Si no sabes cuántos contactos genera tu sitio, no sabes si está funcionando.</li>
</ol>
<h2 id="que-hacer">Qué hacer ahora</h2>
<p>Abre tu sitio en el celular, haz una búsqueda de tu servicio e intenta ponerte en contacto como si fueras un cliente nuevo. Lo que frene ese recorrido es lo primero que debes corregir.</p>`,
    },
    {
      id: "meta-whatsapp-conversion-tracking",
      slug: "meta-y-la-medicion-de-conversiones-en-whatsapp",
      category: "news",
      date: "2026-10-15",
      minutes: 4,
      cover: "b",
      title: "Meta actualiza la medición de conversiones en campañas hacia WhatsApp",
      excerpt:
        "¿Haces anuncios dirigidos a WhatsApp? Mira qué revisar en tu cuenta para seguir midiendo contactos correctamente.",
      tags: ["Meta Ads", "WhatsApp"],
      body: `
<p>Las campañas con destino a WhatsApp son de las más efectivas para generar conversaciones comerciales, y su rendimiento depende de cómo esté configurada la medición. Cuando la plataforma actualiza sus reglas, vale revisar lo esencial.</p>
<h2 id="que-revisar">Qué revisar</h2>
<ul>
<li>Qué evento se está contando como resultado principal de la campaña.</li>
<li>Si el número de conversaciones iniciadas coincide con los mensajes que llegan realmente al WhatsApp.</li>
<li>Si la cuenta está conectada al sitio web y al píxel de forma correcta.</li>
</ul>
<h2 id="por-que-importa">Por qué importa</h2>
<p>Si la medición es imprecisa, el algoritmo optimiza para el resultado equivocado, elevando el costo por contacto sin que lo notes.</p>`,
    },
  ],
};

export function getBlogCategories(lang: Locale): BlogCategory[] {
  return BLOG_CATEGORIES[lang] ?? BLOG_CATEGORIES.en;
}

export function getBlogPosts(lang: Locale): BlogPost[] {
  return BLOG_POSTS[lang] ?? BLOG_POSTS.en;
}

export function getBlogPostBySlug(lang: Locale, slug: string): BlogPost | undefined {
  return getBlogPosts(lang).find((post) => post.slug === slug);
}

export function getBlogUI(lang: Locale): BlogUI {
  return BLOG_UI[lang] ?? BLOG_UI.en;
}

export function getEquivalentBlogSlug(
  fromLang: Locale,
  slug: string,
  toLang: Locale,
): string | null {
  const sourcePost = getBlogPostBySlug(fromLang, slug);
  if (!sourcePost) return null;
  const targetPost = getBlogPosts(toLang).find((post) => post.id === sourcePost.id);
  return targetPost ? targetPost.slug : null;
}

// Backwards-compatible default exports (Spanish) while pages migrate to locale getters.
export const blogCategories: BlogCategory[] = BLOG_CATEGORIES.es;
export const posts: BlogPost[] = BLOG_POSTS.es;
