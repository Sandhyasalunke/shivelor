/* =====================================================================
   SHIVELOR — website script
   ---------------------------------------------------------------------
   This file builds every page from your two content files:
     content/site-settings.js   (contact details + text)
     content/catalogue.js       (collections + artworks)
   You should not need to edit this file to update your website.
   ===================================================================== */
(function () {
  "use strict";

  const S = window.SHIVELOR_SETTINGS;
  const RAW = window.SHIVELOR_CATALOGUE;
  const PAGE = document.body.dataset.page || "home";
  const IS_LOCAL =
    location.protocol === "file:" ||
    ["localhost", "127.0.0.1", "0.0.0.0", "[::1]", ""].includes(location.hostname);
  const main = document.getElementById("main");

  if (!S || !Array.isArray(RAW)) {
    showLoadError();
    return;
  }

  /* ------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Read a value from the settings file without crashing if it is missing
  function t(path, fallback = "") {
    const value = path.split(".").reduce((obj, key) => (obj == null ? undefined : obj[key]), S);
    return value == null ? fallback : value;
  }

  const esc = (v) =>
    String(v == null ? "" : v).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  const fill = (tpl, vars) =>
    String(tpl || "").replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
  const slug = (s) =>
    String(s || "")
      .toLowerCase()
      .trim()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  /* ------------------------------------------------------------------
     Catalogue: tidy up the data from content/catalogue.js
     ------------------------------------------------------------------ */
  const CATS = RAW.filter((c) => c && !c.hidden && (c.id || c.name)).map((c) => {
    const id = slug(c.id || c.name);
    const folder = "images/collections/" + id + "/";
    // "photo.jpg" -> images/collections/<id>/photo.jpg ; full paths are kept as they are
    const resolve = (file) => {
      file = String(file || "").trim();
      if (!file) return "";
      return /[\/\\]/.test(file) || /^https?:/i.test(file) ? file.replace(/\\/g, "/") : folder + file;
    };
    const artworks = (Array.isArray(c.artworks) ? c.artworks : [])
      .filter((a) => a && (a.image || a.title))
      .map((a) => ({
        title: a.title || "Untitled",
        description: a.description || "",
        details: a.details || "",
        image: resolve(a.image),
      }));
    return {
      id,
      name: c.name || id,
      tag: c.tag || "",
      description: c.description || "",
      cover: resolve(c.cover),
      coverFocus: c.coverFocus || "",
      comingSoon: !!c.comingSoon,
      artworks,
      folder,
    };
  });
  const colHref = (c) => "collection.html?id=" + encodeURIComponent(c.id);

  /* ------------------------------------------------------------------
     Contact links (WhatsApp + email)
     ------------------------------------------------------------------ */
  function waNumber() {
    let d = String(t("contact.whatsapp")).replace(/\D/g, "").replace(/^0+/, "");
    if (d.length === 10) d = "91" + d; // 10-digit Indian mobile without country code
    return d.length >= 8 ? d : "";
  }
  const emailAddr = () => String(t("contact.email")).trim();
  const instagram = () => String(t("contact.instagram")).trim().replace(/^@/, "");
  const message = (key, vars = {}) => fill(t("messages." + key), Object.assign({ collection: "", artwork: "" }, vars));

  // Returns the attributes for a WhatsApp link (or a link to the contact page if no number yet)
  function waAttrs(text) {
    const n = waNumber();
    if (!n) return 'href="contact.html"';
    return `href="https://wa.me/${n}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener"`;
  }
  function mailAttrs(subject, body) {
    const e = emailAddr();
    if (!e) return 'href="contact.html"';
    return `href="mailto:${esc(e)}?subject=${encodeURIComponent(subject)}&amp;body=${encodeURIComponent(body)}"`;
  }

  /* ------------------------------------------------------------------
     Icons
     ------------------------------------------------------------------ */
  const ICON_PATHS = {
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r=".6" fill="currentColor"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    badge: '<path d="M12 2.8 14.3 4.5l2.9-.2.9 2.7 2.4 1.7-.9 2.8.9 2.8-2.4 1.7-.9 2.7-2.9-.2L12 21.2l-2.3-1.7-2.9.2-.9-2.7-2.4-1.7.9-2.8-.9-2.8L5.9 7l.9-2.7 2.9.2Z"/><path d="m8.6 12.2 2.3 2.3 4.5-4.6"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    expand: '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>',
  };
  const WA_PATH =
    "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.58-.34m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41Z";

  function icon(name, cls = "") {
    if (name === "whatsapp") {
      return `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="${WA_PATH}"/></svg>`;
    }
    return `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name] || ""}</svg>`;
  }

  // Decorative Lippan-style mandala used for photo placeholders
  const MANDALA = (() => {
    let petals = "";
    let mirrors = "";
    for (let i = 0; i < 8; i++) {
      petals += `<ellipse cx="60" cy="33" rx="7" ry="15" transform="rotate(${i * 45} 60 60)"/>`;
      mirrors += `<circle cx="60" cy="9" r="3" transform="rotate(${i * 45 + 22.5} 60 60)"/>`;
    }
    return `<svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="60" cy="60" r="57"/><circle cx="60" cy="60" r="50"/><rect x="31" y="31" width="58" height="58" transform="rotate(45 60 60)"/><rect x="31" y="31" width="58" height="58"/>${petals}${mirrors}<circle cx="60" cy="60" r="10"/><circle cx="60" cy="60" r="4"/></svg>`;
  })();

  /* ------------------------------------------------------------------
     Images + placeholders
     If a photo is missing, a soft placeholder is shown instead.
     On your own computer, the placeholder also shows WHERE the photo
     should be saved.
     ------------------------------------------------------------------ */
  function placeholder(path) {
    const label =
      IS_LOCAL
        ? `<span class="ph-label">Add photo</span><code>${esc(path || "no file name set").replace(/\//g, "/<wbr>")}</code>`
        : `<span class="ph-label">${esc(t("collectionPage.photoComingSoon", "Photograph coming soon"))}</span>`;
    return `<div class="ph" role="img" aria-label="${esc(t("collectionPage.photoComingSoon", "Photograph coming soon"))}">${MANDALA}${label}</div>`;
  }

  function img(src, opts = {}) {
    let fallback = opts.fallback || "";
    if (!src && fallback) {
      src = fallback;
      fallback = "";
    }
    if (!src) return placeholder(opts.expected || "");
    const attrs = [
      `src="${esc(src)}"`,
      `alt="${esc(opts.alt || "")}"`,
      opts.focus ? `style="object-position:${esc(opts.focus)}"` : "",
      opts.eager ? 'fetchpriority="high"' : 'loading="lazy"',
      'decoding="async"',
      fallback ? `data-fallback="${esc(fallback)}"` : "",
      `data-expected="${esc(opts.expected || src)}"`,
      'onerror="SHIVELOR_IMAGE_MISSING(this)"',
    ];
    return `<img ${attrs.filter(Boolean).join(" ")}>`;
  }

  window.SHIVELOR_IMAGE_MISSING = function (el) {
    const fb = el.getAttribute("data-fallback");
    if (fb) {
      el.removeAttribute("data-fallback");
      el.src = fb;
      return;
    }
    const wrap = document.createElement("div");
    wrap.innerHTML = placeholder(el.getAttribute("data-expected"));
    el.replaceWith(wrap.firstElementChild);
  };

  /* ------------------------------------------------------------------
     HEADER + MOBILE MENU
     ------------------------------------------------------------------ */
  function logoHTML(extra = "") {
    const name = t("brand.name", "Shivelor");
    const logo = t("brand.logoImage");
    const inner = logo ? `<img src="${esc(logo)}" alt="${esc(name)}">` : esc(name);
    return `<a class="logo ${extra}${logo ? " logo--image" : ""}" href="index.html" aria-label="${esc(name)} — home">${inner}</a>`;
  }

  function renderHeader() {
    const nav = (k, fb) => esc(t("navigation." + k, fb));
    const active = (cond) => (cond ? " is-active" : "");
    const dropdown = CATS.map(
      (c) => `<a href="${colHref(c)}"><span>${esc(c.name)}</span>${c.tag ? `<small>${esc(c.tag)}</small>` : ""}</a>`
    ).join("");

    const header = `
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="site-header">
        <div class="container header-inner">
          ${logoHTML()}
          <nav class="main-nav" aria-label="Main">
            <a class="nav-link${active(PAGE === "home")}" href="index.html"${PAGE === "home" ? ' aria-current="page"' : ""}>${nav("home", "Home")}</a>
            <div class="nav-dropdown">
              <button class="nav-link${active(PAGE === "collection")}" type="button" aria-expanded="false" aria-controls="collections-menu">
                ${nav("collections", "Collections")} ${icon("chevron", "icon-sm")}
              </button>
              <div class="dropdown-panel" id="collections-menu">
                ${dropdown}
                <a class="dropdown-all" href="index.html#collections"><span>${nav("allCollections", "View all collections")}</span>${icon("arrow", "icon-sm")}</a>
              </div>
            </div>
            <a class="nav-link" href="contact.html#commissions">${nav("commissions", "Commissions")}</a>
            <a class="nav-link" href="index.html#about">${nav("about", "About Us")}</a>
            <a class="nav-link${active(PAGE === "contact")}" href="contact.html"${PAGE === "contact" ? ' aria-current="page"' : ""}>${nav("contact", "Contact")}</a>
          </nav>
          <div class="header-actions">
            <a class="icon-btn hide-xs" ${mailAttrs(t("messages.emailSubject"), message("general"))} aria-label="Email us" title="Email us">${icon("mail")}</a>
            <a class="icon-btn icon-btn--filled" ${waAttrs(message("general"))} aria-label="Chat with us on WhatsApp" title="Chat on WhatsApp">${icon("whatsapp")}</a>
            <button class="icon-btn menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">${icon("menu")}</button>
          </div>
        </div>
      </header>
      <div class="mobile-menu" id="mobile-menu" aria-label="Menu">
        <nav class="mm-links" aria-label="Mobile">
          <a href="index.html">${nav("home", "Home")}</a>
          <p class="mm-heading">${nav("collections", "Collections")}</p>
          <div class="mm-collections">
            ${CATS.map((c) => `<a href="${colHref(c)}">${esc(c.name)}</a>`).join("")}
          </div>
          <a href="contact.html#commissions">${nav("commissions", "Commissions")}</a>
          <a href="index.html#about">${nav("about", "About Us")}</a>
          <a href="contact.html">${nav("contact", "Contact")}</a>
        </nav>
        <div class="mm-contact">
          <a class="btn btn-primary" ${waAttrs(message("general"))}>${icon("whatsapp")} ${esc(t("contactPage.whatsappButton", "Chat on WhatsApp"))}</a>
          <a class="btn btn-outline" ${mailAttrs(t("messages.emailSubject"), message("general"))}>${icon("mail")} ${esc(t("contactPage.emailButton", "Send an Email"))}</a>
        </div>
      </div>`;
    $("#site-header").innerHTML = header;
    wireHeader();
  }

  function wireHeader() {
    const dd = $(".nav-dropdown");
    const ddBtn = dd && $("button", dd);
    const setDropdown = (open) => {
      dd.classList.toggle("is-open", open);
      ddBtn.setAttribute("aria-expanded", String(open));
    };
    if (dd) {
      ddBtn.addEventListener("click", () => setDropdown(!dd.classList.contains("is-open")));
      dd.addEventListener("focusout", (e) => {
        if (!dd.contains(e.relatedTarget)) setDropdown(false);
      });
      document.addEventListener("click", (e) => {
        if (!dd.contains(e.target)) setDropdown(false);
      });
    }

    const toggle = $(".menu-toggle");
    const setMenu = (open) => {
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.innerHTML = icon(open ? "close" : "menu");
    };
    toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
    $$(".mobile-menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    window.addEventListener("resize", () => {
      if (window.innerWidth > 960 && document.body.classList.contains("menu-open")) setMenu(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (dd && dd.classList.contains("is-open")) {
        setDropdown(false);
        ddBtn.focus();
      }
      if (document.body.classList.contains("menu-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------
     Shared building blocks
     ------------------------------------------------------------------ */
  function sectionHead(eyebrow, title, subtitle, tag = "h2") {
    return `
      <header class="section-head">
        ${eyebrow ? `<p class="eyebrow eyebrow--center">${esc(eyebrow)}</p>` : ""}
        <${tag}>${esc(title)}</${tag}>
        ${subtitle ? `<p class="section-sub">${esc(subtitle)}</p>` : ""}
      </header>`;
  }

  function categoryCard(c) {
    const label = c.comingSoon
      ? t("home.collections.previewLabel", "Peek Preview")
      : t("home.collections.exploreLabel", "Explore Collection");
    const media = img(c.cover, {
      alt: c.name,
      focus: c.coverFocus,
      fallback: c.artworks[0] ? c.artworks[0].image : "",
      expected: c.cover || c.folder + "cover.jpg",
    });
    return `
      <a class="cat-card" href="${colHref(c)}">
        <div class="cat-media">
          ${media}
          ${c.tag ? `<span class="pill ${c.comingSoon ? "pill--plum" : "pill--glass"}">${esc(c.tag)}</span>` : ""}
        </div>
        <div class="cat-body">
          <h3 class="cat-title">${esc(c.name)}</h3>
          ${c.description ? `<p class="cat-desc">${esc(c.description)}</p>` : ""}
          <span class="cat-link"><span>${esc(label)}</span>${icon(c.comingSoon ? "eye" : "arrow", "icon-sm")}</span>
        </div>
      </a>`;
  }

  function circlePattern() {
    return `<svg class="circle-pattern" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4">
      <circle cx="600" cy="280" r="330"/><circle cx="600" cy="280" r="250"/>
      <rect x="390" y="70" width="420" height="420"/><rect x="390" y="70" width="420" height="420" transform="rotate(45 600 280)"/>
      <path d="M600 -60 L600 620 M260 280 L940 280"/>
    </svg>`;
  }

  function collectorsCircle() {
    const cc = (k, fb) => t("home.collectorsCircle." + k, fb);
    return `
      <div class="circle">
        ${circlePattern()}
        <p class="eyebrow eyebrow--stars">${esc(cc("eyebrow"))}</p>
        <h2>${esc(cc("title"))}</h2>
        <p class="circle-text">${esc(cc("text"))}</p>
        <form class="circle-form" novalidate>
          <label class="visually-hidden" for="circle-email">${esc(cc("placeholder"))}</label>
          <input id="circle-email" type="email" name="email" required autocomplete="email" placeholder="${esc(cc("placeholder"))}">
          <button class="btn btn-light" type="submit">${esc(cc("button"))} ${icon("bell", "icon-sm")}</button>
        </form>
        <p class="form-msg" role="status" aria-live="polite"></p>
        <p class="fine-print">${esc(cc("finePrint"))}</p>
      </div>`;
  }

  function wireCollectorsCircle() {
    const form = $(".circle-form");
    if (!form) return;
    const input = $("input", form);
    const msg = $(".form-msg");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = input.value.trim();
      if (!value || !input.checkValidity()) {
        input.focus();
        msg.textContent = "Please enter a valid email address.";
        return;
      }
      const body = fill(t("home.collectorsCircle.emailBody"), { email: value });
      if (emailAddr()) {
        msg.textContent = t("home.collectorsCircle.thankYou");
        window.location.href =
          `mailto:${emailAddr()}?subject=${encodeURIComponent(t("home.collectorsCircle.emailSubject"))}&body=${encodeURIComponent(body)}`;
      } else if (waNumber()) {
        window.open(`https://wa.me/${waNumber()}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
      } else {
        msg.textContent = "Thank you! Sign-ups open very soon.";
      }
    });
  }

  /* ------------------------------------------------------------------
     HOMEPAGE
     ------------------------------------------------------------------ */
  function renderHome() {
    const h = (k, fb) => t("home.hero." + k, fb);
    const p = (k, fb) => t("home.philosophy." + k, fb);
    const highlights = (h("highlights", []) || []).map((x) => `<li>${esc(x)}</li>`).join("");

    main.innerHTML = `
      <section class="hero container">
        <div class="hero-copy">
          <p class="eyebrow eyebrow--line">${esc(h("eyebrow"))}</p>
          <h1 class="hero-title">${esc(h("title"))}</h1>
          <p class="hero-text">${esc(h("text"))}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#collections">${esc(h("primaryButton"))} ${icon("arrow", "icon-arrow")}</a>
            <a class="link-serif" href="#about">${esc(h("secondaryButton"))} ${icon("arrow", "icon-sm")}</a>
          </div>
          ${highlights ? `<ul class="hero-highlights">${highlights}</ul>` : ""}
        </div>
        <div class="hero-visual">
          <figure class="frame">
            <div class="frame-media">${img(h("image"), { alt: h("imageCaption"), focus: h("imageFocus"), eager: true, expected: h("image") })}</div>
            ${h("imageCaption") || h("imageTag") ? `
            <figcaption class="frame-caption">
              <span>${esc(h("imageCaption"))}</span>
              ${h("imageTag") ? `<span class="pill pill--lilac">${esc(h("imageTag"))}</span>` : ""}
            </figcaption>` : ""}
          </figure>
          ${h("badgeText") ? `
          <div class="hero-badge">
            ${icon("badge")}
            <span><small>${esc(h("badgeLabel"))}</small><strong>${esc(h("badgeText"))}</strong></span>
          </div>` : ""}
        </div>
      </section>

      <section class="section" id="collections">
        <div class="container">
          ${sectionHead(t("home.collections.eyebrow"), t("home.collections.title"), t("home.collections.subtitle"))}
          <div class="category-grid">${CATS.map(categoryCard).join("")}</div>
        </div>
      </section>

      <section class="section" id="about">
        <div class="container">
          <div class="philosophy">
            <div class="philosophy-copy">
              <p class="eyebrow eyebrow--line">${esc(p("eyebrow"))}</p>
              <h2>${esc(p("title"))}</h2>
              <p class="philosophy-text">${esc(p("text"))}</p>
              ${p("quote") ? `<blockquote class="quote">${esc(p("quote"))}</blockquote>` : ""}
              ${p("buttonLabel") ? `<a class="btn btn-primary btn-sm" href="${esc(p("buttonLink", "contact.html"))}">${esc(p("buttonLabel"))} ${icon("arrow", "icon-arrow")}</a>` : ""}
            </div>
            <div class="philosophy-visual">
              <div class="photo-card">${img(p("image"), { alt: p("title"), focus: p("imageFocus"), expected: p("image") })}</div>
              ${p("badgeText") ? `
              <div class="photo-badge">
                <span class="icon-circle">${icon("heart", "icon-sm")}</span>
                <span><small>${esc(p("badgeLabel"))}</small><strong>${esc(p("badgeText"))}</strong></span>
              </div>` : ""}
            </div>
          </div>
        </div>
      </section>

      <section class="section section--circle" id="collectors-circle">
        <div class="container">${collectorsCircle()}</div>
      </section>`;
    wireCollectorsCircle();
  }

  /* ------------------------------------------------------------------
     COLLECTION PAGE  (collection.html?id=lippan-art)
     ------------------------------------------------------------------ */
  function renderCollection() {
    const cp = (k, fb) => t("collectionPage." + k, fb);
    const params = new URLSearchParams(location.search);
    const wanted = slug(params.get("id") || location.hash.slice(1));
    const cat = CATS.find((c) => c.id === wanted);
    const crumbs = (last) => `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">${esc(cp("breadcrumbHome", "Home"))}</a><span aria-hidden="true">/</span>
        <a href="index.html#collections">${esc(cp("breadcrumbCollections", "Collections"))}</a>
        ${last ? `<span aria-hidden="true">/</span><span aria-current="page">${esc(last)}</span>` : ""}
      </nav>`;

    if (!cat) {
      document.title = `${cp("notFoundTitle")} — ${t("brand.name", "Shivelor")}`;
      main.innerHTML = `
        <section class="page-head container">
          ${crumbs("")}
          <h1>${esc(cp("notFoundTitle"))}</h1>
          <p class="page-desc">${esc(cp("notFoundText"))}</p>
        </section>
        <section class="section section--tight"><div class="container"><div class="category-grid">${CATS.map(categoryCard).join("")}</div></div></section>`;
      return;
    }

    document.title = `${cat.name} — ${t("brand.name", "Shivelor")}`;
    const n = cat.artworks.length;
    const count = n ? `${n} ${n === 1 ? cp("pieceSingular", "piece") : cp("piecePlural", "pieces")}` : "";
    const askMsg = message("collection", { collection: cat.name });

    const switcher = CATS.map(
      (c) => `<a class="switch-pill${c.id === cat.id ? " is-active" : ""}" href="${colHref(c)}"${c.id === cat.id ? ' aria-current="page"' : ""}>${esc(c.name)}</a>`
    ).join("");

    let body;
    if (n) {
      body = `<div class="artwork-grid" data-count="${n}"></div>`;
    } else if (cat.comingSoon) {
      body = `<div class="container-narrow">${collectorsCircle()}</div>`;
    } else {
      body = `
        <div class="empty-state">
          <div class="empty-mandala">${MANDALA}</div>
          <h2>${esc(cp("emptyTitle"))}</h2>
          <p>${esc(cp("emptyText"))}</p>
          <div class="page-actions">
            <a class="btn btn-primary" ${waAttrs(askMsg)}>${icon("whatsapp")} ${esc(cp("askWhatsapp", "Ask on WhatsApp"))}</a>
            <a class="btn btn-outline" ${mailAttrs(cat.name + " — " + t("messages.emailSubject"), askMsg)}>${icon("mail")} ${esc(cp("askEmail", "Email Us"))}</a>
          </div>
        </div>`;
    }

    // Show up to 4 other collections, starting with the one after this
    const idx = CATS.indexOf(cat);
    const others = CATS.slice(idx + 1).concat(CATS.slice(0, idx)).slice(0, 4);

    main.innerHTML = `
      <section class="page-head container">
        ${crumbs(cat.name)}
        ${cat.tag ? `<p class="eyebrow eyebrow--center">${esc(cat.tag)}</p>` : ""}
        <h1>${esc(cat.name)}</h1>
        ${count ? `<p class="section-sub">${esc(count)}</p>` : ""}
        ${cat.description ? `<p class="page-desc">${esc(cat.description)}</p>` : ""}
        ${n ? `
        <div class="page-actions">
          <a class="btn btn-primary" ${waAttrs(askMsg)}>${icon("whatsapp")} ${esc(cp("askWhatsapp", "Ask on WhatsApp"))}</a>
          <a class="btn btn-outline" ${mailAttrs(cat.name + " — " + t("messages.emailSubject"), askMsg)}>${icon("mail")} ${esc(cp("askEmail", "Email Us"))}</a>
        </div>` : ""}
      </section>
      <div class="container"><nav class="collection-switcher" aria-label="Collections">${switcher}</nav></div>
      <section class="container artwork-section">${body}</section>
      ${others.length ? `
      <section class="section">
        <div class="container">
          ${sectionHead("", cp("otherCollectionsTitle"), "")}
          <div class="category-grid category-grid--compact">${others.map(categoryCard).join("")}</div>
        </div>
      </section>` : ""}`;

    if (n) buildArtworkGrid(cat);
    wireCollectorsCircle();
    const activePill = $(".switch-pill.is-active");
    if (activePill) {
      const bar = activePill.parentElement;
      bar.scrollLeft = activePill.offsetLeft - bar.clientWidth / 2 + activePill.clientWidth / 2;
    }
  }

  function artworkCard(a, i, cat) {
    const enquiry = message("artwork", { artwork: a.title, collection: cat.name });
    return `
      <article class="art-card">
        <button class="art-media" type="button" data-index="${i}" aria-label="View larger: ${esc(a.title)}">
          ${img(a.image, { alt: a.title, expected: a.image })}
          <span class="art-zoom" aria-hidden="true">${icon("expand", "icon-sm")}</span>
        </button>
        <div class="art-body">
          <h3 class="art-title">${esc(a.title)}</h3>
          ${a.details ? `<p class="art-details">${esc(a.details)}</p>` : ""}
          ${a.description ? `<p class="art-desc">${esc(a.description)}</p>` : ""}
          <div class="art-actions">
            <a class="btn btn-primary btn-sm" ${waAttrs(enquiry)}>${icon("whatsapp")} ${esc(t("collectionPage.enquireButton", "Enquire"))}</a>
            <a class="icon-btn icon-btn--outline" ${mailAttrs(a.title + " — " + t("messages.emailSubject"), enquiry)} aria-label="Email us about ${esc(a.title)}" title="Email us">${icon("mail")}</a>
          </div>
        </div>
      </article>`;
  }

  // Lays artworks out in columns (like a gallery wall) without cropping them.
  // Reading order stays left-to-right: 1 2 3 / 4 5 6 ...
  function buildArtworkGrid(cat) {
    const grid = $(".artwork-grid");
    const tpl = document.createElement("template");
    tpl.innerHTML = cat.artworks.map((a, i) => artworkCard(a, i, cat)).join("");
    const cards = Array.from(tpl.content.children);

    function layout() {
      const w = window.innerWidth;
      const cols = Math.min(cat.artworks.length, w < 600 ? 1 : w < 1000 ? 2 : 3);
      if (grid.dataset.cols === String(cols)) return;
      grid.dataset.cols = String(cols);
      grid.style.setProperty("--cols", cols);
      grid.innerHTML = "";
      const colEls = Array.from({ length: cols }, () => {
        const col = document.createElement("div");
        col.className = "artwork-col";
        grid.appendChild(col);
        return col;
      });
      cards.forEach((card, i) => colEls[i % cols].appendChild(card));
    }
    layout();
    window.addEventListener("resize", layout);

    const lb = createLightbox(cat);
    grid.addEventListener("click", (e) => {
      const btn = e.target.closest(".art-media");
      if (btn) lb.open(Number(btn.dataset.index), btn);
    });
  }

  /* ------------------------------------------------------------------
     LIGHTBOX — view an artwork larger
     ------------------------------------------------------------------ */
  function createLightbox(cat) {
    const items = cat.artworks;
    const el = document.createElement("div");
    el.className = "lightbox";
    el.hidden = true;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", cat.name);
    el.innerHTML = `
      <div class="lb-inner">
        <div class="lb-media"></div>
        <div class="lb-info"></div>
      </div>
      <button class="lb-btn lb-close" type="button" aria-label="Close">${icon("close")}</button>
      ${items.length > 1 ? `
      <button class="lb-btn lb-prev" type="button" aria-label="Previous artwork">${icon("left")}</button>
      <button class="lb-btn lb-next" type="button" aria-label="Next artwork">${icon("right")}</button>` : ""}`;
    document.body.appendChild(el);

    let current = 0;
    let returnFocus = null;

    function show(i) {
      current = (i + items.length) % items.length;
      const a = items[current];
      const enquiry = message("artwork", { artwork: a.title, collection: cat.name });
      $(".lb-media", el).innerHTML = img(a.image, { alt: a.title, eager: true, expected: a.image });
      $(".lb-info", el).innerHTML = `
        <p class="lb-count">${esc(cat.name)} · ${current + 1} / ${items.length}</p>
        <h2 class="lb-title">${esc(a.title)}</h2>
        ${a.details ? `<p class="art-details">${esc(a.details)}</p>` : ""}
        ${a.description ? `<p class="lb-desc">${esc(a.description)}</p>` : ""}
        <div class="lb-actions">
          <a class="btn btn-primary" ${waAttrs(enquiry)}>${icon("whatsapp")} ${esc(t("collectionPage.enquireButton", "Enquire"))}</a>
          <a class="btn btn-outline" ${mailAttrs(a.title + " — " + t("messages.emailSubject"), enquiry)}>${icon("mail")} ${esc(t("collectionPage.askEmail", "Email Us"))}</a>
        </div>`;
    }
    function open(i, from) {
      returnFocus = from || null;
      show(i);
      el.hidden = false;
      document.body.classList.add("lb-open");
      $(".lb-close", el).focus();
    }
    function close() {
      el.hidden = true;
      document.body.classList.remove("lb-open");
      if (returnFocus) returnFocus.focus();
    }

    $(".lb-close", el).addEventListener("click", close);
    if (items.length > 1) {
      $(".lb-prev", el).addEventListener("click", () => show(current - 1));
      $(".lb-next", el).addEventListener("click", () => show(current + 1));
    }
    el.addEventListener("click", (e) => {
      if (e.target === el) close();
    });
    document.addEventListener("keydown", (e) => {
      if (el.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft" && items.length > 1) show(current - 1);
      if (e.key === "ArrowRight" && items.length > 1) show(current + 1);
      if (e.key === "Tab") {
        // keep keyboard focus inside the viewer
        const focusables = $$("button, a[href]", el);
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
    // swipe left / right on phones
    let startX = null;
    el.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
    el.addEventListener("touchend", (e) => {
      if (startX === null || items.length < 2) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      startX = null;
    });
    return { open };
  }

  /* ------------------------------------------------------------------
     CONTACT PAGE  (contact.html)
     ------------------------------------------------------------------ */
  function renderContact() {
    const c = (k, fb) => t("contactPage." + k, fb);
    const wa = waNumber();
    const em = emailAddr();
    const ig = instagram();
    const notSet = `<span class="contact-value contact-value--muted">${esc(c("notSetYet", "Coming soon"))}</span>`;
    document.title = `${t("navigation.contact", "Contact")} — ${t("brand.name", "Shivelor")}`;

    main.innerHTML = `
      <section class="page-head container">
        <p class="eyebrow eyebrow--center">${esc(c("eyebrow"))}</p>
        <h1>${esc(c("title"))}</h1>
        <p class="page-desc">${esc(c("text"))}</p>
      </section>

      <section class="container">
        <div class="contact-grid">
          <div class="contact-card">
            <span class="icon-circle icon-circle--lg">${icon("whatsapp")}</span>
            <h2>${esc(c("whatsappTitle"))}</h2>
            ${wa ? `<a class="contact-value" ${waAttrs(message("general"))}>${esc(t("contact.whatsapp"))}</a>` : notSet}
            <p>${esc(c("whatsappText"))}</p>
            <a class="btn btn-primary" ${waAttrs(message("general"))}>${icon("whatsapp")} ${esc(c("whatsappButton"))}</a>
          </div>
          <div class="contact-card">
            <span class="icon-circle icon-circle--lg">${icon("mail")}</span>
            <h2>${esc(c("emailTitle"))}</h2>
            ${em ? `<a class="contact-value" ${mailAttrs(t("messages.emailSubject"), message("general"))}>${esc(em)}</a>` : notSet}
            <p>${esc(c("emailText"))}</p>
            <a class="btn btn-primary" ${mailAttrs(t("messages.emailSubject"), message("general"))}>${icon("mail")} ${esc(c("emailButton"))}</a>
          </div>
        </div>
        ${ig ? `<p class="contact-instagram"><a href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener">${icon("instagram", "icon-sm")} ${esc(c("instagramText"))} · @${esc(ig)}</a></p>` : ""}
      </section>

      <section class="section" id="commissions">
        <div class="container">
          <div class="circle">
            ${circlePattern()}
            <p class="eyebrow eyebrow--stars">${esc(c("commissionsEyebrow"))}</p>
            <h2>${esc(c("commissionsTitle"))}</h2>
            <p class="circle-text">${esc(c("commissionsText"))}</p>
            <div class="page-actions">
              <a class="btn btn-cream" ${waAttrs(message("commission"))}>${icon("whatsapp")} ${esc(c("commissionsWhatsapp"))}</a>
              <a class="btn btn-light" ${mailAttrs(t("contactPage.commissionsTitle", "Custom commission"), message("commission"))}>${icon("mail")} ${esc(c("commissionsEmail"))}</a>
            </div>
          </div>
        </div>
      </section>`;
  }

  /* ------------------------------------------------------------------
     FOOTER
     ------------------------------------------------------------------ */
  function renderFooter() {
    const f = (k, fb) => t("footer." + k, fb);
    const nav = (k, fb) => esc(t("navigation." + k, fb));
    const wa = waNumber();
    const em = emailAddr();
    const ig = instagram();
    const contactRows = [
      em ? `<li><a ${mailAttrs(t("messages.emailSubject"), message("general"))}>${icon("mail")}<span>${esc(em)}</span></a></li>` : "",
      wa ? `<li><a ${waAttrs(message("general"))}>${icon("whatsapp")}<span>WhatsApp: ${esc(t("contact.whatsapp"))}</span></a></li>` : "",
      ig ? `<li><a href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener">${icon("instagram")}<span>Instagram: @${esc(ig)}</span></a></li>` : "",
    ].join("");
    const bottomLinks = (f("bottomLinks", []) || [])
      .filter((l) => l && l.label)
      .map((l) => `<a href="${esc(l.link || "#")}">${esc(l.label)}</a>`)
      .join("");

    $("#site-footer").innerHTML = `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-brand">
            ${logoHTML("logo--footer")}
            <p>${esc(t("brand.tagline"))}</p>
            <p class="footer-label">${esc(t("brand.footerLabel"))}</p>
          </div>
          <div class="footer-col">
            <h2 class="footer-title">${esc(f("quickLinksTitle"))}</h2>
            <ul class="footer-links">
              <li><a href="index.html">${nav("home", "Home")}</a></li>
              <li><a href="index.html#collections">${nav("collections", "Collections")}</a></li>
              <li><a href="index.html#about">${nav("about", "About Us")}</a></li>
              <li><a href="contact.html#commissions">${nav("commissions", "Commissions")}</a></li>
              <li><a href="contact.html">${nav("contact", "Contact")}</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h2 class="footer-title">${esc(f("collectionsTitle"))}</h2>
            <ul class="footer-links">${CATS.map((c) => `<li><a href="${colHref(c)}">${esc(c.name)}</a></li>`).join("")}</ul>
          </div>
          <div class="footer-col footer-col--contact">
            <h2 class="footer-title">${esc(f("contactTitle"))}</h2>
            ${contactRows ? `<ul class="footer-contact">${contactRows}</ul>` : `<p class="footer-muted"><a href="contact.html">${nav("contact", "Contact")} →</a></p>`}
            <div class="bespoke-box">
              <b>${esc(f("bespokeTitle"))}</b>
              <span>${esc(f("bespokeText"))}</span>
            </div>
          </div>
        </div>
        <div class="container footer-bottom">
          <p>${esc(fill(f("copyright"), { year: new Date().getFullYear() }))}</p>
          ${bottomLinks ? `<nav aria-label="Legal">${bottomLinks}</nav>` : ""}
        </div>
      </footer>`;
  }

  /* ------------------------------------------------------------------
     SETUP CHECKLIST — only appears when you preview the site on your
     own computer. Visitors to the live website never see it.
     ------------------------------------------------------------------ */
  function setupChecklist() {
    if (!IS_LOCAL) return;
    const todo = [];
    if (!waNumber()) todo.push(`Add your WhatsApp number in <code>content/site-settings.js</code> → <b>whatsapp</b>`);
    if (!emailAddr()) todo.push(`Add your email address in <code>content/site-settings.js</code> → <b>email</b>`);
    const examples = CATS.reduce((n, c) => n + c.artworks.filter((a) => /^example/i.test(a.title)).length, 0);
    if (examples) todo.push(`Replace the ${examples} example artworks in <code>content/catalogue.js</code>`);

    const ids = RAW.filter((c) => c && (c.id || c.name)).map((c) => slug(c.id || c.name));
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    if (dupes.length) todo.push(`Two collections share the id <b>${esc(dupes[0])}</b> — each id must be different`);

    const paths = new Set();
    if (t("home.hero.image")) paths.add(t("home.hero.image"));
    if (t("home.philosophy.image")) paths.add(t("home.philosophy.image"));
    if (t("brand.logoImage")) paths.add(t("brand.logoImage"));
    CATS.forEach((c) => {
      if (c.cover) paths.add(c.cover);
      c.artworks.forEach((a) => a.image && paths.add(a.image));
    });

    const check = (src) =>
      new Promise((resolve) => {
        const probe = new Image();
        probe.onload = () => resolve(null);
        probe.onerror = () => resolve(src);
        probe.src = src;
      });

    Promise.all(Array.from(paths).map(check)).then((results) => {
      const missing = results.filter(Boolean);
      const total = todo.length + (missing.length ? 1 : 0);
      const box = document.createElement("details");
      box.className = "setup-helper" + (total ? "" : " is-done");
      box.innerHTML = `
        <summary>${total ? `⚙ Setup checklist · ${total} to do` : "✓ All photos found & contact details set"}</summary>
        <div class="sh-body">
          ${todo.length ? `<ul>${todo.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}
          ${missing.length ? `<p><b>${missing.length} of ${paths.size} photos not found yet.</b> Save a photo at each path below (names must match exactly):</p><ul class="sh-paths">${missing.map((m) => `<li><code>${esc(m)}</code></li>`).join("")}</ul>` : `<p>All ${paths.size} photos were found.</p>`}
          <p class="sh-note">Only you can see this box — it shows when the website is opened from your computer, never on the live website.</p>
        </div>`;
      document.body.appendChild(box);
    });
  }

  function showLoadError() {
    const target = main || document.body;
    target.innerHTML = `
      <div style="max-width:640px;margin:15vh auto;padding:32px;font-family:system-ui,sans-serif;background:#fff;border-radius:16px;border:1px solid #e7e0e9;color:#3d2236;line-height:1.6">
        <h1 style="font-family:Georgia,serif;font-weight:400;margin:0 0 12px">The website content could not load</h1>
        <p>This almost always means a small typo in <code>content/site-settings.js</code> or <code>content/catalogue.js</code> — usually a missing comma <b>,</b> or quote mark <b>"</b>.</p>
        <p>Undo your most recent change in that file, save it, and refresh this page. To see the exact line, press <b>F12</b> and open the <b>Console</b> tab.</p>
      </div>`;
  }

  /* ------------------------------------------------------------------
     Start
     ------------------------------------------------------------------ */
  renderHeader();
  if (PAGE === "collection") renderCollection();
  else if (PAGE === "contact") renderContact();
  else renderHome();
  renderFooter();
  setupChecklist();

  // Jump to #section links after the page has been built
  if (location.hash && location.hash.length > 1) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }
})();
