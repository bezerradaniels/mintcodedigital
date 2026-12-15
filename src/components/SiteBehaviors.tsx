"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { isValidLeadEmail } from "@/lib/email";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

type Locale = "en" | "pt" | "es";

interface UiStrings {
  openMenu: string;
  closeMenu: string;
  thanksUrl: string;
  errName: string;
  errEmail: string;
  errWhatsapp: string;
  errServices: string;
  errGeneric: string;
  errSubmit: string;
  sending: string;
  nlInvalidEmail: string;
  nlSuccess: string;
  nlError: string;
  blogSearchEmpty: string;
  academySearchEmpty: string;
  copied: string;
  copyFallback: string;
  progressLabel: (done: number, total: number) => string;
  completed: string;
  markCompleted: string;
  visitSite: string;
  close: string;
  portfolioPagerLabel: string;
  portfolioProjectOf: (index: number, total: number) => string;
}

const UI_STRINGS: Record<Locale, UiStrings> = {
  en: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    thanksUrl: "/en/thank-you",
    errName: "Please enter your name.",
    errEmail: "Please enter a valid email address.",
    errWhatsapp: "Please enter a valid phone/WhatsApp number (8–15 digits, e.g. +1 415 555 0192).",
    errServices: "Please select at least one service.",
    errGeneric: "Please check the highlighted fields.",
    errSubmit: "Unable to send right now. Please try again or reach out via WhatsApp.",
    sending: "Sending...",
    nlInvalidEmail: "Please enter a valid email address.",
    nlSuccess: "Done! You will receive our upcoming insights.",
    nlError: "Unable to subscribe right now. Please try again in a moment.",
    blogSearchEmpty: "No articles found for this search.",
    academySearchEmpty: 'No results. Try another term, such as "CPC" or "SEO".',
    copied: "Copied!",
    copyFallback: "Copy from address bar",
    progressLabel: (done, total) => `${done} of ${total} completed`,
    completed: "Completed",
    markCompleted: "Mark as completed",
    visitSite: "Visit website ↗",
    close: "Close",
    portfolioPagerLabel: "Portfolio projects",
    portfolioProjectOf: (i, total) => `Project ${i} of ${total}`,
  },
  pt: {
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    thanksUrl: "/pt/obrigado",
    errName: "Informe o seu nome.",
    errEmail: "Confira o e-mail informado.",
    errWhatsapp: "Informe um número de WhatsApp válido (8 a 15 dígitos, ex.: +55 11 99999-9999).",
    errServices: "Escolha pelo menos um serviço.",
    errGeneric: "Confira os dados informados.",
    errSubmit: "Não foi possível enviar agora. Tente novamente ou fale conosco pelo WhatsApp.",
    sending: "Enviando...",
    nlInvalidEmail: "Confira o e-mail informado.",
    nlSuccess: "Pronto! Você vai receber as próximas análises.",
    nlError: "Não foi possível assinar agora. Tente novamente em instantes.",
    blogSearchEmpty: "Nenhum artigo encontrado para essa busca.",
    academySearchEmpty: 'Nenhum resultado. Tente outro termo, como "CPC" ou "SEO".',
    copied: "Copiado!",
    copyFallback: "Copie da barra",
    progressLabel: (done, total) => `${done} de ${total} concluídos`,
    completed: "Concluído",
    markCompleted: "Marcar como concluído",
    visitSite: "Visitar site ↗",
    close: "Fechar",
    portfolioPagerLabel: "Projetos do portfólio",
    portfolioProjectOf: (i, total) => `Projeto ${i} de ${total}`,
  },
  es: {
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    thanksUrl: "/es/gracias",
    errName: "Ingresa tu nombre.",
    errEmail: "Verifica el e-mail ingresado.",
    errWhatsapp: "Ingresa un número de WhatsApp válido (8 a 15 dígitos, ej.: +34 612 345 678).",
    errServices: "Selecciona al menos un servicio.",
    errGeneric: "Revisa los datos ingresados.",
    errSubmit: "No fue posible enviar ahora. Intenta de nuevo o escríbenos por WhatsApp.",
    sending: "Enviando...",
    nlInvalidEmail: "Verifica el e-mail ingresado.",
    nlSuccess: "¡Listo! Recibirás los próximos análisis.",
    nlError: "No fue posible suscribirte ahora. Inténtalo nuevamente en unos instantes.",
    blogSearchEmpty: "No se encontraron artículos para esa búsqueda.",
    academySearchEmpty: 'Sin resultados. Prueba con otro término, como "CPC" o "SEO".',
    copied: "¡Copiado!",
    copyFallback: "Copia de la barra",
    progressLabel: (done, total) => `${done} de ${total} completados`,
    completed: "Completado",
    markCompleted: "Marcar como completado",
    visitSite: "Visitar sitio ↗",
    close: "Cerrar",
    portfolioPagerLabel: "Proyectos del portafolio",
    portfolioProjectOf: (i, total) => `Proyecto ${i} de ${total}`,
  },
};

const SECTION_MAP: Record<string, string> = {
  servicios: "servicos",
  services: "servicos",
  portafolio: "portfolio",
  contacto: "contato",
  contact: "contato",
};

function detectLocale(pathname: string): Locale {
  const htmlLang = (document.documentElement.lang || "").trim().toLowerCase().slice(0, 2);
  if (htmlLang === "pt" || htmlLang === "es" || htmlLang === "en") {
    return htmlLang;
  }
  const seg = pathname.split("/").filter(Boolean)[0]?.toLowerCase();
  if (seg === "pt" || seg === "es" || seg === "en") {
    return seg;
  }
  return "en";
}

function sanitizeInternationalPhone(value: string): string {
  const trimmedStart = value.replace(/^\s+/, "");
  const hasPlus = trimmedStart.startsWith("+");
  const cleaned = trimmedStart.replace(/[^\d\s().-]/g, "");
  // Keep at most 15 digits
  let digitCount = 0;
  let result = "";
  for (const ch of cleaned) {
    if (/\d/.test(ch)) {
      if (digitCount >= 15) continue;
      digitCount++;
    }
    result += ch;
  }
  return (hasPlus ? "+" : "") + result;
}

function isValidInternationalPhone(value: string): boolean {
  const trimmed = (value || "").trim();
  if (!trimmed || !/^\+?[\d\s().-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 && !/^(\d)\1+$/.test(digits);
}

const normText = (s: string) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const escHtml = (s: string) =>
  String(s || "").replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] || c,
  );

export function SiteBehaviors() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const lang = detectLocale(pathname || "/");
    const ui = UI_STRINGS[lang];
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
      r.querySelector<T>(s);
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
      Array.from(r.querySelectorAll<T>(s));

    const store = {
      get<T>(k: string, d: T): T {
        try {
          const raw = localStorage.getItem(k);
          return raw ? (JSON.parse(raw) as T) : d;
        } catch {
          return d;
        }
      },
      set(k: string, v: unknown) {
        try {
          localStorage.setItem(k, JSON.stringify(v));
        } catch {
          /* private mode */
        }
      },
    };

    const dl = (window.dataLayer = window.dataLayer || []);
    const track = (event: string, params: Record<string, unknown> = {}) =>
      dl.push({ event, ...params });
    const clean = (s?: string | null) =>
      (s || "").replace(/\s+/g, " ").replace(/[→↗←]/g, "").trim();

    const isHomePath = /^\/(en|pt|es)?\/?$/.test(location.pathname);
    const isContactPath = /^\/(en\/contact|pt\/contato|es\/contacto|contact|contato|contacto)\/?$/i.test(
      location.pathname,
    );
    const isAcademyPath = /^\/(en|pt|es)?\/?academy(\/|$)/i.test(location.pathname);

    const formId = (form?: Element | null) =>
      form?.closest("dialog")
        ? "modal_contato"
        : isHomePath
          ? "home_contato"
          : "pagina_contato";

    const where = (el: Element): string => {
      if (el.closest(".site-header")) return "header";
      if (el.closest(".hero")) return "hero";
      if (el.closest(".cta-band")) return "faixa_cta";
      if (el.closest(".site-footer, .footer-simple")) return "rodape";
      if (el.closest(".form-card")) return "formulario";
      if (el.closest(".channels")) return "canais_contato";
      const secId = el.closest("section[id]")?.id;
      if (secId) return SECTION_MAP[secId] ?? secId;
      return el.closest("main") ? "conteudo" : "pagina";
    };

    const cleanups: (() => void)[] = [];
    const on = <K extends keyof DocumentEventMap>(
      target: EventTarget | null | undefined,
      type: K | string,
      handler: EventListenerOrEventListenerObject,
      options?: boolean | AddEventListenerOptions,
    ) => {
      if (!target) return;
      target.addEventListener(type, handler, options);
      cleanups.push(() => target.removeEventListener(type, handler, options));
    };

    /* ------------------------------------------- Hero: 3-stage mock cycle */
    const mock = $("[data-mock]");
    if (mock && !reducedMotion) {
      const stages: readonly [string, number][] = [
        ["code", 2200],
        ["build", 1800],
        ["done", 4200],
      ];
      let idx = 0;
      let mockTimer: number | undefined;
      const step = () => {
        const [name, ms] = stages[idx];
        if (!document.hidden) {
          (mock as HTMLElement).dataset.stage = name;
          idx = (idx + 1) % stages.length;
        }
        mockTimer = window.setTimeout(step, ms);
      };
      step();
      cleanups.push(() => {
        if (mockTimer !== undefined) window.clearTimeout(mockTimer);
      });
    }

    /* -------------------------------------------------------- Mobile menu */
    let closeNav = () => {};
    const toggle = $<HTMLButtonElement>(".nav-toggle");
    const nav = $("#site-nav");
    if (toggle && nav) {
      const set = (open: boolean, returnFocus = false) => {
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? ui.closeMenu : ui.openMenu);
        nav.classList.toggle("is-open", open);
        document.documentElement.classList.toggle("nav-open", open);
        if (open) {
          $<HTMLElement>("a", nav)?.focus();
        } else if (returnFocus) {
          toggle.focus();
        }
      };
      closeNav = () => set(false);
      set(false);
      on($("[data-nav-scrim]"), "click", () => set(false, true));
      on(toggle, "click", () => set(toggle.getAttribute("aria-expanded") !== "true"));
      on(nav, "click", (e) => {
        if ((e.target as Element | null)?.closest("a")) set(false);
      });
      on(document, "keydown", (e) => {
        if ((e as KeyboardEvent).key === "Escape" && nav.classList.contains("is-open")) {
          set(false, true);
        }
      });
      const mqDesktop = matchMedia("(min-width: 769px)");
      on(mqDesktop, "change", () => set(false));
      cleanups.push(() => set(false));
    }

    /* ------------------------------------------------------ Scroll reveal */
    const reveals = $$("[data-reveal]");
    if (reveals.length && "IntersectionObserver" in window && !reducedMotion) {
      document.documentElement.classList.add("js-reveal");
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting || en.boundingClientRect.top < 0) {
              en.target.classList.add("is-revealed");
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
      );
      reveals.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
          el.classList.add("is-revealed");
        } else {
          io.observe(el);
        }
      });
      cleanups.push(() => io.disconnect());
    }

    /* ----------------------------------- International phone sanitization */
    $$<HTMLInputElement>('input[data-mask="phone"]').forEach((input) => {
      on(input, "input", () => {
        const next = sanitizeInternationalPhone(input.value);
        if (next !== input.value) input.value = next;
        input.removeAttribute("aria-invalid");
      });
    });

    $$(".field--chips").forEach((g) =>
      on(g, "change", () => g.removeAttribute("aria-invalid")),
    );

    /* ------------------------------------------------------- Contact form */
    $$<HTMLFormElement>('form[data-form="contact"]').forEach((form) => {
      const err = $(".form-error", form);
      const submit = $<HTMLButtonElement>('button[type="submit"]', form);
      const submitIn = submit ? $(".btn-in", submit) : null;
      const submitDefaultHtml = submitIn ? submitIn.innerHTML : "";

      let token = "";
      let tokenRequest: Promise<void> | null = null;
      const loadToken = () => {
        tokenRequest ??= fetch(form.dataset.endpoint || "/api/send-lead", {
          cache: "no-store",
        })
          .then((r) => (r.ok ? r.json() : null))
          .then((body: { token?: string } | null) => {
            token = body?.token ?? "";
          })
          .catch(() => {
            token = "";
          })
          .finally(() => {
            tokenRequest = null;
          });
        return tokenRequest;
      };
      void loadToken();

      const showErr = (msg: string) => {
        if (!err) return;
        err.textContent = msg;
        err.hidden = !msg;
      };

      const fieldErrEl = (n: string) =>
        $(`[data-field-error="${n}"]`, form);

      const targetEl = (n: string) =>
        n === "servicos"
          ? form.querySelector<HTMLElement>(".field--chips")
          : (form.elements.namedItem(n) as HTMLElement | null);

      const setFieldError = (n: string, msg: string) => {
        const el = targetEl(n);
        const fe = fieldErrEl(n);
        if (msg) {
          el?.setAttribute("aria-invalid", "true");
          if (fe) {
            fe.textContent = msg;
            fe.hidden = false;
          }
        } else {
          el?.removeAttribute("aria-invalid");
          if (fe) {
            fe.textContent = "";
            fe.hidden = true;
          }
        }
      };

      const validateField = (n: string): string => {
        const fd = new FormData(form);
        if (n === "nome") {
          const v = (fd.get("nome") || "").toString().trim();
          return !v || v.length < 2 ? ui.errName : "";
        }
        if (n === "email") {
          const v = (fd.get("email") || "").toString().trim();
          return !isValidLeadEmail(v) ? ui.errEmail : "";
        }
        if (n === "whatsapp") {
          const v = (fd.get("whatsapp") || "").toString().trim();
          return !isValidInternationalPhone(v) ? ui.errWhatsapp : "";
        }
        if (n === "servicos") {
          return fd.getAll("servicos").length ? "" : ui.errServices;
        }
        return "";
      };

      (["nome", "email", "whatsapp"] as const).forEach((n) => {
        const input = form.elements.namedItem(n) as HTMLElement | null;
        if (!input) return;
        on(input, "blur", () => {
          setFieldError(n, validateField(n));
        });
        on(input, "input", () => {
          if (input.getAttribute("aria-invalid") === "true") {
            const msg = validateField(n);
            if (!msg) setFieldError(n, "");
          }
        });
      });

      const chipsGroup = $(".field--chips", form);
      if (chipsGroup) {
        on(chipsGroup, "change", () => {
          setFieldError("servicos", validateField("servicos"));
        });
      }

      on(
        form,
        "focusin",
        () => track("form_start", { form_id: formId(form) }),
        { once: true },
      );

      on(form, "submit", async (e) => {
        e.preventDefault();
        showErr("");
        const fd = new FormData(form);
        const data: Record<string, unknown> = {
          nome: (fd.get("nome") || "").toString().trim(),
          empresa: (fd.get("empresa") || "").toString().trim(),
          email: (fd.get("email") || "").toString().trim(),
          whatsapp: (fd.get("whatsapp") || "").toString().trim(),
          servicos: fd.getAll("servicos").map(String),
          mensagem: (fd.get("mensagem") || "").toString().trim(),
          website: (fd.get("website") || "").toString(),
          page_url: location.origin + location.pathname,
          lang,
        };
        new URLSearchParams(location.search).forEach((v, k) => {
          if (/^utm_(source|medium|campaign|term|content)$/.test(k)) data[k] = v;
        });

        const servicosList = data.servicos as string[];
        const required = ["nome", "email", "whatsapp", "servicos"] as const;
        const bad: string[] = [];
        required.forEach((n) => {
          const msg = validateField(n);
          setFieldError(n, msg);
          if (msg) bad.push(n);
        });

        if (bad.length) {
          const firstFocus =
            bad[0] === "servicos"
              ? form.querySelector<HTMLElement>('input[name="servicos"]')
              : (form.elements.namedItem(bad[0]) as HTMLElement | null);
          firstFocus?.focus();
          showErr(ui.errGeneric);
          track("form_error", { form_id: formId(form), error_field: bad[0] });
          return;
        }

        const endpoint = form.dataset.endpoint || "/api/send-lead";
        if (submit) submit.disabled = true;
        if (submitIn) submitIn.textContent = ui.sending;

        try {
          const r = await fetch(endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({ ...data, token }),
          });
          if (r.status === 409 || !token) void loadToken();
          if (!r.ok) {
            let serverMsg = "";
            try {
              const body = (await r.json()) as { message?: string };
              if (typeof body?.message === "string") serverMsg = body.message;
            } catch {
              /* ignore non-JSON error body */
            }
            throw new Error(serverMsg || String(r.status));
          }
        } catch (errObj) {
          const msg =
            errObj instanceof Error &&
            errObj.message &&
            !/^\d+$/.test(errObj.message) &&
            errObj.message !== "Failed to fetch"
              ? errObj.message
              : ui.errSubmit;
          showErr(msg);
          track("form_error", { form_id: formId(form), error_field: "envio" });
          if (submit) submit.disabled = false;
          if (submitIn) submitIn.innerHTML = submitDefaultHtml;
          return;
        }

        void loadToken();
        if (submit) submit.disabled = false;
        if (submitIn) submitIn.innerHTML = submitDefaultHtml;
        track("generate_lead", {
          form_id: formId(form),
          lead_method: "formulario",
          service_interest: servicosList.join(", "),
        });
        form.reset();
        const parentModal = form.closest("dialog") as HTMLDialogElement | null;
        if (parentModal?.open) {
          parentModal.close();
          document.documentElement.classList.remove("modal-open");
        }
        const thanksUrl = form.dataset.thanksUrl || ui.thanksUrl;
        router.push(thanksUrl);
      });
    });

    /* ---------------------------------------------------- Newsletter form */
    $$<HTMLFormElement>('form[data-form="newsletter"]').forEach((form) => {
      const note = $(".form-note", form);
      on(form, "submit", async (e) => {
        e.preventDefault();
        const emailInput = form.elements.namedItem("email") as HTMLInputElement | null;
        const email = emailInput?.value.trim() ?? "";
        if (!/^\S+@\S+\.\S+$/.test(email)) {
          if (note) {
            note.textContent = ui.nlInvalidEmail;
            note.hidden = false;
          }
          return;
        }
        try {
          const r = await fetch(form.dataset.endpoint || "", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({ email, lang }),
          });
          if (!r.ok) throw new Error();
          form.reset();
          track("newsletter_signup", { form_id: "blog_newsletter" });
          if (note) note.textContent = ui.nlSuccess;
        } catch {
          if (note) note.textContent = ui.nlError;
        }
        if (note) note.hidden = false;
      });
    });

    /* --------------------------------------------- Reading progress bar */
    const readBar = $<HTMLElement>("[data-read-progress]");
    if (
      readBar &&
      !CSS.supports("animation-timeline", "scroll()") &&
      !reducedMotion
    ) {
      const updateReadBar = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        readBar.style.transform = `scaleX(${pct})`;
      };
      on(window, "scroll", updateReadBar, { passive: true });
      updateReadBar();
    }

    /* ------------------------------------------------ Blog instant search */
    const blogSearch = $("[data-blog-search]");
    if (blogSearch) {
      const input = $<HTMLInputElement>("input", blogSearch);
      const list = $(".search-results", blogSearch);
      const form = $<HTMLFormElement>("form", blogSearch);

      interface BlogIndexItem {
        t: string;
        s?: string;
        u?: string;
        e?: string;
        c?: string;
        r?: string;
        g?: string[];
      }

      let idx: BlogIndexItem[] | null = null;
      const inlineScript = $("#blog-index");
      if (inlineScript?.textContent) {
        try {
          idx = JSON.parse(inlineScript.textContent) as BlogIndexItem[];
        } catch {
          idx = null;
        }
      }

      // Fallback: build index directly from rendered .post-card elements on the page
      if (!idx) {
        const renderedCards = $$(".post-card");
        if (renderedCards.length) {
          idx = renderedCards
            .map((card) => {
              const a = $<HTMLAnchorElement>("a", card);
              const title = $("h3", card)?.textContent?.trim() || "";
              const excerpt = $(".post-card-excerpt", card)?.textContent?.trim() || "";
              const cat = $(".post-cat, .tag", card)?.textContent?.trim() || "";
              const href = a?.getAttribute("href") || "";
              return { t: title, u: href, e: excerpt, c: cat };
            })
            .filter((item) => item.t && item.u);
        }
      }

      const showResults = (q: string) => {
        if (!list) return;
        const n = normText(q.trim());
        if (!n || !idx) {
          list.hidden = true;
          list.innerHTML = "";
          return;
        }
        const hits = idx
          .map((p) => {
            const title = normText(p.t);
            const meta = normText(`${p.e || ""} ${p.c || ""} ${p.r || ""} ${(p.g || []).join(" ")}`);
            const score = title.includes(n) ? 3 : meta.includes(n) ? 1 : 0;
            return { p, score };
          })
          .filter((x) => x.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 6);

        list.innerHTML = hits.length
          ? hits
              .map((x) => {
                const href = x.p.u || `/${lang}/blog/${escHtml(x.p.s || "")}`;
                return `<a href="${escHtml(href)}" role="option"><b>${escHtml(x.p.t)}</b><small>${escHtml(x.p.c || "")}${x.p.r ? ` · ${escHtml(x.p.r)}` : ""}</small></a>`;
              })
              .join("")
          : `<div class="search-empty">${escHtml(ui.blogSearchEmpty)}</div>`;
        list.hidden = false;
      };

      on(input, "input", () => showResults(input?.value || ""));
      on(form, "submit", (e) => {
        e.preventDefault();
        const first = list ? $<HTMLAnchorElement>("a", list) : null;
        if (first) location.href = first.href;
      });
      on(document, "click", (e) => {
        if (list && !blogSearch.contains(e.target as Node)) list.hidden = true;
      });
      on(input, "keydown", (e) => {
        if ((e as KeyboardEvent).key === "Escape" && list) list.hidden = true;
      });
    }

    /* ----------------------------------------- Blog: filter + pagination */
    const grid = $("[data-post-grid]");
    if (grid) {
      const size = Number((grid as HTMLElement).dataset.pageSize) || 6;
      const cards = $$<HTMLElement>(".post-card", grid);
      const chips = $$<HTMLElement>("[data-filter]");
      const more = $<HTMLElement>("[data-more]");
      const empty = $<HTMLElement>("[data-empty]");
      let filter = "all";
      let shown = size;

      const render = () => {
        const match = cards.filter(
          (c) => filter === "all" || c.dataset.category === filter,
        );
        cards.forEach((c) => (c.hidden = true));
        match.slice(0, shown).forEach((c) => (c.hidden = false));
        if (more) more.hidden = match.length <= shown;
        if (empty) empty.hidden = match.length > 0;
      };

      chips.forEach((chip) =>
        on(chip, "click", () => {
          filter = chip.dataset.filter || "all";
          shown = size;
          chips.forEach((c) => {
            const onChip = c === chip;
            c.classList.toggle("is-active", onChip);
            c.setAttribute("aria-pressed", String(onChip));
          });
          const url = new URL(location.href);
          if (filter === "all") {
            url.searchParams.delete("categoria");
            url.searchParams.delete("category");
          } else {
            url.searchParams.set("category", filter);
            url.searchParams.delete("categoria");
          }
          history.replaceState(null, "", url);
          render();
        }),
      );
      on(more, "click", () => {
        shown += size;
        render();
      });
      const sp = new URL(location.href).searchParams;
      const initial = sp.get("category") || sp.get("categoria");
      const target = chips.find((c) => c.dataset.filter === initial);
      if (target) target.click();
      else render();
    }

    /* ------------------------------------------------- Glossary search */
    const glossarySearch = $("[data-glossary-search]");
    if (glossarySearch) {
      const input = $<HTMLInputElement>("input", glossarySearch);
      const groups = $$<HTMLElement>(".az-group");
      const empty = $<HTMLElement>("[data-glossary-empty]");
      const filterGlossary = () => {
        const q = normText((input?.value || "").trim());
        let visibleCount = 0;
        groups.forEach((group) => {
          const terms = $$<HTMLElement>(".az-term", group);
          let groupVisible = 0;
          terms.forEach((term) => {
            const hay = normText(term.textContent || "");
            const show = !q || hay.includes(q);
            term.hidden = !show;
            if (show) {
              groupVisible++;
              visibleCount++;
            }
          });
          group.hidden = groupVisible === 0;
        });
        if (empty) empty.hidden = visibleCount > 0;
      };
      on(input, "input", filterGlossary);
    }

    /* -------------------------------------------------- TOC active item */
    const tocLinks = $$<HTMLAnchorElement>(".toc a");
    if (tocLinks.length && "IntersectionObserver" in window) {
      const map = new Map(
        tocLinks.map((a) => [(a.getAttribute("href") || "").slice(1), a]),
      );
      const heads = [...map.keys()]
        .map((id) => document.getElementById(id))
        .filter((h): h is HTMLElement => Boolean(h));
      const visible = new Set<string>();
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) =>
            en.isIntersecting
              ? visible.add(en.target.id)
              : visible.delete(en.target.id),
          );
          const current = heads.find((h) => visible.has(h.id)) ?? null;
          if (current) {
            tocLinks.forEach((a) =>
              a.classList.toggle("is-active", a === map.get(current.id)),
            );
          }
        },
        { rootMargin: "-96px 0px -60% 0px" },
      );
      heads.forEach((h) => io.observe(h));
      tocLinks[0]?.classList.add("is-active");
      cleanups.push(() => io.disconnect());
    }

    /* ------------------------------------------------- Copy link (share) */
    $$<HTMLElement>("[data-copy]").forEach((b) =>
      on(b, "click", async () => {
        const label = b.textContent;
        try {
          await navigator.clipboard.writeText(b.dataset.copy || location.href);
          b.textContent = ui.copied;
        } catch {
          b.textContent = ui.copyFallback;
        }
        window.setTimeout(() => {
          b.textContent = label;
        }, 1800);
      }),
    );

    /* ----------------------------------------- Academy: track progress */
    const KEY = "mintcode-academy-done";
    const box = $(".side-trilha");
    const doneBtn = $<HTMLElement>("[data-done]");
    if (box) {
      const render = () => {
        const done = new Set(store.get<string[]>(KEY, []));
        const items = $$<HTMLElement>("li[data-key]", box);
        let n = 0;
        items.forEach((li) => {
          const d = done.has(li.dataset.key || "");
          li.classList.toggle("is-done", d);
          if (d) n++;
        });
        const pct = items.length ? Math.round((n / items.length) * 100) : 0;
        const bar = $<HTMLElement>(".progress-bar", box);
        if (bar) bar.style.width = `${pct}%`;
        $(".progress", box)?.setAttribute("aria-valuenow", String(n));
        const lbl = $("[data-progress-label]", box);
        if (lbl) lbl.textContent = ui.progressLabel(n, items.length);
        if (doneBtn) {
          const onDone = done.has(doneBtn.dataset.done || "");
          doneBtn.setAttribute("aria-pressed", String(onDone));
          doneBtn.textContent = onDone ? ui.completed : ui.markCompleted;
        }
      };
      on(doneBtn, "click", () => {
        const done = new Set(store.get<string[]>(KEY, []));
        const k = doneBtn?.dataset.done || "";
        if (done.has(k)) done.delete(k);
        else done.add(k);
        store.set(KEY, [...done]);
        render();
      });
      render();
    }

    /* --------------------------------------------------- Academy search */
    const search = $("[data-search]");
    if (search) {
      const input = $<HTMLInputElement>("input", search);
      const list = $<HTMLElement>(".search-results", search);
      const form = $<HTMLFormElement>("form", search);
      let data: { t: string; k: string; u: string; d: string }[] = [];
      try {
        data = JSON.parse($("#academy-index")?.textContent || "[]");
      } catch {
        /* no index */
      }
      let results: typeof data = [];
      let active = -1;

      const find = (q: string) => {
        const n = normText(q.trim());
        if (!n) return [];
        return data
          .map((d) => {
            const t = normText(d.t);
            const score =
              t === n
                ? 4
                : t.startsWith(n)
                  ? 3
                  : t.includes(n)
                    ? 2
                    : normText(d.d).includes(n)
                      ? 1
                      : 0;
            return { d, score };
          })
          .filter((x) => x.score)
          .sort((a, b) => b.score - a.score)
          .map((x) => x.d)
          .filter((d, i, all) => all.findIndex((o) => o.u === d.u) === i)
          .slice(0, 6);
      };

      const paint = () => {
        if (!input || !list) return;
        const q = input.value;
        results = find(q);
        active = -1;
        if (!q.trim()) {
          list.hidden = true;
          input.setAttribute("aria-expanded", "false");
          return;
        }
        list.innerHTML = results.length
          ? results
              .map(
                (r, i) =>
                  `<li role="option"><a href="${escHtml(r.u)}" data-i="${i}"><small>${escHtml(r.k)}</small><b>${escHtml(r.t)}</b><span>${escHtml(r.d)}</span></a></li>`,
              )
              .join("")
          : `<li class="none">${escHtml(ui.academySearchEmpty)}</li>`;
        list.hidden = false;
        input.setAttribute("aria-expanded", "true");
      };

      const mark = () => {
        if (!list) return;
        $$("a", list).forEach((a, i) =>
          a.setAttribute("aria-selected", String(i === active)),
        );
      };

      on(input, "input", paint);
      on(input, "keydown", (e) => {
        const ke = e as KeyboardEvent;
        if (ke.key === "ArrowDown" && results.length) {
          ke.preventDefault();
          active = (active + 1) % results.length;
          mark();
        } else if (ke.key === "ArrowUp" && results.length) {
          ke.preventDefault();
          active = (active - 1 + results.length) % results.length;
          mark();
        } else if (ke.key === "Escape" && list && input) {
          list.hidden = true;
          input.setAttribute("aria-expanded", "false");
        }
      });
      on(form, "submit", (e) => {
        e.preventDefault();
        if (!results.length) paint();
        const pick = results[active >= 0 ? active : 0];
        track("search", {
          search_term: (input?.value || "").trim(),
          result_count: results.length,
        });
        if (pick) location.href = pick.u;
      });
      on(document, "click", (e) => {
        if (!search.contains(e.target as Node) && list && input) {
          list.hidden = true;
          input.setAttribute("aria-expanded", "false");
        }
      });
      $$<HTMLElement>("[data-term]").forEach((b) =>
        on(b, "click", () => {
          if (!input) return;
          input.value = b.dataset.term || "";
          input.focus();
          paint();
        }),
      );
    }

    /* ---------------------------------------- Shared dialog sheet helper */
    const mobile = matchMedia("(max-width: 768px)");
    const createSheet = (dialog: HTMLDialogElement, closeOnDesktopResize: boolean) => {
      const root = document.documentElement;
      let closeTimer: number | undefined;

      const open = () => {
        closeNav();
        dialog.classList.remove("is-closing");
        if (!dialog.open) dialog.showModal();
        root.classList.add("modal-open");
        dialog.scrollTop = 0;
      };

      const close = () => {
        if (!dialog.open || dialog.classList.contains("is-closing")) return;
        dialog.classList.add("is-closing");
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          if (closeTimer !== undefined) window.clearTimeout(closeTimer);
          dialog.classList.remove("is-closing");
          if (dialog.open) dialog.close();
          root.classList.remove("modal-open");
        };
        dialog.addEventListener("animationend", finish, { once: true });
        closeTimer = window.setTimeout(finish, 400);
      };

      on($("[data-modal-close]", dialog), "click", close);
      on(dialog, "click", (e) => {
        if (e.target === dialog) close();
      });
      on(dialog, "cancel", (e) => {
        e.preventDefault();
        close();
      });
      if (closeOnDesktopResize) {
        on(mobile, "change", () => {
          if (!mobile.matches && dialog.open) {
            dialog.close();
            root.classList.remove("modal-open");
          }
        });
      }
      cleanups.push(() => {
        if (closeTimer !== undefined) window.clearTimeout(closeTimer);
        if (dialog.open) dialog.close();
        root.classList.remove("modal-open");
      });
      return { open, close };
    };

    /* ---------------------------------------------------- Contact modal */
    const modal = $<HTMLDialogElement>("#contact-modal");
    if (modal && typeof modal.showModal === "function") {
      const { open } = createSheet(modal, true);
      on(document, "click", (e) => {
        const trigger = (e.target as Element | null)?.closest("[data-open-modal]");
        if (trigger) {
          e.preventDefault();
          open();
          return;
        }
        const a = (e.target as Element | null)?.closest("a");
        if (!a || !mobile.matches || isContactPath) return;
        const href = a.getAttribute("href") || "";
        if (
          !a.matches(".btn, .nav-cta") ||
          !/^(\/(en\/contact|pt\/contato|es\/contacto|contact|contato|contacto)\/?|#(contato|contacto|contact))$/.test(
            href,
          )
        ) {
          return;
        }
        e.preventDefault();
        open();
      });
    }

    /* ----------------------------------------- Portfolio zoom lightbox */
    const zoomButtons = $$<HTMLElement>("[data-pf-zoom], .pf-zoom");
    if (zoomButtons.length && typeof HTMLDialogElement === "function") {
      const lightbox = document.createElement("dialog");
      lightbox.className = "modal pf-modal pf-lightbox";
      lightbox.setAttribute("aria-labelledby", "pf-modal-title");
      lightbox.innerHTML = `<div class="pf-modal-head"><h3 id="pf-modal-title"></h3><a target="_blank" rel="noopener">${escHtml(ui.visitSite)}</a><button class="modal-close" type="button" data-modal-close aria-label="${escHtml(ui.close)}">&times;</button></div><img alt="">`;
      document.body.append(lightbox);
      const { open } = createSheet(lightbox, false);

      zoomButtons.forEach((button) => {
        const show = (e: Event) => {
          e.preventDefault();
          e.stopPropagation();
          const { name = "", img = "", alt = "", url = "" } = button.dataset;
          const titleEl = $("h3", lightbox);
          const linkEl = $<HTMLAnchorElement>("a", lightbox);
          const imgEl = $<HTMLImageElement>("img", lightbox);
          if (titleEl) titleEl.textContent = name;
          if (linkEl) {
            if (url) {
              linkEl.href = /^https?:\/\//i.test(url) ? url : `https://${url}`;
              linkEl.hidden = false;
            } else {
              linkEl.hidden = true;
            }
          }
          if (imgEl) {
            imgEl.src = img;
            imgEl.alt = alt || name;
          }
          open();
        };
        on(button, "click", show);
        const frame = button.parentElement ? $(".pf-frame", button.parentElement) : null;
        if (frame) {
          on(frame, "click", show);
        }
      });

      cleanups.push(() => {
        if (lightbox.open) lightbox.close();
        lightbox.remove();
      });
    }

    /* -------------------------------------- WhatsApp online badge swap */
    const onlineSwaps = $$("[data-online]");
    if (onlineSwaps.length) {
      const hourFmt = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Sao_Paulo",
        hour: "numeric",
        hourCycle: "h23",
      });
      const tick = () => {
        const h = Number(hourFmt.format(new Date()));
        const isOnline = (h >= 8 && h < 12) || (h >= 14 && h < 20);
        onlineSwaps.forEach((el) => el.classList.toggle("is-online", isOnline));
      };
      tick();
      const onlineTimer = window.setInterval(tick, 60_000);
      cleanups.push(() => window.clearInterval(onlineTimer));
    }

    /* ----------------------------------- Portfolio mobile carousel dots */
    $$<HTMLElement>(".pf-showcase, .mockups").forEach((trackEl) => {
      const items = Array.from(trackEl.children) as HTMLElement[];
      if (items.length < 2) return;
      const pager = document.createElement("div");
      pager.className = "pf-pager";
      pager.setAttribute("aria-label", ui.portfolioPagerLabel);
      const dots = items.map((item, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", ui.portfolioProjectOf(i + 1, items.length));
        on(b, "click", () =>
          trackEl.scrollTo({
            left: item.offsetLeft - items[0].offsetLeft,
            behavior: "smooth",
          }),
        );
        pager.append(b);
        return b;
      });
      let raf = 0;
      const sync = () => {
        raf = 0;
        const step = items[1].offsetLeft - items[0].offsetLeft || 1;
        const at = Math.min(items.length - 1, Math.round(trackEl.scrollLeft / step));
        dots.forEach((d, i) => d.setAttribute("aria-current", String(i === at)));
      };
      on(
        trackEl,
        "scroll",
        () => {
          raf ||= requestAnimationFrame(sync);
        },
        { passive: true },
      );
      trackEl.after(pager);
      sync();
      cleanups.push(() => {
        if (raf) cancelAnimationFrame(raf);
        pager.remove();
      });
    });

    /* ------------------------------------------- Click tracking (GTM) */
    on(document, "click", (e) => {
      const me = e as MouseEvent;
      if (!me.isTrusted) return;
      const el = (me.target as Element | null)?.closest("a, button");
      if (!el) return;
      const text = clean(el.textContent);
      const href = el.getAttribute("href") || "";
      const place = where(el);

      if (el.matches("a")) {
        const anchor = el as HTMLAnchorElement;
        if (el.closest(".share")) {
          return track("share", {
            method: text,
            content_type: isAcademyPath ? "academy" : "blog",
            item_id: location.pathname,
          });
        }
        if (/^https:\/\/wa\.me\//.test(href))
          return track("whatsapp_click", { link_location: place, link_text: text });
        if (href.startsWith("mailto:"))
          return track("email_click", { link_location: place });
        if (/instagram\.com/.test(href))
          return track("instagram_click", { link_location: place });
        if (el.matches(".pf-item a, .project-info a, .mockups a, .pf-modal a, .pf-lightbox a")) {
          const card = el.closest(".pf-item, .project-info, .mockups li, .pf-modal, .pf-lightbox");
          return track("portfolio_visit", {
            project_name: clean($("h3", card ?? undefined)?.textContent),
            project_url: anchor.hostname,
            link_location: place,
          });
        }
        if (el.matches(".card-g--service .card-link, .service-go")) {
          const card = el.closest(".card-g--service, .service-row");
          return track("service_click", {
            service_name: clean($("h3, h2", card ?? undefined)?.textContent),
            link_location: place,
          });
        }
        if (el.closest(".pager")) {
          return track("academy_nav", {
            direction: el.matches(".pager-prev") ? "anterior" : "proximo",
            destination: href,
          });
        }
        if (el.matches(".card-g--trilha .card-link, .trilha-dark .card-link")) {
          const card = el.closest(".card-g--trilha, .trilha-dark");
          return track("trilha_click", {
            trilha_name: clean($("h3", card ?? undefined)?.textContent),
          });
        }
        if (el.matches(".search-results a")) {
          return track("search_result_click", {
            search_term: ($<HTMLInputElement>("#academy-q")?.value || "").trim(),
            result_title: clean($("b", el)?.textContent),
          });
        }
        if (el.matches(".btn, .btn-ghost, .nav-cta")) {
          return track("cta_click", {
            cta_text: text,
            cta_location: place,
            cta_style: el.matches(".btn, .nav-cta") ? "primario" : "secundario",
            cta_destination: href,
          });
        }
        return;
      }

      if (el.matches("[data-filter]"))
        return track("blog_filter", {
          filter_category: (el as HTMLElement).dataset.filter,
        });
      if (el.matches("[data-more]")) return track("blog_load_more");
      if (el.matches("[data-copy]"))
        return track("share", {
          method: "link",
          content_type: isAcademyPath ? "academy" : "blog",
          item_id: location.pathname,
        });
      if (el.matches("[data-done]") && el.getAttribute("aria-pressed") === "true") {
        const doneVal = (el as HTMLElement).dataset.done || "";
        const [trilha] = doneVal.split("/");
        return track("academy_complete", { item_id: doneVal, trilha });
      }
      if (el.matches(".nav-toggle"))
        return track("menu_toggle", {
          menu_state: el.getAttribute("aria-expanded") === "true" ? "aberto" : "fechado",
        });
    });

    // FAQ open tracking (only after user interaction)
    let interacted = false;
    (["pointerdown", "keydown"] as const).forEach((t) =>
      on(window, t, () => (interacted = true), { once: true, capture: true }),
    );
    on(
      document,
      "toggle",
      (e) => {
        const d = e.target as HTMLDetailsElement | null;
        if (interacted && d?.matches?.(".faq-item") && d.open) {
          track("faq_open", {
            faq_question: clean($("summary span", d)?.textContent),
          });
        }
      },
      true,
    );

    /* ------------------------------------------ Scroll depth tracking */
    const scrollMilestones = [25, 50, 75, 90];
    const firedScroll = new Set<number>();
    const checkScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const pct = Math.min(100, Math.round((window.scrollY / max) * 100));
      for (const m of scrollMilestones) {
        if (pct >= m && !firedScroll.has(m)) {
          firedScroll.add(m);
          track("scroll_depth", {
            percent_scrolled: m,
            page_path: location.pathname,
          });
        }
      }
    };
    on(window, "scroll", checkScroll, { passive: true });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [pathname, router]);

  return null;
}
