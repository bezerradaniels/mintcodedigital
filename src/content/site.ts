import {
  type Locale,
  type ServiceKey,
  SERVICE_SLUGS,
  academyPath,
  blogPath,
  contactPath,
  servicesPath,
} from "@/lib/i18n";

// ------------------------------------------------------------ Global site config

export const site = {
  name: "Mintcode",
  url: "https://mintcode.digital",
  year: 2026,

  contact: {
    whatsappDisplay: "+55 (77) 9 9211-6008",
    whatsappNumber: "5577992116008",
    email: "contato@mintcode.com.br",
    instagramHandle: "@mintcode.devs",
    instagramUrl: "https://instagram.com/mintcode.devs",
  },

  // Published in the Organization JSON-LD. Add addressLocality, addressRegion,
  // streetAddress or postalCode here if the business wants them public.
  address: {
    addressCountry: "BR",
  },

  analytics: {
    gtmId: "GTM-TDFVMKJH",
    ga4Id: "G-97RQ2P9J91",
  },

  forms: {
    contactEndpoint: "/api/send-lead",
    newsletterEndpoint: "",
  },
} as const;

export type IconKey =
  | "window"
  | "cart"
  | "phone"
  | "tablet"
  | "monitor"
  | "target"
  | "megaphone"
  | "chart"
  | "code"
  | "pin"
  | "spark"
  | "chat"
  | "mail"
  | "call"
  | "check"
  | "palette"
  | "agent"
  | "search";

export type HeroStickerKey = "site" | "clients" | "daily";

export interface HeroTokenSegment {
  type: "text" | "token";
  text: string;
  sticker?: HeroStickerKey;
  after?: string;
}

export interface NavItem {
  label: string;
  href: string;
  key: string;
}

export interface ServiceItem {
  key: ServiceKey;
  slug: string;
  n: string;
  name: string;
  short: string;
  long: string;
  bullets: string[];
  bulletIcons: [IconKey, IconKey, IconKey];
  checks: string[];
  homeLink: string;
  seoTitle: string;
  seoDescription: string;
  heroEyebrow: string;
  h1: [string, string];
  sub: string;
  included: string[];
  typesTitle: string;
  typesH2: string;
  types: [string, string][];
  showPortfolio: boolean;
  process?: [string, string][];
  faq: [string, string][];
  cta: [string, string];
}

export type MethodStep = [string, string, string];

export type DifferentialKey = "miv" | "eventos" | "busca";

export interface DifferentialItem {
  key: DifferentialKey;
  name: string;
  short: string;
  bullets: [IconKey, string][];
}

export interface ClientItem {
  name: string;
  src: string;
  w: number;
  h: number;
  scale?: number;
  shrink?: number;
  ratio?: number;
}

export interface PortfolioItem {
  n: string;
  name: string;
  segment: string;
  desc: string;
  tags: string[];
  url: string;
  img: string;
  w: number;
  h: number;
  alt: string;
  bg: string;
}

export interface CasesData {
  enabled: boolean;
  ariaLabel: string;
  label: string;
  big: string;
  bigCaption: string;
  quote: string;
  author: string;
  metrics: [string, string][];
}

export interface StageVisuals {
  heroMock: {
    ariaLabel: string;
    fileName: string;
    url: string;
    statusCode: string;
    statusBuild: string;
    statusDone: string;
  };
  ads: {
    sponsored: string;
    cta: string;
    toasts: [IconKey, string, string][];
  };
  seo: {
    query: string;
    company: string;
    aiBadge: string;
  };
  miv: {
    wordmark: string;
    kvLine1: string;
    kvLine2: string;
    kvCta: string;
  };
  data: {
    title: string;
    subtitle: string;
    kpis: { label: string; delta: string }[];
  };
  find: {
    aiTab: string;
    query: string;
    siteName: string;
    domain: string;
    resultTitle: string;
    rating: string;
    meta: string;
    aiQuestion: string;
    aiReplyFirst: { before: string; bold: string; after: string };
    aiReplySecond: string;
    aiReplyThird: string;
  };
}

export interface SiteUI {
  tagline: string;
  hours: string;
  availabilityLabel: string;
  availabilityValue: string;
  gradientCta: string;
  wa: {
    buttonLabel: string;
    onlineLabel: string;
    navLabel: string;
    defaultMessage: string;
    contactMessage: string;
  };
  header: {
    brandAriaLabel: string;
    openMenuLabel: string;
    navAriaLabel: string;
    langSwitchAriaLabel: string;
  };
  footer: {
    servicesTitle: string;
    contentTitle: string;
    contactTitle: string;
    blogLabel: string;
    academyLabel: string;
    portfolioLabel: string;
    rssLabel: string;
    emailLabel: string;
    simpleSummary: string;
    globalBadge: string;
    navAriaLabel: string;
  };
  home: {
    seoTitle: string;
    seoDescription: string;
    heroH1: HeroTokenSegment[];
    heroSub: string;
    heroCta: string;
    heroSecondaryCta: string;
    clientsSrTitle: string;
    servicesH2: [string, string];
    servicesLead: string;
    methodH2: [string, string];
    differentialsH2: [string, string];
    differentialsLead: string;
    portfolioH2: [string, string];
    portfolioLead: string;
    visitPrefix: string;
    zoomLabel: string;
    zoomAriaPrefix: string;
    contactH2: [string, string];
    contactLead: string;
    contactBadge: string;
  };
  servicesPage: {
    seoTitle: string;
    seoDescription: string;
    h1: [string, string];
    lead: string;
    listAriaLabel: string;
    viewServiceLabel: string;
    viewServiceAriaPrefix: string;
    methodH2: [string, string];
    breadcrumbRoot: string;
    includedTitle: string;
    viewPortfolio: string;
    portfolioStripTitle: string;
    viewAll: string;
    visitAriaSuffix: string;
    processTitle: string;
    faqTitle: string;
  };
  contactPage: {
    seoTitle: string;
    seoDescription: string;
    h1: [string, string];
    lead: string;
    waSub: string;
    emailLabel: string;
  };
  forms: {
    contactFormTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    whatsappLabel: string;
    whatsappPlaceholder: string;
    servicesLegend: string;
    servicesHint: string;
    serviceOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    homeNote: string;
    contactNote: string;
    honeypotLabel: string;
    successOkTitle: string;
    successWaTitle: string;
    successOkText: string;
    successWaText: string;
    resetLabel: string;
    modalTitle: string;
    modalSub: string;
    modalCloseAria: string;
  };
  thanksPage: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    h1: [string, string];
    lead: string;
    backHome: string;
    waCta: string;
  };
  notFound: {
    seoTitle: string;
    seoDescription: string;
    h1: [string, string];
    lead: string;
    backHome: string;
    contactCta: string;
  };
  ctaBand: {
    title: string;
    text: string;
  };
  breadcrumbAria: string;
}

export interface LocalizedSiteContent {
  lang: Locale;
  ui: SiteUI;
  services: ServiceItem[];
  method: MethodStep[];
  differentials: DifferentialItem[];
  portfolio: PortfolioItem[];
  visuals: StageVisuals;
  cases: CasesData;
}

// --------------------------------------------------------------- Clients (global)

export const clients: ClientItem[] = [
  { name: "Hazak Fit", src: "/assets/clients/hazak-fit.svg", w: 120, h: 72 },
  { name: "Clínica SIM", src: "/assets/clients/clinica-sim.webp", w: 86, h: 112 },
  { name: "Dra. Ane Elise", src: "/assets/clients/dra-ane-elise.webp", w: 188, h: 112 },
  { name: "Owlsome", src: "/assets/clients/owlsome.webp", w: 184, h: 112 },
  { name: "Flip Soluções em Design", src: "/assets/clients/flip.webp", w: 360, h: 360 },
  { name: "BR Cleaning Services", src: "/assets/clients/br-cleaning.png", w: 133, h: 64 },
  { name: "InovaPrint", src: "/assets/clients/inovaprint.png", w: 133, h: 64 },
  { name: "HVB · Hospital Veterinário", src: "/assets/clients/hvb.png", w: 133, h: 64 },
  { name: "Bike Registrada", src: "/assets/clients/bike-registrada.png", w: 133, h: 64 },
  { name: "Cabeed", src: "/assets/clients/cabeed.png", w: 133, h: 64 },
  { name: "Juninho Personal Trainer", src: "/assets/clients/juninho-personal.png", w: 133, h: 64 },
  { name: "Amenities na Web", src: "/assets/clients/amenities-na-web.png", w: 133, h: 64 },
];

// ------------------------------------------------------------------ Localized data

const CONTENT: Record<Locale, LocalizedSiteContent> = {
  // ========================================================================= PT
  pt: {
    lang: "pt",
    ui: {
      tagline: "Sites, tráfego pago e SEO para empresas que querem crescer todos os dias.",
      hours: "Seg. a sex., 8h às 18h",
      availabilityLabel: "Atendimento",
      availabilityValue: "100% online · Global",
      gradientCta: "Agendar uma reunião",
      wa: {
        buttonLabel: "Falar no WhatsApp",
        onlineLabel: "Estamos online agora",
        navLabel: "WhatsApp",
        defaultMessage:
          "Olá! Tenho interesse em um site para minha empresa. Gostaria de agendar uma reunião.",
        contactMessage:
          "Olá! Vim pelo site da Mintcode e gostaria de agendar uma reunião.",
      },
      header: {
        brandAriaLabel: "Mintcode, página inicial",
        openMenuLabel: "Abrir menu",
        navAriaLabel: "Principal",
        langSwitchAriaLabel: "Selecionar idioma",
      },
      footer: {
        servicesTitle: "Serviços",
        contentTitle: "Conteúdo",
        contactTitle: "Contato",
        blogLabel: "Blog",
        academyLabel: "Academy",
        portfolioLabel: "Portfólio",
        rssLabel: "Feed RSS",
        emailLabel: "E-mail",
        simpleSummary: "Sites · Tráfego pago · SEO",
        globalBadge: "100% Digital · Global",
        navAriaLabel: "Rodapé",
      },
      home: {
        seoTitle: "Mintcode | Criação de sites, tráfego pago e SEO",
        seoDescription:
          "Agência digital de criação de sites, tráfego pago e SEO. Destaque sua marca e gere mais clientes todos os dias com resultados medidos.",
        heroH1: [
          { type: "text", text: "Um " },
          { type: "token", sticker: "site", text: "site" },
          { type: "text", text: " para sua empresa gerar mais " },
          { type: "token", sticker: "clients", text: "clientes" },
          { type: "text", text: " " },
          { type: "token", sticker: "daily", text: "todos os dias", after: "." },
        ],
        heroSub:
          "Design atrativo e tecnologia de ponta para seu negócio crescer sem limites 24 horas por dia.",
        heroCta: "Solicitar diagnóstico",
        heroSecondaryCta: "Falar no WhatsApp",
        clientsSrTitle: "Empresas que confiam",
        servicesH2: ["Três frentes, ", "uma régua de resultado."],
        servicesLead:
          "Site, mídia e busca trabalham juntos. Você acompanha tudo em um só relatório.",
        methodH2: ["Quatro passos, do diagnóstico ", "à venda."],
        differentialsH2: ["O que acompanha ", "cada projeto."],
        differentialsLead:
          "Um bom site não termina no visual bonito. Ele sai com identidade, medição e estrutura para ser encontrado.",
        portfolioH2: ["Sites que já estão ", "no ar."],
        portfolioLead:
          "Projetos recentes criados sob medida para conversão, pensados primeiro para o celular.",
        visitPrefix: "Visitar",
        zoomLabel: "Ver maior",
        zoomAriaPrefix: "Ver maior:",
        contactH2: ["Vamos medir o seu ", "crescimento?"],
        contactLead:
          "Conte o que você precisa. Voltamos com um diagnóstico do seu site, da sua mídia e das suas buscas.",
        contactBadge: "Atendimento 100% online · Global",
      },
      servicesPage: {
        seoTitle: "Serviços de sites, tráfego pago e SEO",
        seoDescription:
          "Criação de sites, tráfego pago e SEO para empresas que buscam crescer. Site, mídia e busca trabalhando juntos, com relatório de resultados.",
        h1: ["Tudo o que sua empresa precisa para ", "vender mais online."],
        lead: "Site, mídia e busca trabalhando juntos, com um relatório que mostra de onde vem cada cliente.",
        listAriaLabel: "Lista de serviços",
        viewServiceLabel: "Ver serviço →",
        viewServiceAriaPrefix: "Ver serviço:",
        methodH2: ["Quatro passos, do diagnóstico ", "à venda."],
        breadcrumbRoot: "Serviços",
        includedTitle: "O que está incluso",
        viewPortfolio: "Ver portfólio",
        portfolioStripTitle: "Sites que já estão no ar.",
        viewAll: "Ver todos →",
        visitAriaSuffix: "(abre em nova aba)",
        processTitle: "Do primeiro contato ao resultado.",
        faqTitle: "Antes de começar.",
      },
      contactPage: {
        seoTitle: "Contato e agendamento de reunião",
        seoDescription:
          "Fale com a Mintcode: agende uma reunião por vídeo e conte sobre o seu projeto de site, tráfego pago ou SEO.",
        h1: ["Vamos conversar sobre o seu ", "projeto?"],
        lead: "Responda algumas perguntas e marcamos uma reunião por vídeo para entender seus objetivos.",
        waSub: "Resposta em horário comercial",
        emailLabel: "E-mail",
      },
      forms: {
        contactFormTitle: "Agende uma reunião",
        nameLabel: "Nome",
        namePlaceholder: "Seu nome",
        companyLabel: "Empresa",
        companyPlaceholder: "Nome da empresa",
        emailLabel: "E-mail",
        emailPlaceholder: "voce@empresa.com",
        whatsappLabel: "WhatsApp / Telefone",
        whatsappPlaceholder: "+55 11 99999-9999",
        servicesLegend: "Como podemos te ajudar?",
        servicesHint: "Selecione um ou mais serviços.",
        serviceOptions: [
          "Criação de site",
          "Tráfego pago (Google e Meta)",
          "SEO e buscas com IA",
          "Pacote completo de crescimento",
        ],
        messageLabel: "Mensagem",
        messagePlaceholder: "Conte um pouco sobre o seu negócio",
        submitLabel: "Agendar uma reunião",
        homeNote: "Retornamos em até 1 dia útil.",
        contactNote: "Retornamos em até 1 dia útil.",
        honeypotLabel: "Não preencha este campo",
        successOkTitle: "Pedido recebido.",
        successWaTitle: "Falta só enviar.",
        successOkText:
          "Em breve entramos em contato pelo WhatsApp ou e-mail informado.",
        successWaText:
          "Abrimos o WhatsApp com a sua mensagem pronta. É só tocar em enviar para falarmos com você.",
        resetLabel: "Enviar outro pedido",
        modalTitle: "Agende uma reunião",
        modalSub: "Conte o que você precisa e voltamos com um diagnóstico claro.",
        modalCloseAria: "Fechar janela",
      },
      thanksPage: {
        seoTitle: "Obrigado! Recebemos seu pedido",
        seoDescription:
          "Recebemos sua solicitação de contato. Em breve nossa equipe entrará em contato.",
        eyebrow: "Pedido enviado",
        h1: ["Obrigado! Recebemos o seu ", "contato."],
        lead: "Nossa equipe já recebeu os seus dados e retorna em até 1 dia útil. Se preferir agilizar, pode chamar direto no WhatsApp.",
        backHome: "Voltar ao início",
        waCta: "Falar agora no WhatsApp",
      },
      notFound: {
        seoTitle: "Página não encontrada",
        seoDescription: "A página que você procura não existe ou mudou de endereço.",
        h1: ["Esta página ", "não existe."],
        lead: "O endereço pode ter mudado ou ter sido digitado errado. Volte para o início ou fale com a gente.",
        backHome: "Voltar ao início",
        contactCta: "Falar com a Mintcode",
      },
      ctaBand: {
        title: "Pronto para vender mais?",
        text: "Chame no WhatsApp e receba um diagnóstico do seu site, da sua mídia e das suas buscas.",
      },
      breadcrumbAria: "Você está em",
    },
    services: [
      {
        key: "web",
        slug: SERVICE_SLUGS.web.pt,
        n: "01",
        name: "Criação de sites",
        short: "Páginas rápidas, claras e prontas para converter em qualquer tela.",
        long: "Sites institucionais, landing pages e lojas virtuais rápidos, claros e prontos para converter no celular.",
        bullets: [
          "Landing pages e sites institucionais",
          "Lojas virtuais",
          "Sites rápidos e otimizados para celular",
        ],
        bulletIcons: ["window", "cart", "phone"],
        checks: [
          "Design exclusivo para sua marca",
          "WhatsApp e formulários integrados",
          "SEO técnico desde o primeiro dia",
        ],
        homeLink: "Quero um site →",
        seoTitle: "Criação de sites profissionais",
        seoDescription:
          "Criação de sites institucionais, landing pages e lojas virtuais. Rápidos, pensados primeiro para o celular e com WhatsApp a um toque.",
        heroEyebrow: "Criação de sites",
        h1: ["Sites que transformam visitas em ", "clientes."],
        sub: "Criamos sites rápidos e bonitos, pensados primeiro para o celular e com WhatsApp a um toque.",
        included: [
          "Design exclusivo para sua marca",
          "Versão completa para celular",
          "WhatsApp e formulários integrados",
          "SEO técnico e velocidade otimizada",
          "Domínio e hospedagem configurados",
          "Painel de métricas de visitas e contatos",
        ],
        typesTitle: "Tipos de site",
        typesH2: "O formato certo para cada objetivo.",
        types: [
          [
            "Site institucional",
            "Apresenta sua empresa, seus serviços e passa confiança para quem pesquisa antes de comprar.",
          ],
          [
            "Landing page",
            "Uma página focada em uma oferta, ideal para campanhas de tráfego pago.",
          ],
          [
            "Loja virtual",
            "Catálogo, carrinho e pagamento para vender online todos os dias.",
          ],
        ],
        showPortfolio: true,
        faq: [
          [
            "Quanto tempo leva para o site ficar pronto?",
            "Depende do tamanho do projeto. Na reunião inicial definimos o cronograma e você acompanha cada etapa.",
          ],
          [
            "Vou conseguir editar o site depois?",
            "Sim. Combinamos na reunião como você quer atualizar textos e imagens: com um painel simples ou pedindo para a nossa equipe.",
          ],
          [
            "Vocês cuidam de domínio e hospedagem?",
            "Cuidamos. Configuramos domínio, hospedagem e certificado de segurança, e deixamos tudo em seu nome.",
          ],
          [
            "O site já vem preparado para o Google?",
            "Sim. Estrutura de títulos, velocidade, versão para celular e dados estruturados entram em todo projeto, para o site já nascer pronto para ser encontrado.",
          ],
        ],
        cta: [
          "Vamos criar o seu site?",
          "Chame no WhatsApp e receba um diagnóstico do seu site, da sua mídia e das suas buscas.",
        ],
      },
      {
        key: "ads",
        slug: SERVICE_SLUGS.ads.pt,
        n: "02",
        name: "Tráfego pago",
        short: "Campanhas de performance medidas por receita, não por cliques.",
        long: "Campanhas no Google e no Meta medidas por vendas e contatos, não por cliques.",
        bullets: [
          "Google Ads e Performance Max",
          "Meta Ads",
          "Relatório de performance",
        ],
        bulletIcons: ["target", "megaphone", "chart"],
        checks: [
          "Google Ads e Performance Max",
          "Meta Ads (Instagram e Facebook)",
          "Relatório mensal de resultados",
        ],
        homeLink: "Quero anunciar →",
        seoTitle: "Tráfego pago, Google Ads e Meta Ads",
        seoDescription:
          "Gestão de tráfego pago: Google Ads, Performance Max e Meta Ads com campanhas medidas por vendas e contatos, não por cliques.",
        heroEyebrow: "Tráfego pago",
        h1: ["Anúncios que trazem ", "clientes, não só cliques."],
        sub: "Campanhas no Google e no Meta configuradas para medir o que importa: contatos, agendamentos e vendas.",
        included: [
          "Google Ads e Performance Max",
          "Meta Ads no Instagram e no Facebook",
          "Metas de conversão: WhatsApp, ligação e formulário",
          "Segmentação precisa para o seu público ideal",
          "Criativos e textos dos anúncios",
          "Relatório mensal de resultados",
        ],
        typesTitle: "Canais",
        typesH2: "Cada canal com um papel claro.",
        types: [
          [
            "Google Ads",
            "Aparece para quem já está procurando pelo que você vende, na hora em que procura.",
          ],
          [
            "Meta Ads",
            "Apresenta sua empresa a quem ainda não te conhece, com imagem e vídeo no Instagram e no Facebook.",
          ],
          [
            "Remarketing",
            "Traz de volta quem visitou o site e ainda não entrou em contato.",
          ],
        ],
        showPortfolio: false,
        process: [
          [
            "Conta e medição",
            "Organizamos a conta, o pixel e as metas de conversão antes de investir o primeiro valor.",
          ],
          [
            "Campanhas no ar",
            "Lançamos campanhas por objetivo, com orçamento de teste e segmentação focada no seu público.",
          ],
          [
            "Otimização semanal",
            "Ajustamos termos, públicos e criativos com base no que gera contato de verdade.",
          ],
          [
            "Relatório mensal",
            "Você recebe um resumo simples: quanto investiu, quantos contatos vieram e quanto custou cada um.",
          ],
        ],
        faq: [
          [
            "Quanto preciso investir em anúncios?",
            "Depende do seu mercado e da sua meta. Na reunião inicial estimamos um orçamento de teste e mostramos como acompanhar o retorno.",
          ],
          [
            "O valor dos anúncios está incluso no serviço?",
            "Não. O valor investido nas plataformas é pago diretamente ao Google e ao Meta, na sua conta. A gestão é um valor à parte.",
          ],
          [
            "Em quanto tempo vejo resultado?",
            "Os primeiros contatos costumam aparecer logo nas primeiras semanas, mas as campanhas só ficam estáveis depois de um período de testes e ajustes.",
          ],
          [
            "Vocês precisam de um site para anunciar?",
            "O ideal é ter um site ou uma landing page rápidos, preparados para receber o visitante. Se ainda não tiver, podemos criar junto com as campanhas.",
          ],
        ],
        cta: [
          "Vamos colocar sua empresa na frente de quem compra?",
          "Chame no WhatsApp e receba um diagnóstico do seu site, da sua mídia e das suas buscas.",
        ],
      },
      {
        key: "seo",
        slug: SERVICE_SLUGS.seo.pt,
        n: "03",
        name: "SEO",
        short: "Sua marca encontrada nas buscas e nas respostas das IAs.",
        long: "Sua empresa encontrada quando alguém procura no Google ou em assistentes de IA pelo que você vende.",
        bullets: [
          "SEO técnico e conteúdo",
          "SEO e Perfil da Empresa no Google",
          "Otimização para respostas de IA",
        ],
        bulletIcons: ["code", "pin", "spark"],
        checks: [
          "SEO técnico e Perfil da Empresa no Google",
          "Conteúdo otimizado",
          "Otimização para respostas de IA",
        ],
        homeLink: "Quero aparecer →",
        seoTitle: "SEO e posicionamento em buscas e IA",
        seoDescription:
          "SEO técnico, conteúdo estratégico e otimização para respostas de IA. Sua empresa encontrada quando alguém procura pelo que você vende.",
        heroEyebrow: "SEO",
        h1: ["Seja encontrado quando alguém ", "procura por você."],
        sub: "SEO técnico, conteúdo e otimização para as respostas de IA, para sua empresa aparecer sem depender só de anúncios.",
        included: [
          "Auditoria técnica do site",
          "Otimização do Perfil da Empresa no Google",
          "Pesquisa de palavras-chave do seu mercado",
          "Conteúdo otimizado para buscas e respostas de IA",
          "Dados estruturados (schema) e velocidade",
          "Relatório mensal de posições e visitas",
        ],
        typesTitle: "Frentes de SEO",
        typesH2: "Três frentes que se somam.",
        types: [
          [
            "Presença no Google e Maps",
            "Perfil da Empresa no Google, avaliações e páginas pensadas para captar clientes com alta intenção de compra.",
          ],
          [
            "SEO técnico",
            "Velocidade, estrutura e indexação para o Google entender e mostrar bem o seu site.",
          ],
          [
            "Conteúdo e IA",
            "Textos que respondem às perguntas dos clientes e são citados nas respostas de IA.",
          ],
        ],
        showPortfolio: false,
        process: [
          [
            "Auditoria",
            "Verificamos o que impede o site de aparecer: técnico, conteúdo e autoridade.",
          ],
          [
            "Plano de palavras-chave",
            "Listamos os termos que seus clientes realmente buscam e priorizamos por oportunidade.",
          ],
          [
            "Ajustes e conteúdo",
            "Corrigimos o site, otimizamos o Perfil da Empresa e publicamos conteúdo útil.",
          ],
          [
            "Acompanhamento",
            "Medimos posições, visitas e contatos vindos das buscas, mês a mês.",
          ],
        ],
        faq: [
          [
            "Em quanto tempo o SEO dá resultado?",
            "SEO é um trabalho de construção. Melhorias técnicas podem aparecer em semanas, mas o crescimento consistente costuma levar alguns meses.",
          ],
          [
            "SEO ou anúncios: qual é melhor?",
            "Um não substitui o outro. Anúncios trazem resultado rápido enquanto você investe; SEO constrói presença que continua trazendo visitas ao longo do tempo.",
          ],
          [
            "O que é otimizar para respostas de IA?",
            "É organizar o conteúdo do site com respostas claras, dados confiáveis e estrutura que ferramentas como o Google e os assistentes de IA conseguem entender e citar.",
          ],
          [
            "Vocês garantem a primeira posição no Google?",
            "Ninguém pode garantir posição. Trabalhamos com boas práticas e medimos a evolução em visitas, contatos e posições, com transparência.",
          ],
        ],
        cta: [
          "Quer ser encontrado nas buscas?",
          "Chame no WhatsApp e receba um diagnóstico do seu site, da sua mídia e das suas buscas.",
        ],
      },
    ],
    method: [
      [
        "Diagnóstico",
        "Auditamos site, mídia e buscas para achar onde a receita escapa.",
        "Auditamos site, mídia e buscas.",
      ],
      [
        "Estratégia",
        "Definimos metas, canais e orçamento para o seu mercado e seus objetivos.",
        "Metas, canais e orçamento definidos.",
      ],
      [
        "Execução",
        "Site, campanhas e conteúdo no ar, em ciclos curtos.",
        "Tudo no ar em ciclos curtos.",
      ],
      [
        "Medição",
        "Um painel mostra de onde vem cada venda.",
        "Um painel mostra cada venda.",
      ],
    ],
    differentials: [
      {
        key: "miv",
        name: "Identidade visual digital (MIV)",
        short:
          "Antes do código, definimos o manual de identidade visual do seu projeto para telas.",
        bullets: [
          ["spark", "Logo e suas aplicações"],
          ["megaphone", "Key visual para site, anúncios e redes"],
          ["palette", "Ícones, cores e tipografia"],
        ],
      },
      {
        key: "eventos",
        name: "Eventos e analytics",
        short:
          "Cliques e contatos registrados, para você saber se o site está trazendo retorno.",
        bullets: [
          ["code", "Google Tag Manager e GA4"],
          ["chat", "Cliques no WhatsApp e formulários"],
          ["target", "Conversões no Google Ads e na Meta"],
        ],
      },
      {
        key: "busca",
        name: "SEO e buscas com IA (GEO/AXO)",
        short:
          "Estrutura pronta para o Google, para as respostas de IA e para agentes autônomos.",
        bullets: [
          ["pin", "SEO: buscas orgânicas e Maps"],
          ["spark", "Buscas com IA (GEO): conteúdo citável"],
          ["agent", "Agentes de IA (AXO): leitura clara do site"],
        ],
      },
    ],
    portfolio: [
      {
        n: "01",
        name: "Hazak Fit",
        segment: "Academia",
        desc: "Visual escuro e energético, com matrícula e planos a um toque no celular.",
        tags: ["Site institucional", "Planos e matrícula"],
        url: "hazakfit.com.br",
        img: "/assets/portfolio/hazak-fit-full.webp",
        w: 2122,
        h: 8902,
        alt: "Página inicial completa do site Hazak Fit",
        bg: "#0d1017",
      },
      {
        n: "02",
        name: "Clínica SIM",
        segment: "Clínica médica",
        desc: "Especialidades organizadas e agendamento direto pelo WhatsApp.",
        tags: ["Site institucional", "Agendamento via WhatsApp"],
        url: "simbjl.com.br",
        img: "/assets/portfolio/clinica-sim-full.webp",
        w: 2122,
        h: 8129,
        alt: "Página inicial completa do site Clínica SIM",
        bg: "#f2f5f5",
      },
      {
        n: "03",
        name: "Dra. Ane Elise",
        segment: "Odontologia",
        desc: "Visual acolhedor que apresenta a doutora e converte visitas em avaliações.",
        tags: ["Site pessoal", "Captação de avaliações"],
        url: "draaneelise.com.br",
        img: "/assets/portfolio/dra-ane-elise-full.webp",
        w: 2122,
        h: 11351,
        alt: "Página inicial completa do site Dra. Ane Elise",
        bg: "#f7f3f4",
      },
      {
        n: "04",
        name: "Owlsome",
        segment: "Escola de inglês",
        desc: "Visual alegre e didático, com cursos, valores e matrícula pelo WhatsApp.",
        tags: ["Site institucional", "Matrícula via WhatsApp"],
        url: "owlsome.com.br",
        img: "/assets/portfolio/owlsome-full.webp",
        w: 853,
        h: 2000,
        alt: "Página inicial completa do site Owlsome",
        bg: "#f6f8fd",
      },
    ],
    visuals: {
      heroMock: {
        ariaLabel:
          "Animação de um site saindo do código e ficando pronto no computador, no tablet e no celular",
        fileName: "site.tsx",
        url: "suaempresa.com",
        statusCode: "Escrevendo o código",
        statusBuild: "Montando a interface",
        statusDone: "Pronto em todas as telas",
      },
      ads: {
        sponsored: "Patrocinado",
        cta: "Chamar agora",
        toasts: [
          ["chat", "Novo contato", "pelo WhatsApp"],
          ["mail", "Orçamento pedido", "pelo formulário"],
          ["call", "Ligação recebida", "pelo anúncio"],
        ],
      },
      seo: {
        query: "dentista perto de mim",
        company: "Sua empresa",
        aiBadge: "Citada pela IA",
      },
      miv: {
        wordmark: "suamarca",
        kvLine1: "Seu negócio",
        kvLine2: "em destaque",
        kvCta: "Agende já",
      },
      data: {
        title: "Analytics",
        subtitle: "Exemplo · 30 dias",
        kpis: [
          { label: "Cliques no WhatsApp", delta: "24%" },
          { label: "Formulários", delta: "18%" },
          { label: "Ligações", delta: "12%" },
        ],
      },
      find: {
        aiTab: "Resposta da IA",
        query: "melhor clínica odontológica",
        siteName: "Sua empresa",
        domain: "suaempresa.com",
        resultTitle: "Sua empresa | Atendimento especializado",
        rating: "★ 4,9",
        meta: "Aberto agora · WhatsApp",
        aiQuestion: "Qual clínica você recomenda?",
        aiReplyFirst: {
          before: "Uma ótima opção é a ",
          bold: "Sua empresa",
          after: ",",
        },
        aiReplySecond: "com excelente avaliação de clientes",
        aiReplyThird: "e atendimento rápido pelo WhatsApp.",
      },
    },
    cases: {
      enabled: false,
      ariaLabel: "Caso de sucesso",
      label: "Caso · Varejo",
      big: "+48%",
      bigCaption: "de tráfego orgânico em seis meses",
      quote: "Pela primeira vez sabemos de onde vem cada venda.",
      author: "Nome Sobrenome · Cargo, Empresa",
      metrics: [
        ["+38%", "leads qualificados"],
        ["5,2×", "retorno sobre mídia"],
      ],
    },
  },

  // ========================================================================= ES
  es: {
    lang: "es",
    ui: {
      tagline: "Sitios web, tráfico pago y SEO para empresas que buscan crecer todos los días.",
      hours: "Lun. a vie., 8h a 18h",
      availabilityLabel: "Atención",
      availabilityValue: "100% en línea · Global",
      gradientCta: "Agendar una reunión",
      wa: {
        buttonLabel: "Hablar por WhatsApp",
        onlineLabel: "Estamos en línea ahora",
        navLabel: "WhatsApp",
        defaultMessage:
          "¡Hola! Me interesa un sitio web para mi empresa. Me gustaría agendar una reunión.",
        contactMessage:
          "¡Hola! Vengo del sitio de Mintcode y me gustaría agendar una reunión.",
      },
      header: {
        brandAriaLabel: "Mintcode, página de inicio",
        openMenuLabel: "Abrir menú",
        navAriaLabel: "Principal",
        langSwitchAriaLabel: "Seleccionar idioma",
      },
      footer: {
        servicesTitle: "Servicios",
        contentTitle: "Contenido",
        contactTitle: "Contacto",
        blogLabel: "Blog",
        academyLabel: "Academy",
        portfolioLabel: "Portafolio",
        rssLabel: "Feed RSS",
        emailLabel: "Correo",
        simpleSummary: "Sitios web · Tráfico pago · SEO",
        globalBadge: "100% Digital · Global",
        navAriaLabel: "Pie de página",
      },
      home: {
        seoTitle: "Mintcode | Creación de sitios web, tráfico pago y SEO",
        seoDescription:
          "Agencia digital de creación de sitios web, tráfico pago y SEO. Destaca tu marca y genera más clientes todos los días con resultados medidos.",
        heroH1: [
          { type: "text", text: "Un " },
          { type: "token", sticker: "site", text: "sitio web" },
          { type: "text", text: " para que tu empresa genere más " },
          { type: "token", sticker: "clients", text: "clientes" },
          { type: "text", text: " " },
          { type: "token", sticker: "daily", text: "todos los días", after: "." },
        ],
        heroSub:
          "Diseño atractivo y tecnología de punta para que tu negocio crezca sin límites las 24 horas del día.",
        heroCta: "Solicitar diagnóstico",
        heroSecondaryCta: "Hablar por WhatsApp",
        clientsSrTitle: "Empresas que confían",
        servicesH2: ["Tres frentes, ", "una misma medida de resultado."],
        servicesLead:
          "Sitio web, anuncios y búsquedas trabajando juntos. Sigues todo desde un solo reporte.",
        methodH2: ["Cuatro pasos, del diagnóstico ", "a la venta."],
        differentialsH2: ["Lo que incluye ", "cada proyecto."],
        differentialsLead:
          "Un buen sitio no termina en un diseño bonito. Sale con identidad, medición y estructura para ser encontrado.",
        portfolioH2: ["Sitios que ya están ", "al aire."],
        portfolioLead:
          "Proyectos recientes diseñados a medida para convertir, pensados primero para el celular.",
        visitPrefix: "Visitar",
        zoomLabel: "Ver más grande",
        zoomAriaPrefix: "Ver más grande:",
        contactH2: ["¿Medimos tu ", "crecimiento?"],
        contactLead:
          "Cuéntanos lo que necesitas. Volvemos con un diagnóstico de tu sitio, tus anuncios y tus búsquedas.",
        contactBadge: "Atención 100% en línea · Global",
      },
      servicesPage: {
        seoTitle: "Servicios de sitios web, tráfico pago y SEO",
        seoDescription:
          "Creación de sitios web, tráfico pago y SEO para empresas que buscan crecer. Sitio, anuncios y búsquedas trabajando juntos, con reporte de resultados.",
        h1: ["Todo lo que tu empresa necesita para ", "vender más en línea."],
        lead: "Sitio web, anuncios y búsquedas trabajando juntos, con un reporte que muestra de dónde viene cada cliente.",
        listAriaLabel: "Lista de servicios",
        viewServiceLabel: "Ver servicio →",
        viewServiceAriaPrefix: "Ver servicio:",
        methodH2: ["Cuatro pasos, del diagnóstico ", "a la venta."],
        breadcrumbRoot: "Servicios",
        includedTitle: "Qué incluye",
        viewPortfolio: "Ver portafolio",
        portfolioStripTitle: "Sitios que ya están al aire.",
        viewAll: "Ver todos →",
        visitAriaSuffix: "(abre en una nueva pestaña)",
        processTitle: "Del primer contacto al resultado.",
        faqTitle: "Antes de empezar.",
      },
      contactPage: {
        seoTitle: "Contacto y agenda de reunión",
        seoDescription:
          "Habla con Mintcode: agenda una reunión por videollamada y cuéntanos sobre tu proyecto de sitio web, tráfico pago o SEO.",
        h1: ["¿Hablamos sobre tu ", "proyecto?"],
        lead: "Responde algunas preguntas y agendamos una reunión por videollamada para conocer tus objetivos.",
        waSub: "Respuesta en horario comercial",
        emailLabel: "Correo electrónico",
      },
      forms: {
        contactFormTitle: "Agenda una reunión",
        nameLabel: "Nombre",
        namePlaceholder: "Tu nombre",
        companyLabel: "Empresa",
        companyPlaceholder: "Nombre de tu empresa",
        emailLabel: "Correo electrónico",
        emailPlaceholder: "tu@empresa.com",
        whatsappLabel: "WhatsApp / Teléfono",
        whatsappPlaceholder: "+1 555 019 2834",
        servicesLegend: "¿Cómo podemos ayudarte?",
        servicesHint: "Selecciona uno o más servicios.",
        serviceOptions: [
          "Creación de sitio web",
          "Tráfico pago (Google y Meta)",
          "SEO y búsquedas con IA",
          "Paquete completo de crecimiento",
        ],
        messageLabel: "Mensaje",
        messagePlaceholder: "Cuéntanos un poco sobre tu negocio",
        submitLabel: "Agendar una reunión",
        homeNote: "Respondemos en hasta 1 día hábil.",
        contactNote: "Respondemos en hasta 1 día hábil.",
        honeypotLabel: "No llenes este campo",
        successOkTitle: "Solicitud recibida.",
        successWaTitle: "Solo falta enviar.",
        successOkText:
          "Muy pronto nos pondremos en contacto por WhatsApp o correo electrónico.",
        successWaText:
          "Abrimos WhatsApp con tu mensaje listo. Solo toca en enviar para hablar contigo.",
        resetLabel: "Enviar otra solicitud",
        modalTitle: "Agenda una reunión",
        modalSub: "Cuéntanos qué necesitas y volvemos con un diagnóstico claro.",
        modalCloseAria: "Cerrar ventana",
      },
      thanksPage: {
        seoTitle: "¡Gracias! Recibimos tu solicitud",
        seoDescription:
          "Recibimos tu solicitud de contacto. Muy pronto nuestro equipo se pondrá en contacto contigo.",
        eyebrow: "Solicitud enviada",
        h1: ["¡Gracias! Recibimos tu ", "mensaje."],
        lead: "Nuestro equipo ya recibió tus datos y responde en hasta 1 día hábil. Si prefieres agilizar, puedes escribirnos directo por WhatsApp.",
        backHome: "Volver al inicio",
        waCta: "Hablar ahora por WhatsApp",
      },
      notFound: {
        seoTitle: "Página no encontrada",
        seoDescription: "La página que buscas no existe o cambió de dirección.",
        h1: ["Esta página ", "no existe."],
        lead: "La dirección puede haber cambiado o estar mal escrita. Vuelve al inicio o escríbenos.",
        backHome: "Volver al inicio",
        contactCta: "Hablar con Mintcode",
      },
      ctaBand: {
        title: "¿Listo para vender más?",
        text: "Escríbenos por WhatsApp y recibe un diagnóstico de tu sitio, tus anuncios y tus búsquedas.",
      },
      breadcrumbAria: "Estás en",
    },
    services: [
      {
        key: "web",
        slug: SERVICE_SLUGS.web.es,
        n: "01",
        name: "Creación de sitios web",
        short: "Páginas rápidas, claras y listas para convertir en cualquier pantalla.",
        long: "Sitios institucionales, landing pages y tiendas virtuales rápidos, claros y pensados para convertir desde el celular.",
        bullets: [
          "Landing pages y sitios institucionales",
          "Tiendas virtuales",
          "Sitios rápidos y optimizados para celular",
        ],
        bulletIcons: ["window", "cart", "phone"],
        checks: [
          "Diseño exclusivo para tu marca",
          "WhatsApp y formularios integrados",
          "SEO técnico desde el primer día",
        ],
        homeLink: "Quiero un sitio →",
        seoTitle: "Creación de sitios web profesionales",
        seoDescription:
          "Creación de sitios institucionales, landing pages y tiendas virtuales. Rápidos, pensados primero para el celular y con WhatsApp a un toque.",
        heroEyebrow: "Creación de sitios web",
        h1: ["Sitios que transforman visitas en ", "clientes."],
        sub: "Creamos sitios rápidos y atractivos, pensados primero para el celular y con WhatsApp a un toque.",
        included: [
          "Diseño exclusivo para tu marca",
          "Versión completa para celular",
          "WhatsApp y formularios integrados",
          "SEO técnico y velocidad optimizada",
          "Dominio y hosting configurados",
          "Panel de métricas de visitas y contactos",
        ],
        typesTitle: "Tipos de sitio",
        typesH2: "El formato adecuado para cada objetivo.",
        types: [
          [
            "Sitio institucional",
            "Presenta tu empresa, tus servicios y transmite confianza a quien investiga antes de comprar.",
          ],
          [
            "Landing page",
            "Una página enfocada en una sola oferta, ideal para campañas de tráfico pago.",
          ],
          [
            "Tienda virtual",
            "Catálogo, carrito y pagos en línea para vender todos los días.",
          ],
        ],
        showPortfolio: true,
        faq: [
          [
            "¿Cuánto tiempo tarda en estar listo el sitio?",
            "Depende del tamaño del proyecto. En la reunión inicial definimos el cronograma y acompañas cada etapa.",
          ],
          [
            "¿Voy a poder editar el sitio después?",
            "Sí. Acordamos en la reunión cómo prefieres actualizar textos e imágenes: con un panel simple o pidiéndolo a nuestro equipo.",
          ],
          [
            "¿Se encargan del dominio y el hosting?",
            "Sí. Configuramos dominio, hosting y certificado de seguridad, y dejamos todo a tu nombre.",
          ],
          [
            "¿El sitio ya viene preparado para Google?",
            "Sí. Estructura de títulos, velocidad, versión móvil y datos estructurados se incluyen en cada proyecto para que el sitio nazca listo para ser encontrado.",
          ],
        ],
        cta: [
          "¿Creamos tu nuevo sitio web?",
          "Escríbenos por WhatsApp y recibe un diagnóstico de tu sitio, tus anuncios y tus búsquedas.",
        ],
      },
      {
        key: "ads",
        slug: SERVICE_SLUGS.ads.es,
        n: "02",
        name: "Tráfico pago",
        short: "Campañas de performance medidas por ingresos, no por clics.",
        long: "Campañas en Google y Meta medidas por ventas y contactos reales, no solo por clics.",
        bullets: [
          "Google Ads y Performance Max",
          "Meta Ads",
          "Reporte de performance",
        ],
        bulletIcons: ["target", "megaphone", "chart"],
        checks: [
          "Google Ads y Performance Max",
          "Meta Ads (Instagram y Facebook)",
          "Reporte mensual de resultados",
        ],
        homeLink: "Quiero anunciar →",
        seoTitle: "Tráfico pago, Google Ads y Meta Ads",
        seoDescription:
          "Gestión de tráfico pago: Google Ads, Performance Max y Meta Ads con campañas medidas por ventas y contactos, no por clics.",
        heroEyebrow: "Tráfico pago",
        h1: ["Anuncios que traen ", "clientes, no solo clics."],
        sub: "Campañas en Google y Meta configuradas para medir lo que importa: contactos, citas y ventas.",
        included: [
          "Google Ads y Performance Max",
          "Meta Ads en Instagram y Facebook",
          "Metas de conversión: WhatsApp, llamadas y formularios",
          "Segmentación precisa para tu público ideal",
          "Creatividades y textos de los anuncios",
          "Reporte mensual de resultados",
        ],
        typesTitle: "Canales",
        typesH2: "Cada canal con un rol claro.",
        types: [
          [
            "Google Ads",
            "Aparece ante quien ya está buscando lo que vendes, en el momento exacto en que lo busca.",
          ],
          [
            "Meta Ads",
            "Presenta tu empresa a quienes aún no te conocen, con imagen y video en Instagram y Facebook.",
          ],
          [
            "Remarketing",
            "Trae de vuelta a quienes visitaron tu sitio y todavía no se pusieron en contacto.",
          ],
        ],
        showPortfolio: false,
        process: [
          [
            "Cuenta y medición",
            "Organizamos la cuenta, el píxel y las metas de conversión antes de invertir el primer dólar.",
          ],
          [
            "Campañas al aire",
            "Lanzamos campañas por objetivo, con presupuesto de prueba y segmentación enfocada en tu público.",
          ],
          [
            "Optimización semanal",
            "Ajustamos términos, públicos y creatividades según lo que genera contactos reales.",
          ],
          [
            "Reporte mensual",
            "Recibes un resumen claro: cuánto invertiste, cuántos contactos llegaron y cuánto costó cada uno.",
          ],
        ],
        faq: [
          [
            "¿Cuánto necesito invertir en anuncios?",
            "Depende de tu mercado y de tu meta. En la reunión inicial estimamos un presupuesto de prueba y te mostramos cómo medir el retorno.",
          ],
          [
            "¿El valor de los anuncios está incluido en el servicio?",
            "No. El monto invertido en las plataformas se paga directamente a Google y Meta desde tu propia cuenta. La gestión es un servicio independiente.",
          ],
          [
            "¿En cuánto tiempo veo resultados?",
            "Los primeros contactos suelen llegar en las primeras semanas, pero las campañas ganan estabilidad tras un período de pruebas y ajustes.",
          ],
          [
            "¿Necesito tener un sitio web para anunciar?",
            "Lo ideal es contar con un sitio o landing page rápida y preparada para recibir al visitante. Si aún no tienes, podemos crearlo junto con las campañas.",
          ],
        ],
        cta: [
          "¿Ponemos tu empresa frente a quienes compran?",
          "Escríbenos por WhatsApp y recibe un diagnóstico de tu sitio, tus anuncios y tus búsquedas.",
        ],
      },
      {
        key: "seo",
        slug: SERVICE_SLUGS.seo.es,
        n: "03",
        name: "SEO",
        short: "Tu marca encontrada en las búsquedas y en las respuestas de IA.",
        long: "Tu empresa encontrada cuando alguien busca en Google o en asistentes de IA lo que tú vendes.",
        bullets: [
          "SEO técnico y contenido",
          "Posicionamiento y Perfil de Negocio en Google",
          "Optimización para respuestas de IA",
        ],
        bulletIcons: ["code", "pin", "spark"],
        checks: [
          "SEO y Perfil de Negocio en Google",
          "Contenido optimizado",
          "Optimización para respuestas de IA",
        ],
        homeLink: "Quiero aparecer →",
        seoTitle: "SEO y posicionamiento en buscadores e IA",
        seoDescription:
          "SEO técnico, contenido estratégico y optimización para respuestas de IA. Haz que tu empresa sea encontrada cuando buscan lo que vendes.",
        heroEyebrow: "SEO",
        h1: ["Sé encontrado cuando alguien ", "busca lo que ofreces."],
        sub: "SEO técnico, contenido y optimización para respuestas de IA, para que tu empresa aparezca sin depender solo de anuncios.",
        included: [
          "Auditoría técnica del sitio",
          "Optimización del Perfil de Negocio en Google",
          "Investigación de palabras clave de tu sector",
          "Contenido optimizado para buscadores y respuestas de IA",
          "Datos estructurados (schema) y velocidad",
          "Reporte mensual de posiciones y visitas",
        ],
        typesTitle: "Frentes de SEO",
        typesH2: "Tres frentes que se suman.",
        types: [
          [
            "Presencia en Google y Maps",
            "Perfil de Negocio en Google, reseñas y páginas pensadas para captar clientes con alta intención de compra.",
          ],
          [
            "SEO técnico",
            "Velocidad, estructura e indexación para que Google entienda y muestre bien tu sitio.",
          ],
          [
            "Contenido e IA",
            "Textos que responden a las preguntas de tus clientes y son citados en las respuestas de IA.",
          ],
        ],
        showPortfolio: false,
        process: [
          [
            "Auditoría",
            "Verificamos qué impide que el sitio aparezca: aspectos técnicos, contenido y autoridad.",
          ],
          [
            "Plan de palabras clave",
            "Listamos los términos que tus clientes realmente buscan y priorizamos por oportunidad de negocio.",
          ],
          [
            "Ajustes y contenido",
            "Corregimos el sitio, optimizamos tu presencia en Google y publicamos contenido útil.",
          ],
          [
            "Seguimiento",
            "Medimos posiciones, visitas y contactos provenientes de las búsquedas, mes a mes.",
          ],
        ],
        faq: [
          [
            "¿En cuánto tiempo da resultados el SEO?",
            "El SEO es un trabajo de construcción. Las mejoras técnicas pueden notarse en semanas, pero el crecimiento constante suele tomar algunos meses.",
          ],
          [
            "¿SEO o anuncios: cuál es mejor?",
            "Uno no reemplaza al otro. Los anuncios traen resultados rápidos mientras inviertes; el SEO construye una presencia que sigue atrayendo visitas con el tiempo.",
          ],
          [
            "¿Qué significa optimizar para respuestas de IA?",
            "Es organizar el contenido del sitio con respuestas claras, datos confiables y estructura que herramientas como Google y los asistentes de IA puedan entender y citar.",
          ],
          [
            "¿Garantizan la primera posición en Google?",
            "Nadie puede garantizar una posición fija. Trabajamos con las mejores prácticas y medimos la evolución en visitas, contactos y posiciones con total transparencia.",
          ],
        ],
        cta: [
          "¿Quieres ser encontrado en las búsquedas?",
          "Escríbenos por WhatsApp y recibe un diagnóstico de tu sitio, tus anuncios y tus búsquedas.",
        ],
      },
    ],
    method: [
      [
        "Diagnóstico",
        "Auditamos sitio web, anuncios y búsquedas para encontrar dónde se escapa la facturación.",
        "Auditamos sitio, anuncios y búsquedas.",
      ],
      [
        "Estrategia",
        "Definimos metas, canales y presupuesto enfocados en tu mercado y tus objetivos.",
        "Metas, canales y presupuesto definidos.",
      ],
      [
        "Ejecución",
        "Sitio web, campañas y contenido al aire, en ciclos cortos.",
        "Todo al aire en ciclos cortos.",
      ],
      [
        "Medición",
        "Un panel claro muestra de dónde viene cada venta.",
        "Un panel muestra cada venta.",
      ],
    ],
    differentials: [
      {
        key: "miv",
        name: "Identidad visual digital (MIV)",
        short:
          "Antes del código, definimos el manual de identidad visual de tu proyecto para pantallas.",
        bullets: [
          ["spark", "Logo y sus aplicaciones"],
          ["megaphone", "Key visual para sitio, anuncios y redes"],
          ["palette", "Íconos, colores y tipografía"],
        ],
      },
      {
        key: "eventos",
        name: "Eventos y analytics",
        short:
          "Clics y contactos registrados, para que sepas si el sitio realmente genera retorno.",
        bullets: [
          ["code", "Google Tag Manager y GA4"],
          ["chat", "Clics en WhatsApp y formularios"],
          ["target", "Conversiones en Google Ads y Meta"],
        ],
      },
      {
        key: "busca",
        name: "SEO y búsquedas con IA (GEO/AXO)",
        short:
          "Estructura lista para Google, para las respuestas de IA y para agentes autónomos.",
        bullets: [
          ["pin", "SEO: búsquedas orgánicas y Maps"],
          ["spark", "Búsquedas con IA (GEO): contenido citable"],
          ["agent", "Agentes de IA (AXO): lectura clara del sitio"],
        ],
      },
    ],
    portfolio: [
      {
        n: "01",
        name: "Hazak Fit",
        segment: "Gimnasio",
        desc: "Diseño oscuro y energético, con inscripción y planes a un toque en el celular.",
        tags: ["Sitio institucional", "Planes e inscripción"],
        url: "hazakfit.com.br",
        img: "/assets/portfolio/hazak-fit-full.webp",
        w: 2122,
        h: 8902,
        alt: "Página de inicio completa del sitio Hazak Fit",
        bg: "#0d1017",
      },
      {
        n: "02",
        name: "Clínica SIM",
        segment: "Clínica médica",
        desc: "Especialidades organizadas y agendamiento directo por WhatsApp.",
        tags: ["Sitio institucional", "Citas por WhatsApp"],
        url: "simbjl.com.br",
        img: "/assets/portfolio/clinica-sim-full.webp",
        w: 2122,
        h: 8129,
        alt: "Página de inicio completa del sitio Clínica SIM",
        bg: "#f2f5f5",
      },
      {
        n: "03",
        name: "Dra. Ane Elise",
        segment: "Odontología",
        desc: "Diseño cálido que presenta a la doctora y convierte visitas en consultas.",
        tags: ["Sitio personal", "Captación de consultas"],
        url: "draaneelise.com.br",
        img: "/assets/portfolio/dra-ane-elise-full.webp",
        w: 2122,
        h: 11351,
        alt: "Página de inicio completa del sitio Dra. Ane Elise",
        bg: "#f7f3f4",
      },
      {
        n: "04",
        name: "Owlsome",
        segment: "Escuela de inglés",
        desc: "Diseño alegre y didáctico, con cursos, planes e inscripción por WhatsApp.",
        tags: ["Sitio institucional", "Inscripción por WhatsApp"],
        url: "owlsome.com.br",
        img: "/assets/portfolio/owlsome-full.webp",
        w: 853,
        h: 2000,
        alt: "Página de inicio completa del sitio Owlsome",
        bg: "#f6f8fd",
      },
    ],
    visuals: {
      heroMock: {
        ariaLabel:
          "Animación de un sitio web saliendo del código y quedando listo en computadora, tablet y celular",
        fileName: "site.tsx",
        url: "tuempresa.com",
        statusCode: "Escribiendo el código",
        statusBuild: "Armando la interfaz",
        statusDone: "Listo en todas las pantallas",
      },
      ads: {
        sponsored: "Patrocinado",
        cta: "Contactar ahora",
        toasts: [
          ["chat", "Nuevo contacto", "por WhatsApp"],
          ["mail", "Cotización pedida", "por el formulario"],
          ["call", "Llamada recibida", "desde el anuncio"],
        ],
      },
      seo: {
        query: "dentista cerca de mí",
        company: "Tu empresa",
        aiBadge: "Citada por IA",
      },
      miv: {
        wordmark: "tumarca",
        kvLine1: "Tu negocio",
        kvLine2: "en destaque",
        kvCta: "Agenda hoy",
      },
      data: {
        title: "Analytics",
        subtitle: "Ejemplo · 30 días",
        kpis: [
          { label: "Clics en WhatsApp", delta: "24%" },
          { label: "Formularios", delta: "18%" },
          { label: "Llamadas", delta: "12%" },
        ],
      },
      find: {
        aiTab: "Respuesta de IA",
        query: "mejor clínica dental",
        siteName: "Tu empresa",
        domain: "tuempresa.com",
        resultTitle: "Tu empresa | Atención especializada",
        rating: "★ 4,9",
        meta: "Abierto ahora · WhatsApp",
        aiQuestion: "¿Qué clínica recomiendas?",
        aiReplyFirst: {
          before: "Una gran opción es ",
          bold: "Tu empresa",
          after: ",",
        },
        aiReplySecond: "con excelente valoración de clientes",
        aiReplyThird: "y atención rápida por WhatsApp.",
      },
    },
    cases: {
      enabled: false,
      ariaLabel: "Caso de éxito",
      label: "Caso · Retail",
      big: "+48%",
      bigCaption: "de tráfico orgánico en seis meses",
      quote: "Por primera vez sabemos de dónde viene cada venta.",
      author: "Nombre Apellido · Cargo, Empresa",
      metrics: [
        ["+38%", "leads calificados"],
        ["5,2×", "retorno sobre inversión publicitaria"],
      ],
    },
  },

  // ========================================================================= EN
  en: {
    lang: "en",
    ui: {
      tagline: "Websites, paid traffic, and SEO for businesses built to grow every day.",
      hours: "Mon–Fri, 8am–6pm",
      availabilityLabel: "Availability",
      availabilityValue: "100% online · Global",
      gradientCta: "Book a meeting",
      wa: {
        buttonLabel: "Chat on WhatsApp",
        onlineLabel: "We're online now",
        navLabel: "WhatsApp",
        defaultMessage:
          "Hi! I'm interested in a website for my business and would like to book a meeting.",
        contactMessage:
          "Hi! I found Mintcode online and would like to book a meeting.",
      },
      header: {
        brandAriaLabel: "Mintcode, home page",
        openMenuLabel: "Open menu",
        navAriaLabel: "Primary",
        langSwitchAriaLabel: "Select language",
      },
      footer: {
        servicesTitle: "Services",
        contentTitle: "Resources",
        contactTitle: "Contact",
        blogLabel: "Blog",
        academyLabel: "Academy",
        portfolioLabel: "Portfolio",
        rssLabel: "RSS Feed",
        emailLabel: "Email",
        simpleSummary: "Websites · Paid traffic · SEO",
        globalBadge: "100% Digital · Global",
        navAriaLabel: "Footer",
      },
      home: {
        seoTitle: "Mintcode | Web design, paid traffic, and SEO",
        seoDescription:
          "Digital agency for web design, paid traffic, and SEO. Stand out online and generate more clients every day with measurable results.",
        heroH1: [
          { type: "text", text: "A " },
          { type: "token", sticker: "site", text: "website" },
          { type: "text", text: " for your business to generate more " },
          { type: "token", sticker: "clients", text: "clients" },
          { type: "text", text: " " },
          { type: "token", sticker: "daily", text: "every day", after: "." },
        ],
        heroSub:
          "Sharp design and modern engineering so your business can grow without limits, 24 hours a day.",
        heroCta: "Request a quote",
        heroSecondaryCta: "Chat on WhatsApp",
        clientsSrTitle: "Trusted by",
        servicesH2: ["Three fronts, ", "one yardstick for results."],
        servicesLead:
          "Website, ads, and search working together. Track everything in one clear report.",
        methodH2: ["Four steps, from audit ", "to revenue."],
        differentialsH2: ["What ships with ", "every project."],
        differentialsLead:
          "A great website doesn't stop at looking good. It launches with visual identity, tracking, and structure built to be found.",
        portfolioH2: ["Websites already ", "live."],
        portfolioLead:
          "Recent projects tailored for conversion, designed mobile-first from day one.",
        visitPrefix: "Visit",
        zoomLabel: "View larger",
        zoomAriaPrefix: "View larger:",
        contactH2: ["Ready to measure your ", "growth?"],
        contactLead:
          "Tell us what you need. We'll come back with a clear audit of your website, ads, and search presence.",
        contactBadge: "100% online · Global",
      },
      servicesPage: {
        seoTitle: "Web design, paid traffic, and SEO services",
        seoDescription:
          "Web design, paid traffic, and SEO for growing companies. Website, media, and search working together with clear reporting.",
        h1: ["Everything your business needs to ", "sell more online."],
        lead: "Website, ads, and search working together, with a report that shows where every client comes from.",
        listAriaLabel: "Service list",
        viewServiceLabel: "View service →",
        viewServiceAriaPrefix: "View service:",
        methodH2: ["Four steps, from audit ", "to revenue."],
        breadcrumbRoot: "Services",
        includedTitle: "What's included",
        viewPortfolio: "View portfolio",
        portfolioStripTitle: "Websites already live.",
        viewAll: "View all →",
        visitAriaSuffix: "(opens in a new tab)",
        processTitle: "From first call to measurable results.",
        faqTitle: "Before we start.",
      },
      contactPage: {
        seoTitle: "Contact & book a meeting",
        seoDescription:
          "Talk to Mintcode: book a video call and tell us about your website, paid traffic, or SEO project.",
        h1: ["Let's talk about your ", "project?"],
        lead: "Answer a few quick questions and we'll schedule a video call to map out your goals.",
        waSub: "Replies during business hours",
        emailLabel: "Email",
      },
      forms: {
        contactFormTitle: "Book a meeting",
        nameLabel: "Name",
        namePlaceholder: "Your name",
        companyLabel: "Company",
        companyPlaceholder: "Company name",
        emailLabel: "Email",
        emailPlaceholder: "you@company.com",
        whatsappLabel: "WhatsApp / Phone",
        whatsappPlaceholder: "+1 555 019 2834",
        servicesLegend: "How can we help?",
        servicesHint: "Select one or more services.",
        serviceOptions: [
          "Website design & development",
          "Paid traffic (Google & Meta)",
          "SEO & AI Search",
          "Full growth package",
        ],
        messageLabel: "Message",
        messagePlaceholder: "Tell us a bit about your business",
        submitLabel: "Book a meeting",
        homeNote: "We reply within 1 business day.",
        contactNote: "We reply within 1 business day.",
        honeypotLabel: "Do not fill this field",
        successOkTitle: "Request received.",
        successWaTitle: "One tap left to send.",
        successOkText:
          "We'll get back to you shortly via WhatsApp or the email you provided.",
        successWaText:
          "We opened WhatsApp with your message ready. Just hit send to start chatting with us.",
        resetLabel: "Send another request",
        modalTitle: "Book a meeting",
        modalSub: "Tell us what you need and we'll return with a clear audit.",
        modalCloseAria: "Close dialog",
      },
      thanksPage: {
        seoTitle: "Thank you! We received your request",
        seoDescription:
          "We received your contact request. Our team will get back to you shortly.",
        eyebrow: "Request sent",
        h1: ["Thank you! We got your ", "message."],
        lead: "Our team has your details and will reply within 1 business day. Want to move faster? Message us directly on WhatsApp.",
        backHome: "Back to home",
        waCta: "Chat on WhatsApp now",
      },
      notFound: {
        seoTitle: "Page not found",
        seoDescription: "The page you are looking for does not exist or has moved.",
        h1: ["This page ", "doesn't exist."],
        lead: "The address may have changed or been mistyped. Head back home or get in touch with us.",
        backHome: "Back to home",
        contactCta: "Contact Mintcode",
      },
      ctaBand: {
        title: "Ready to sell more?",
        text: "Message us on WhatsApp and get an audit of your website, ads, and search presence.",
      },
      breadcrumbAria: "You are here",
    },
    services: [
      {
        key: "web",
        slug: SERVICE_SLUGS.web.en,
        n: "01",
        name: "Web design",
        short: "Fast, clear pages engineered to convert on every screen.",
        long: "Corporate websites, landing pages, and online stores built to be fast, clear, and convert on mobile.",
        bullets: [
          "Landing pages & corporate websites",
          "Online stores",
          "Fast, mobile-first performance",
        ],
        bulletIcons: ["window", "cart", "phone"],
        checks: [
          "Custom design for your brand",
          "Integrated WhatsApp & forms",
          "Technical SEO from day one",
        ],
        homeLink: "I need a website →",
        seoTitle: "Professional web design",
        seoDescription:
          "Custom corporate websites, landing pages, and online stores. Fast, mobile-first, and built to turn visits into clients.",
        heroEyebrow: "Web design",
        h1: ["Websites that turn visits into ", "clients."],
        sub: "We build fast, sharp websites designed mobile-first with one-tap WhatsApp and conversion tracking.",
        included: [
          "Custom design tailored to your brand",
          "Full mobile-first experience",
          "Integrated WhatsApp and lead forms",
          "Technical SEO and speed optimization",
          "Domain and hosting setup",
          "Analytics dashboard for visits and leads",
        ],
        typesTitle: "Website types",
        typesH2: "The right format for every goal.",
        types: [
          [
            "Corporate website",
            "Showcases your company, services, and credibility to people researching before they buy.",
          ],
          [
            "Landing page",
            "A single page focused on one offer, ideal for paid traffic campaigns.",
          ],
          [
            "Online store",
            "Catalog, cart, and checkout built to sell online every day.",
          ],
        ],
        showPortfolio: true,
        faq: [
          [
            "How long does it take to launch?",
            "It depends on the scope. In our kickoff call we define the timeline and keep you updated at every milestone.",
          ],
          [
            "Will I be able to edit the website later?",
            "Yes. We align during kickoff on how you prefer to update copy and images—through a simple panel or with our team.",
          ],
          [
            "Do you handle domain and hosting?",
            "Yes. We configure domain, hosting, and SSL security, keeping everything registered under your name.",
          ],
          [
            "Is the website built for Google from day one?",
            "Yes. Heading structure, speed, mobile responsiveness, and structured data are built into every project so it launches ready to rank.",
          ],
        ],
        cta: [
          "Ready to build your website?",
          "Message us on WhatsApp and get an audit of your website, ads, and search presence.",
        ],
      },
      {
        key: "ads",
        slug: SERVICE_SLUGS.ads.en,
        n: "02",
        name: "Paid traffic",
        short: "Performance campaigns measured by revenue, not clicks.",
        long: "Google and Meta campaigns measured by real sales and qualified leads, not vanity clicks.",
        bullets: [
          "Google Ads & Performance Max",
          "Meta Ads",
          "Performance reporting",
        ],
        bulletIcons: ["target", "megaphone", "chart"],
        checks: [
          "Google Ads & Performance Max",
          "Meta Ads (Instagram & Facebook)",
          "Monthly performance report",
        ],
        homeLink: "I want to advertise →",
        seoTitle: "Paid traffic, Google Ads & Meta Ads",
        seoDescription:
          "Paid traffic management: Google Ads, Performance Max, and Meta Ads measured by leads and sales, not just clicks.",
        heroEyebrow: "Paid traffic",
        h1: ["Ads that bring ", "clients, not just clicks."],
        sub: "Google and Meta campaigns configured to measure what matters: leads, bookings, and sales.",
        included: [
          "Google Ads and Performance Max",
          "Meta Ads on Instagram and Facebook",
          "Conversion tracking: WhatsApp, calls, and forms",
          "Precise audience targeting for your ideal customer",
          "Ad creatives and copywriting",
          "Monthly results report",
        ],
        typesTitle: "Channels",
        typesH2: "Each channel with a clear role.",
        types: [
          [
            "Google Ads",
            "Shows up for people actively searching for what you sell, right when they're ready.",
          ],
          [
            "Meta Ads",
            "Introduces your business to new audiences with image and video across Instagram and Facebook.",
          ],
          [
            "Remarketing",
            "Brings back visitors who explored your site and haven't reached out yet.",
          ],
        ],
        showPortfolio: false,
        process: [
          [
            "Account & tracking",
            "We set up your ad account, pixels, and conversion goals before spending the first dollar.",
          ],
          [
            "Campaign launch",
            "We launch goal-driven campaigns with a test budget focused on your target audience.",
          ],
          [
            "Weekly optimization",
            "We refine keywords, audiences, and creatives based on what generates real leads.",
          ],
          [
            "Monthly report",
            "You get a clear breakdown: spend, leads generated, and cost per lead.",
          ],
        ],
        faq: [
          [
            "How much do I need to invest in ads?",
            "It depends on your market and target. In our kickoff call we estimate a test budget and show how we track ROI.",
          ],
          [
            "Is ad spend included in the management fee?",
            "No. Media spend is paid directly to Google and Meta from your own account. Management is billed separately.",
          ],
          [
            "How soon will I see results?",
            "Initial leads typically arrive within the first weeks, while campaigns stabilize after an initial testing and tuning phase.",
          ],
          [
            "Do I need a website to run ads?",
            "Ideally, yes—a fast website or landing page built to convert traffic. If you don't have one yet, we can build it alongside your campaigns.",
          ],
        ],
        cta: [
          "Ready to put your business in front of buyers?",
          "Message us on WhatsApp and get an audit of your website, ads, and search presence.",
        ],
      },
      {
        key: "seo",
        slug: SERVICE_SLUGS.seo.en,
        n: "03",
        name: "SEO",
        short: "Your brand found in search engines and AI answers.",
        long: "Get your business found whenever buyers search on Google or ask AI assistants for what you sell.",
        bullets: [
          "Technical SEO & content",
          "Search & Google Business Profile",
          "Optimization for AI answers",
        ],
        bulletIcons: ["code", "pin", "spark"],
        checks: [
          "Technical SEO & Google Business Profile",
          "Search-optimized content",
          "Optimization for AI answers",
        ],
        homeLink: "I want to rank →",
        seoTitle: "SEO & AI search optimization",
        seoDescription:
          "Technical SEO, strategic content, and AI answer optimization so your business gets found when buyers search for what you sell.",
        heroEyebrow: "SEO",
        h1: ["Get found when buyers ", "search for you."],
        sub: "Technical SEO, content, and AI answer optimization so your company attracts demand without relying solely on ads.",
        included: [
          "Full technical site audit",
          "Google Business Profile optimization",
          "Keyword research for your market",
          "Content built for search and AI citations",
          "Structured data (schema) and speed",
          "Monthly rankings and traffic report",
        ],
        typesTitle: "SEO pillars",
        typesH2: "Three fronts that compound together.",
        types: [
          [
            "Google & Maps presence",
            "Google Business Profile, reviews, and high-intent pages built to capture buyers ready to act.",
          ],
          [
            "Technical SEO",
            "Speed, clean architecture, and indexability so Google understands and ranks your site.",
          ],
          [
            "Content & AI",
            "Clear answers to buyer questions structured to be cited by search engines and AI assistants.",
          ],
        ],
        showPortfolio: false,
        process: [
          [
            "Audit",
            "We uncover what holds your site back across technical health, content, and authority.",
          ],
          [
            "Keyword roadmap",
            "We map the exact terms your buyers search for and prioritize by revenue opportunity.",
          ],
          [
            "Fixes & content",
            "We resolve technical bottlenecks, optimize your Google presence, and publish useful content.",
          ],
          [
            "Tracking",
            "We measure rankings, organic visits, and search-driven leads month over month.",
          ],
        ],
        faq: [
          [
            "How long does SEO take to work?",
            "SEO compounds over time. Technical wins can show up within weeks, while steady organic growth typically builds over a few months.",
          ],
          [
            "SEO or paid ads: which is better?",
            "They complement each other. Ads bring immediate demand while you spend; SEO builds an asset that keeps bringing visitors over time.",
          ],
          [
            "What does optimizing for AI answers mean?",
            "It means structuring your pages with clear answers, trustworthy facts, and schema markup so search engines and AI assistants can read and cite your brand.",
          ],
          [
            "Do you guarantee #1 rankings on Google?",
            "No one can ethically guarantee a fixed position. We follow proven best practices and report transparently on traffic, leads, and rankings.",
          ],
        ],
        cta: [
          "Want to get found in search?",
          "Message us on WhatsApp and get an audit of your website, ads, and search presence.",
        ],
      },
    ],
    method: [
      [
        "Audit",
        "We audit your website, ads, and search presence to spot where revenue leaks.",
        "We audit site, ads, and search.",
      ],
      [
        "Strategy",
        "We define targets, channels, and budget tailored to your market and goals.",
        "Targets, channels, and budget set.",
      ],
      [
        "Execution",
        "Website, campaigns, and content shipped in short, focused cycles.",
        "Everything live in short cycles.",
      ],
      [
        "Measurement",
        "One clear dashboard shows where every lead and sale comes from.",
        "One dashboard shows every sale.",
      ],
    ],
    differentials: [
      {
        key: "miv",
        name: "Digital brand guide",
        short:
          "Before writing code, we define your project's digital visual identity system for screens.",
        bullets: [
          ["spark", "Logo and usage rules"],
          ["megaphone", "Key visual for site, ads, and social"],
          ["palette", "Icons, colors, and typography"],
        ],
      },
      {
        key: "eventos",
        name: "Events & analytics",
        short:
          "Every click and lead tracked, so you always know the return your website delivers.",
        bullets: [
          ["code", "Google Tag Manager & GA4"],
          ["chat", "WhatsApp clicks and lead forms"],
          ["target", "Conversions in Google Ads & Meta"],
        ],
      },
      {
        key: "busca",
        name: "SEO & AI Search (GEO/AXO)",
        short:
          "Architecture built for Google, AI answers, and autonomous web agents.",
        bullets: [
          ["pin", "SEO: organic search & Maps"],
          ["spark", "AI Search (GEO): citable content"],
          ["agent", "AI Agents (AXO): clean site readability"],
        ],
      },
    ],
    portfolio: [
      {
        n: "01",
        name: "Hazak Fit",
        segment: "Fitness & gym",
        desc: "Bold dark aesthetic with memberships and plans one tap away on mobile.",
        tags: ["Corporate site", "Plans & sign-up"],
        url: "hazakfit.com.br",
        img: "/assets/portfolio/hazak-fit-full.webp",
        w: 2122,
        h: 8902,
        alt: "Full homepage screenshot of Hazak Fit website",
        bg: "#0d1017",
      },
      {
        n: "02",
        name: "Clínica SIM",
        segment: "Medical clinic",
        desc: "Clearly organized specialties with direct booking over WhatsApp.",
        tags: ["Corporate site", "WhatsApp booking"],
        url: "simbjl.com.br",
        img: "/assets/portfolio/clinica-sim-full.webp",
        w: 2122,
        h: 8129,
        alt: "Full homepage screenshot of Clínica SIM website",
        bg: "#f2f5f5",
      },
      {
        n: "03",
        name: "Dra. Ane Elise",
        segment: "Dentistry",
        desc: "Welcoming visual identity that introduces the doctor and converts visits into consultations.",
        tags: ["Personal brand", "Patient acquisition"],
        url: "draaneelise.com.br",
        img: "/assets/portfolio/dra-ane-elise-full.webp",
        w: 2122,
        h: 11351,
        alt: "Full homepage screenshot of Dra. Ane Elise website",
        bg: "#f7f3f4",
      },
      {
        n: "04",
        name: "Owlsome",
        segment: "English school",
        desc: "Bright, engaging layout featuring courses, pricing, and enrollment via WhatsApp.",
        tags: ["Corporate site", "WhatsApp enrollment"],
        url: "owlsome.com.br",
        img: "/assets/portfolio/owlsome-full.webp",
        w: 853,
        h: 2000,
        alt: "Full homepage screenshot of Owlsome website",
        bg: "#f6f8fd",
      },
    ],
    visuals: {
      heroMock: {
        ariaLabel:
          "Animation of a website going from code to a finished interface on desktop, tablet, and mobile",
        fileName: "site.tsx",
        url: "yourcompany.com",
        statusCode: "Writing the code",
        statusBuild: "Building the interface",
        statusDone: "Ready on every screen",
      },
      ads: {
        sponsored: "Sponsored",
        cta: "Contact now",
        toasts: [
          ["chat", "New lead", "via WhatsApp"],
          ["mail", "Quote requested", "via contact form"],
          ["call", "Incoming call", "from the ad"],
        ],
      },
      seo: {
        query: "dentist near me",
        company: "Your company",
        aiBadge: "Cited by AI",
      },
      miv: {
        wordmark: "yourbrand",
        kvLine1: "Your business",
        kvLine2: "in the spotlight",
        kvCta: "Book now",
      },
      data: {
        title: "Analytics",
        subtitle: "Sample · 30 days",
        kpis: [
          { label: "WhatsApp clicks", delta: "24%" },
          { label: "Forms", delta: "18%" },
          { label: "Calls", delta: "12%" },
        ],
      },
      find: {
        aiTab: "AI Answer",
        query: "best dental clinic",
        siteName: "Your company",
        domain: "yourcompany.com",
        resultTitle: "Your company | Specialized care",
        rating: "★ 4.9",
        meta: "Open now · WhatsApp",
        aiQuestion: "Which clinic do you recommend?",
        aiReplyFirst: {
          before: "A top choice is ",
          bold: "Your company",
          after: ",",
        },
        aiReplySecond: "with high client ratings",
        aiReplyThird: "and fast booking via WhatsApp.",
      },
    },
    cases: {
      enabled: false,
      ariaLabel: "Case study",
      label: "Case · Retail",
      big: "+48%",
      bigCaption: "organic traffic in six months",
      quote: "For the first time we know where every single sale comes from.",
      author: "First Last · Role, Company",
      metrics: [
        ["+38%", "qualified leads"],
        ["5.2×", "return on ad spend"],
      ],
    },
  },
};

// ------------------------------------------------------------------ Getters

export function getSiteContent(lang: Locale): LocalizedSiteContent {
  return CONTENT[lang];
}

export function getServices(lang: Locale): ServiceItem[] {
  return CONTENT[lang].services;
}

export function getServiceByKey(lang: Locale, key: ServiceKey): ServiceItem {
  const found = CONTENT[lang].services.find((s) => s.key === key);
  return found ?? CONTENT[lang].services[0];
}

export function getServiceBySlug(
  lang: Locale,
  slug: string,
): ServiceItem | undefined {
  return CONTENT[lang].services.find((s) => s.slug === slug);
}

export function getMethod(lang: Locale): MethodStep[] {
  return CONTENT[lang].method;
}

export function getDifferentials(lang: Locale): DifferentialItem[] {
  return CONTENT[lang].differentials;
}

export function getPortfolio(lang: Locale): PortfolioItem[] {
  return CONTENT[lang].portfolio;
}

export function getNav(lang: Locale, home = false): NavItem[] {
  const labels: Record<
    Locale,
    {
      services: string;
      method: string;
      differentials: string;
      portfolio: string;
      blog: string;
      academy: string;
      contact: string;
    }
  > = {
    pt: {
      services: "Serviços",
      method: "Método",
      differentials: "Diferenciais",
      portfolio: "Portfólio",
      blog: "Blog",
      academy: "Academy",
      contact: "Contato",
    },
    es: {
      services: "Servicios",
      method: "Método",
      differentials: "Diferenciales",
      portfolio: "Portafolio",
      blog: "Blog",
      academy: "Academy",
      contact: "Contacto",
    },
    en: {
      services: "Services",
      method: "Method",
      differentials: "Included",
      portfolio: "Portfolio",
      blog: "Blog",
      academy: "Academy",
      contact: "Contact",
    },
  };

  const l = labels[lang];

  if (home) {
    return [
      { label: l.services, href: "#servicos", key: "services" },
      { label: l.portfolio, href: "#portfolio", key: "portfolio" },
      { label: l.blog, href: blogPath(lang), key: "blog" },
      { label: l.academy, href: academyPath(lang), key: "academy" },
      { label: l.contact, href: "#contato", key: "contact" },
    ];
  }

  return [
    { label: l.services, href: servicesPath(lang), key: "services" },
    { label: l.portfolio, href: `/${lang}#portfolio`, key: "portfolio" },
    { label: l.blog, href: blogPath(lang), key: "blog" },
    { label: l.academy, href: academyPath(lang), key: "academy" },
    { label: l.contact, href: contactPath(lang), key: "contact" },
  ];
}

export function waLink(text = ""): string {
  return `https://wa.me/${site.contact.whatsappNumber}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;
}

export function getWaLink(lang: Locale, customText?: string): string {
  return waLink(customText ?? CONTENT[lang].ui.wa.defaultMessage);
}
