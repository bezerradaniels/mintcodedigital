import type { Locale } from "@/lib/i18n";

export type CompanyPageKey = "about" | "terms";

interface CompanyPage {
  label: string;
  seoTitle: string;
  seoDescription: string;
  h1: [string, string];
  lead: string;
  sections: { title: string; paragraphs: string[] }[];
}

export const COMPANY_PAGES: Record<CompanyPageKey, Record<Locale, CompanyPage>> = {
  about: {
    en: {
      label: "About",
      seoTitle: "About Mintcode",
      seoDescription:
        "Mintcode is a 100% online digital agency for websites, paid traffic and SEO, working in English, Portuguese and Spanish.",
      h1: ["A digital agency measured by ", "what it brings in."],
      lead: "Mintcode builds websites, runs paid traffic and works on SEO for companies that want more customers from the internet.",
      sections: [
        {
          title: "What we do",
          paragraphs: [
            "We create fast websites designed for conversion, manage campaigns on Google Ads and Meta Ads, and improve how businesses are found on search engines and in AI assistants (SEO, AEO and GEO).",
            "Site, media and search work together, so you can see where each customer comes from.",
          ],
        },
        {
          title: "How we work",
          paragraphs: [
            "We work 100% online with clients anywhere, in English, Portuguese and Spanish. Meetings happen by video call, and day-to-day contact is by WhatsApp and email.",
          ],
        },
      ],
    },
    pt: {
      label: "Sobre",
      seoTitle: "Sobre a Mintcode",
      seoDescription:
        "A Mintcode é uma agência digital 100% online de sites, tráfego pago e SEO, com atendimento em português, inglês e espanhol.",
      h1: ["Uma agência digital medida pelo ", "resultado que traz."],
      lead: "A Mintcode cria sites, gerencia tráfego pago e trabalha o SEO de empresas que querem conquistar mais clientes pela internet.",
      sections: [
        {
          title: "O que fazemos",
          paragraphs: [
            "Criamos sites rápidos e pensados para conversão, gerenciamos campanhas no Google Ads e no Meta Ads e melhoramos a forma como as empresas são encontradas nos buscadores e nos assistentes de IA (SEO, AEO e GEO).",
            "Site, mídia e busca trabalham juntos, para você enxergar de onde vem cada cliente.",
          ],
        },
        {
          title: "Como trabalhamos",
          paragraphs: [
            "Atendemos 100% online, clientes de qualquer lugar, em português, inglês e espanhol. As reuniões são por vídeo e o contato do dia a dia é por WhatsApp e e-mail.",
          ],
        },
      ],
    },
    es: {
      label: "Nosotros",
      seoTitle: "Sobre Mintcode",
      seoDescription:
        "Mintcode es una agencia digital 100% online de sitios web, tráfico pago y SEO, con atención en español, portugués e inglés.",
      h1: ["Una agencia digital que se mide por ", "lo que genera."],
      lead: "Mintcode crea sitios web, gestiona tráfico pago y trabaja el SEO de empresas que quieren conseguir más clientes por internet.",
      sections: [
        {
          title: "Qué hacemos",
          paragraphs: [
            "Creamos sitios web rápidos y pensados para convertir, gestionamos campañas en Google Ads y Meta Ads y mejoramos la forma en que las empresas son encontradas en buscadores y asistentes de IA (SEO, AEO y GEO).",
            "Sitio, medios y búsqueda trabajan juntos, para que veas de dónde viene cada cliente.",
          ],
        },
        {
          title: "Cómo trabajamos",
          paragraphs: [
            "Trabajamos 100% online con clientes de cualquier lugar, en español, portugués e inglés. Las reuniones son por videollamada y el contacto del día a día es por WhatsApp y correo.",
          ],
        },
      ],
    },
  },
  terms: {
    en: {
      label: "Terms",
      seoTitle: "Terms of use",
      seoDescription: "Terms for using the mintcode.digital website.",
      h1: ["Terms of ", "use"],
      lead: "These terms cover the use of the mintcode.digital website. Services we provide to clients are governed by the proposal or contract agreed with each client.",
      sections: [
        { title: "Content on this site", paragraphs: ["Articles, guides and other materials are published for general information. They are not a guarantee of any specific result for your business, and they may change without notice."] },
        { title: "Intellectual property", paragraphs: ["The Mintcode brand, this site's design and its original content belong to Mintcode. Client names, logos and websites shown in our portfolio belong to their respective owners. You may quote or link to our content with attribution to Mintcode."] },
        { title: "Information you send us", paragraphs: ["When you fill in a contact form, we receive the details you enter (such as name, company, email, WhatsApp number and message) and use them to answer your request. Email delivery is handled by a third-party provider.", "This site uses Google Tag Manager and Google Analytics to measure visits and interactions."] },
        { title: "External links", paragraphs: ["This site links to third-party websites and services, such as WhatsApp, Instagram and client websites. We do not control them and are not responsible for their content or policies."] },
        { title: "Changes and contact", paragraphs: ["We may update these terms by publishing a new version on this page. Questions can be sent to contato@mintcode.com.br."] },
      ],
    },
    pt: {
      label: "Termos",
      seoTitle: "Termos de uso",
      seoDescription: "Termos de uso do site mintcode.digital.",
      h1: ["Termos de ", "uso"],
      lead: "Estes termos tratam do uso do site mintcode.digital. Os serviços prestados a clientes são regidos pela proposta ou pelo contrato firmado com cada cliente.",
      sections: [
        { title: "Conteúdo do site", paragraphs: ["Artigos, guias e demais materiais são publicados para fins informativos. Eles não garantem um resultado específico para o seu negócio e podem mudar sem aviso."] },
        { title: "Propriedade intelectual", paragraphs: ["A marca Mintcode, o design deste site e o seu conteúdo original pertencem à Mintcode. Nomes, logos e sites de clientes exibidos no portfólio pertencem aos respectivos titulares. Você pode citar ou linkar o nosso conteúdo com atribuição à Mintcode."] },
        { title: "Informações que você nos envia", paragraphs: ["Ao preencher um formulário de contato, recebemos os dados informados (como nome, empresa, e-mail, WhatsApp e mensagem) e os usamos para responder à sua solicitação. O envio dos e-mails é feito por um provedor terceirizado.", "Este site usa Google Tag Manager e Google Analytics para medir visitas e interações."] },
        { title: "Links externos", paragraphs: ["Este site tem links para sites e serviços de terceiros, como WhatsApp, Instagram e sites de clientes. Não os controlamos e não somos responsáveis pelo seu conteúdo ou pelas suas políticas."] },
        { title: "Alterações e contato", paragraphs: ["Podemos atualizar estes termos publicando uma nova versão nesta página. Dúvidas podem ser enviadas para contato@mintcode.com.br."] },
      ],
    },
    es: {
      label: "Términos",
      seoTitle: "Términos de uso",
      seoDescription: "Términos de uso del sitio mintcode.digital.",
      h1: ["Términos de ", "uso"],
      lead: "Estos términos regulan el uso del sitio mintcode.digital. Los servicios prestados a clientes se rigen por la propuesta o el contrato acordado con cada cliente.",
      sections: [
        { title: "Contenido del sitio", paragraphs: ["Los artículos, guías y demás materiales se publican con fines informativos. No garantizan un resultado específico para tu negocio y pueden cambiar sin previo aviso."] },
        { title: "Propiedad intelectual", paragraphs: ["La marca Mintcode, el diseño de este sitio y su contenido original pertenecen a Mintcode. Los nombres, logos y sitios web de clientes que aparecen en el portafolio pertenecen a sus respectivos titulares. Puedes citar o enlazar nuestro contenido con atribución a Mintcode."] },
        { title: "Información que nos envías", paragraphs: ["Cuando completas un formulario de contacto, recibimos los datos que ingresas (como nombre, empresa, correo, WhatsApp y mensaje) y los usamos para responder a tu solicitud. El envío de correos lo gestiona un proveedor externo.", "Este sitio usa Google Tag Manager y Google Analytics para medir visitas e interacciones."] },
        { title: "Enlaces externos", paragraphs: ["Este sitio enlaza a sitios y servicios de terceros, como WhatsApp, Instagram y sitios de clientes. No los controlamos ni somos responsables de su contenido o sus políticas."] },
        { title: "Cambios y contacto", paragraphs: ["Podemos actualizar estos términos publicando una nueva versión en esta página. Las consultas pueden enviarse a contato@mintcode.com.br."] },
      ],
    },
  },
};
