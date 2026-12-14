import { site, getSiteContent } from "@/content/site";
import { type Locale, thanksPath } from "./i18n";
import { btn } from "./components";
import { esc } from "./util";

const ENDPOINT = site.forms.contactEndpoint;

const serviceChips = (lang: Locale): string => {
  const { forms } = getSiteContent(lang).ui;
  return `<fieldset class="field field--chips"><legend>${esc(forms.servicesLegend)} <span class="req" aria-hidden="true">*</span></legend><p class="field-hint">${esc(forms.servicesHint)}</p><div class="chips">${forms.serviceOptions
    .map(
      (l) =>
        `<label class="chip-toggle"><input type="checkbox" name="servicos" value="${esc(l)}"><span>${esc(l)}</span></label>`,
    )
    .join("")}</div><span class="field-error" data-field-error="servicos" hidden></span></fieldset>`;
};

const honeypot = (lang: Locale): string => {
  const { forms } = getSiteContent(lang).ui;
  return `<div class="hp" aria-hidden="true" style="position:absolute;left:-10000px;top:auto;width:1px;height:1px;overflow:hidden"><label>${esc(forms.honeypotLabel)}<input name="website" tabindex="-1" autocomplete="off"></label></div>`;
};

const waField = (lang: Locale): string => {
  const { forms } = getSiteContent(lang).ui;
  return `<label class="field"><span>${esc(forms.whatsappLabel)} <span class="req" aria-hidden="true">*</span></span>
  <input name="whatsapp" type="tel" inputmode="tel" autocomplete="tel" maxlength="22" required placeholder="${esc(forms.whatsappPlaceholder)}" data-mask="phone">
  <span class="field-error" data-field-error="whatsapp" hidden></span>
</label>`;
};

const formAttrs = (lang: Locale): string =>
  `data-form="contact" data-endpoint="${esc(ENDPOINT)}" data-wa="${esc(site.contact.whatsappNumber)}" data-thanks-url="${esc(thanksPath(lang))}"`;

/** Home contact section & mobile modal form. */
export const homeForm = (lang: Locale = "en"): string => {
  const { forms } = getSiteContent(lang).ui;
  return `<div class="form-card" data-form-wrap>
<form class="form" ${formAttrs(lang)} novalidate>
  <input type="hidden" name="lang" value="${esc(lang)}">
  ${honeypot(lang)}
  <label class="field"><span>${esc(forms.nameLabel)} <span class="req" aria-hidden="true">*</span></span><input name="nome" required autocomplete="name" placeholder="${esc(forms.namePlaceholder)}"><span class="field-error" data-field-error="nome" hidden></span></label>
  <label class="field"><span>${esc(forms.emailLabel)} <span class="req" aria-hidden="true">*</span></span><input name="email" type="email" required autocomplete="email" placeholder="${esc(forms.emailPlaceholder)}"><span class="field-error" data-field-error="email" hidden></span></label>
  ${waField(lang)}
  ${serviceChips(lang)}
  ${btn({ lang, type: "submit", label: forms.submitLabel, block: true })}
  <p class="form-note">${esc(forms.homeNote)}</p>
  <p class="form-error" role="alert" hidden></p>
</form>
</div>`;
};

/** Full contact page form. */
export const contactForm = (lang: Locale = "en"): string => {
  const { forms } = getSiteContent(lang).ui;
  return `<div class="form-card" data-form-wrap>
<form class="form" ${formAttrs(lang)} novalidate>
  <h2>${esc(forms.contactFormTitle)}</h2>
  <input type="hidden" name="lang" value="${esc(lang)}">
  ${honeypot(lang)}
  <label class="field"><span>${esc(forms.nameLabel)} <span class="req" aria-hidden="true">*</span></span><input name="nome" required autocomplete="name" placeholder="${esc(forms.namePlaceholder)}"><span class="field-error" data-field-error="nome" hidden></span></label>
  <label class="field">${esc(forms.companyLabel)}<input name="empresa" autocomplete="organization" placeholder="${esc(forms.companyPlaceholder)}"></label>
  <div class="field-row">
    <label class="field"><span>${esc(forms.emailLabel)} <span class="req" aria-hidden="true">*</span></span><input name="email" type="email" required autocomplete="email" placeholder="${esc(forms.emailPlaceholder)}"><span class="field-error" data-field-error="email" hidden></span></label>
    ${waField(lang)}
  </div>
  ${serviceChips(lang)}
  <label class="field">${esc(forms.messageLabel)}<textarea name="mensagem" rows="4" placeholder="${esc(forms.messagePlaceholder)}"></textarea></label>
  ${btn({ lang, type: "submit", label: forms.submitLabel, block: true })}
  <p class="form-note">${esc(forms.contactNote)}</p>
  <p class="form-error" role="alert" hidden></p>
</form>
</div>`;
};

/** Mobile contact modal. */
export const contactModal = (lang: Locale = "en"): string => {
  const { forms } = getSiteContent(lang).ui;
  return `<dialog class="modal" id="contact-modal" aria-labelledby="modal-title">
  <div class="modal-in">
    <button class="modal-close" type="button" data-modal-close aria-label="${esc(forms.modalCloseAria)}">&times;</button>
    <h2 id="modal-title">${esc(forms.modalTitle)}</h2>
    <p class="modal-sub">${esc(forms.modalSub)}</p>
    ${homeForm(lang)}
  </div>
</dialog>`;
};

/** Blog newsletter form (rendered only if `forms.newsletterEndpoint` is configured). */
export const newsletter = (lang: Locale = "en"): string => {
  if (!site.forms.newsletterEndpoint) return "";
  const copy =
    lang === "pt"
      ? {
          title: "Receba as análises por e-mail.",
          sub: "Um resumo por semana, sem spam.",
          label: "Seu e-mail",
          placeholder: "voce@empresa.com",
          cta: "Assinar",
        }
      : lang === "es"
        ? {
            title: "Recibe los análisis por e-mail.",
            sub: "Un resumen por semana, sin spam.",
            label: "Tu e-mail",
            placeholder: "tu@empresa.com",
            cta: "Suscribirme",
          }
        : {
            title: "Get insights by email.",
            sub: "One concise digest per week, zero spam.",
            label: "Your email",
            placeholder: "you@company.com",
            cta: "Subscribe",
          };

  return `<section class="newsletter" aria-labelledby="nl-title">
  <div><h2 id="nl-title">${esc(copy.title)}</h2><p>${esc(copy.sub)}</p></div>
  <form class="nl-form" data-form="newsletter" data-endpoint="${esc(site.forms.newsletterEndpoint)}" novalidate>
    <label class="sr-only" for="nl-email">${esc(copy.label)}</label>
    <input id="nl-email" name="email" type="email" required autocomplete="email" placeholder="${esc(copy.placeholder)}">
    ${btn({ lang, type: "submit", label: copy.cta })}
    <p class="form-note" role="status" hidden></p>
  </form>
</section>`;
};
