/* ============================================================
   Sergi Sagrera — Portfolio · app.js
   ============================================================ */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const get = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);

  // mark JS active so reveal/hidden states only apply with JS (content visible otherwise)
  document.documentElement.classList.add("js");
  // safety net: if rendering was throttled/backgrounded, re-check reveals when shown
  document.addEventListener("visibilitychange", () => { if (!document.hidden) revealVisible(); });

  /* ---------- THEME ---------- */
  const html = document.documentElement;
  const themeBtn = $("#themeBtn");
  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8L6 18M18 6l1.8-1.8"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z"/></svg>';
  let userPickedTheme = false;
  function setTheme(t, fromUser) {
    html.setAttribute("data-theme", t);
    if (themeBtn) themeBtn.innerHTML = t === "dark" ? SUN : MOON;
    if (fromUser) {
      userPickedTheme = true;
      try { localStorage.setItem("ss-theme", t); } catch (e) {}
    }
  }
  // 1) saved preference  2) system preference (prefers-color-scheme)  3) dark
  const systemPrefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("ss-theme"); } catch (e) {}
  if (savedTheme) { userPickedTheme = true; }
  setTheme(savedTheme || (systemPrefersDark ? "dark" : "light"));
  // follow the OS theme live while the user hasn't manually overridden it
  if (window.matchMedia) {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (e) => { if (!userPickedTheme) setTheme(e.matches ? "dark" : "light"); };
    if (mql.addEventListener) mql.addEventListener("change", onSystemChange);
    else if (mql.addListener) mql.addListener(onSystemChange);
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", () =>
      setTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark", true)
    );
  }

  /* ---------- LANGUAGE / i18n ---------- */
  let lang = "es";
  try { lang = localStorage.getItem("ss-lang") || "es"; } catch (e) {}
  if (!window.I18N[lang]) lang = "es";

  function renderDynamic(t) {
    // cinta
    const mq = $("#marquee");
    if (mq) {
      const items = t.marquee.map(x => `<span class="marquee-item">${x}</span>`).join("");
      mq.innerHTML = items + items; // duplicate for seamless loop
    }
    // experiencia: una fila por puesto (fechas · empresa · puesto · funciones).
    // Si la empresa es la misma que en la fila anterior, solo la leen los lectores de pantalla.
    const tl = $("#timeline");
    if (tl) {
      const items = t.experience.items;
      tl.innerHTML = items.map((it, i) => {
        const cont = i > 0 && items[i - 1].company === it.company;
        const [from, to] = it.period.split("—").map(s => s.trim());
        const now = it.current || to === t.experience.present;
        const dates = to
          ? `<span>${from} –</span> <span${now ? ' class="now"' : ""}>${to}</span>`
          : `<span>${from}</span>`;
        const company = cont ? `<span class="vh">${it.company}</span>` : it.company;
        return `
          <tr${cont ? ' class="cont"' : ""}>
            <td class="xp-dates">${dates}</td>
            <th scope="row" class="xp-company">${company}</th>
            <td class="xp-role">${it.role}</td>
            <td class="xp-desc">${it.desc}</td>
          </tr>`;
      }).join("");
    }
    // proyectos: nombre grande, datos en columna y captura grande en una ventana de navegador
    const pl = $("#projects-list");
    if (pl) {
      pl.innerHTML = t.projects.items.map((p) => {
        const links = [];
        if (p.url) links.push(`<a class="proj-link" href="${p.url}" target="_blank" rel="noopener">${t.projects.view}<span class="arr" aria-hidden="true">↗</span></a>`);
        if (p.code) links.push(`<a class="proj-link" href="${p.code}" target="_blank" rel="noopener">${t.projects.code}<span class="arr" aria-hidden="true">↗</span></a>`);
        // dirección de la barra: la web sin protocolo ni barra final, o github.com si solo hay código.
        // Si no hay ninguna de las dos, el nombre del proyecto y sin candado
        const domain = p.url ? p.url.replace(/^https?:\/\//, "").replace(/\/$/, "") : (p.code ? "github.com" : p.name);
        const lock = p.url || p.code
          ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>`
          : "";
        // captura larga que baja al pasar el ratón; si no hay, un texto en su lugar.
        // El texto alternativo describe la captura en el idioma elegido (el nombre ya está en el título)
        const media = p.shot
          ? `<img src="${p.shot}" alt="${p.img}" loading="lazy" />`
          : `<span class="ph">${p.img}</span>`;
        return `
        <article class="proj-item reveal">
          <h3 class="proj-name">${p.name}</h3>
          <div class="proj-body grid">
            <div class="proj-data">
              <p class="proj-meta"><span class="proj-year">${p.year.replace(/\s*-\s*/g, "–")}</span><span>${p.kind}</span></p>
              <p class="proj-desc">${p.desc}</p>
              <p class="proj-tags">${p.tags.map(x => `<span>${x}</span>`).join(" ")}</p>
              ${links.length ? `<div class="proj-links">${links.join("")}</div>` : ""}
            </div>
            <div class="proj-media">
              <div class="browser-bar" aria-hidden="true">
                <div class="browser-dots"><span></span><span></span><span></span></div>
                <div class="browser-url">${lock}<span>${domain}</span></div>
              </div>
              <div class="proj-shot">${media}</div>
            </div>
          </div>
        </article>`;
      }).join("");
    }
    // stack
    const sg = $("#stack-groups");
    if (sg) {
      sg.innerHTML = t.stack.groups.map(g => `
        <div class="stack-row grid reveal">
          <h3>${g.title}</h3>
          <p class="stack-items">${g.items.map(x => `<span>${x}</span>`).join(" ")}</p>
        </div>`).join("");
    }
    // cookie policy table (solo en /cookies)
    const ckRows = $("#cookie-rows");
    if (ckRows && t.cookiesPage) {
      ckRows.innerHTML = t.cookiesPage.rows.map(r =>
        `<tr><td>${r.name}</td><td>${r.provider}</td><td>${r.purpose}</td><td>${r.duration}</td></tr>`
      ).join("");
    }
  }

  function applyLang(l) {
    lang = l;
    const t = window.I18N[l];
    html.setAttribute("lang", l);
    try { localStorage.setItem("ss-lang", l); } catch (e) {}
    // static text nodes
    $$("[data-i18n]").forEach(el => {
      const val = get(t, el.getAttribute("data-i18n"));
      if (val != null) el.textContent = val;
    });
    // nombres de los botones sin texto (lectores de pantalla)
    $$("[data-i18n-aria]").forEach(el => {
      const val = get(t, el.getAttribute("data-i18n-aria"));
      if (val != null) el.setAttribute("aria-label", val);
    });
    // título de la pestaña en /cookies, en el idioma elegido
    if ($("#cookie-rows") && t.cookiesPage) document.title = `${t.cookiesPage.title} — Sergi Sagrera`;
    renderDynamic(t);
    observeReveals();
    // mark active lang button
    $$("#lang button").forEach(b => {
      const on = b.dataset.lang === l;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    // make already-visible sections reveal immediately (avoid blank after re-render)
    requestAnimationFrame(() => revealVisible());
  }

  $$("#lang button").forEach(b =>
    b.addEventListener("click", () => applyLang(b.dataset.lang))
  );

  /* ---------- REVEAL ON SCROLL ---------- */
  let revealObserver;
  function observeReveals() {
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          revealObserver.unobserve(e.target);
        }
      });
    // umbral 0: aparece en cuanto su borde de arriba entra en el 92 % de la ventana, como en
    // revealVisible(). Con 0.12 la tabla de experiencia (un solo bloque de ~1.900 px en el móvil)
    // no llegaba a verse en pantallas muy bajas (zoom al 400 %) y se quedaba invisible
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    $$(".reveal:not(.in)").forEach(el => revealObserver.observe(el));
  }
  function revealVisible() {
    const vh = window.innerHeight;
    $$(".reveal:not(.in)").forEach(el => {
      if (el.getBoundingClientRect().top < vh * 0.92) el.classList.add("in");
    });
  }

  /* ---------- NAV SCROLL STATE + PROGRESS ---------- */
  const nav = $("#nav");
  const progress = $("#progress");
  function onScroll() {
    const y = window.scrollY;
    if (nav) nav.classList.toggle("scrolled", y > 30);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- BURGER ---------- */
  const burger = $("#burger");
  const navlinks = $("#navlinks");
  if (burger && navlinks) {
    const setOpen = (open) => {
      navlinks.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    };
    // los enlaces van antes del botón en el HTML: al abrir, el foco pasa al primero
    // (si no, con el teclado el siguiente Tab saltaba a la portada)
    burger.addEventListener("click", () => {
      const open = !navlinks.classList.contains("open");
      setOpen(open);
      if (open) navlinks.querySelector("a").focus({ preventScroll: true });
    });
    $$("#navlinks a").forEach(a => a.addEventListener("click", () => setOpen(false)));
    // Escape cierra el menú y devuelve el foco al botón
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navlinks.classList.contains("open")) { setOpen(false); burger.focus(); }
    });
  }

  /* ---------- CUSTOM CURSOR ---------- */
  // punto rojo que sigue al ratón y se convierte en anillo sobre lo que se puede pulsar.
  // El CSS solo lo muestra con ratón (pointer: fine); en pantallas táctiles no aparece
  const cursor = $("#cursor");
  const PRESSABLE = "a[href], button, label, input, select, textarea, summary, [role='button'], h1.hero[data-egg]";
  if (cursor) {
    document.addEventListener("mousemove", (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
      cursor.classList.remove("out");
      // a partir del primer movimiento se oculta el cursor del sistema (ver CSS)
      if (!html.classList.contains("has-cursor")) html.classList.add("has-cursor");
    }, { passive: true });
    document.addEventListener("mouseover", (e) => {
      cursor.classList.toggle("big", !!(e.target.closest && e.target.closest(PRESSABLE)));
    });
    document.addEventListener("mouseout", (e) => { if (!e.relatedTarget) cursor.classList.add("out"); });
  }

  /* ---------- YEAR ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- HERO TYPEWRITER + EASTER EGG ---------- */
  const NAME = ["Sergi", "Sagrera"];
  // guiños que aparecen al pulsar el nombre (línea blanca / línea acento)
  const EGGS = [
    ["¡Hola!", "👋"],
    ["{ code:", "true }"],
    ["console", ".log('hey')"],
    ["café", "+ código ☕"],
    ["Hola", "mundo 🌍"],
    ["print(", "'Hola mundo')"]
  ];
  const TYPE = 75, ERASE = 38, HOLD = 1100;
  let heroBusy = false;
  // guiño en marcha, pausa incluida: los clics se ignoran hasta que vuelve el nombre
  // (si no, un clic durante la pausa arrancaba otra secuencia y las dos pintaban a la vez)
  let eggOn = false;

  function heroEls() {
    return {
      l1: $(".hero .linewrap:nth-child(1) .line"),
      em: $(".hero em"),
      bar: $(".hero .cursor-bar")
    };
  }

  function typeHero() {
    const { l1, em, bar } = heroEls();
    if (!l1 || !em || !bar) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { paint(l1, em, bar, NAME[0], NAME[1], 2); return; }
    typeSeq(NAME[0], NAME[1], 300);
    // easter egg: al pulsar el nombre se reescribe con un guiño y vuelve
    const h1 = l1.closest("h1");
    if (h1 && !h1.dataset.egg) {
      h1.dataset.egg = "1";
      h1.style.cursor = "pointer";
      h1.addEventListener("click", playEgg);
    }
  }

  // pinta ambas líneas y coloca el caret en la línea indicada (1 ó 2)
  function paint(l1, em, bar, a, b, caretLine) {
    l1.textContent = a;
    em.textContent = b;
    (caretLine === 1 ? l1 : em).appendChild(bar);
  }

  function caretSteady(bar, on) {
    bar.style.animation = on ? "none" : "";
    bar.style.opacity = on ? "1" : "";
  }

  // si la frase no cabe en su columna, se reduce lo justo (--fit) en vez de saltar
  // de línea o pasar por encima de la foto; el nombre cabe y se queda a 1
  let heroText = NAME;
  function fitHero() {
    const h1 = $("h1.hero");
    if (!h1 || !h1.clientWidth) return;
    const probe = document.createElement("span");
    probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap";
    h1.appendChild(probe);
    const width = (s) => { probe.textContent = s; return probe.getBoundingClientRect().width; };
    const caret = 0.12 * parseFloat(getComputedStyle(h1).fontSize);
    const need = Math.max(width(heroText[0]), width(heroText[1])) + caret;
    probe.remove();
    const room = h1.clientWidth;
    h1.style.setProperty("--fit", need > room ? (room / need).toFixed(3) : "1");
  }
  // la primera medida puede hacerse antes de que cargue Space Grotesk
  if (document.fonts) document.fonts.ready.then(fitHero);

  // escribe (a,b) desde vacío; al acabar llama a cb
  function typeSeq(a, b, startDelay, cb) {
    const { l1, em, bar } = heroEls();
    if (!l1 || !em || !bar) return;
    heroBusy = true;
    caretSteady(bar, true);
    paint(l1, em, bar, "", "", 1);
    heroText = [a, b];
    fitHero();
    // por caracteres completos y no por unidades UTF-16: así 👋 y 🌍 no salen partidos («�»)
    const A = Array.from(a), B = Array.from(b);
    let i = 0, j = -1;
    const step = () => {
      if (i < A.length) { i++; paint(l1, em, bar, A.slice(0, i).join(""), "", 1); setTimeout(step, TYPE); }
      else if (j < 0) { j = 0; paint(l1, em, bar, a, "", 2); setTimeout(step, 130); }
      else if (j < B.length) { j++; paint(l1, em, bar, a, B.slice(0, j).join(""), 2); setTimeout(step, TYPE); }
      else { heroBusy = false; caretSteady(bar, false); if (cb) cb(); }
    };
    setTimeout(step, startDelay || 0);
  }

  // borra (a,b) hasta vaciar; al acabar llama a cb
  function eraseSeq(a, b, cb) {
    const { l1, em, bar } = heroEls();
    if (!l1 || !em || !bar) return;
    heroBusy = true;
    caretSteady(bar, true);
    const A = Array.from(a), B = Array.from(b);
    let bi = B.length, ai = A.length;
    const step = () => {
      if (bi > 0) { bi--; paint(l1, em, bar, a, B.slice(0, bi).join(""), bi > 0 ? 2 : 1); setTimeout(step, ERASE); }
      else if (ai > 0) { ai--; paint(l1, em, bar, A.slice(0, ai).join(""), "", 1); setTimeout(step, ERASE); }
      else if (cb) cb();
    };
    step();
  }

  function playEgg() {
    if (heroBusy || eggOn) return;
    eggOn = true;
    const egg = EGGS[Math.floor(Math.random() * EGGS.length)];
    // borra el nombre → escribe el guiño → espera → borra → reescribe el nombre
    eraseSeq(NAME[0], NAME[1], () => {
      typeSeq(egg[0], egg[1], 120, () => {
        setTimeout(() => {
          eraseSeq(egg[0], egg[1], () => {
            typeSeq(NAME[0], NAME[1], 120, () => { eggOn = false; });
          });
        }, HOLD);
      });
    });
  }

  /* ---------- COOKIE CONSENT ---------- */
  // usa el validador del <head> (respeta la caducidad de 12 meses) si está
  function readConsent() {
    if (typeof window.__gaValidConsent === "function") return window.__gaValidConsent();
    try { return JSON.parse(localStorage.getItem("ss-consent") || "null"); } catch (e) { return null; }
  }
  function initConsent() {
    const banner = $("#cookie-banner");
    if (!banner) return;
    const prefs = $("#ck-prefs");
    const toggle = $("#ck-analytics");
    const saveBtn = $("#ck-save");
    const configBtn = $("#ck-config");

    // botón del pie que lo ha reabierto: al cerrar, el foco vuelve a él
    let opener = null;
    // mientras el banner está abierto se deja sitio debajo (scroll-padding y relleno del body)
    // para que no tape lo que recibe el foco con el teclado, tampoco al final de la página
    const room = () => {
      const h = banner.hidden ? "" : banner.offsetHeight + 24 + "px";
      html.style.scrollPaddingBottom = h;
      document.body.style.paddingBottom = h;
    };
    // al abrir «Configurar» o cambiar de idioma el banner cambia de alto
    if (window.ResizeObserver) new ResizeObserver(room).observe(banner);
    const show = () => { banner.hidden = false; room(); };
    const hide = () => {
      banner.hidden = true;
      room();
      if (opener) { opener.focus({ preventScroll: true }); opener = null; }
    };
    // al retirar la analítica se borran las cookies que GA ya hubiera puesto (_ga y _ga_XXXX).
    // GA las pone en el dominio principal (.sergisagrera.com), así que se borran en cada nivel
    const clearGa = () => {
      const parts = location.hostname.split(".");
      const domains = [""];
      for (let i = 0; i < parts.length - 1; i++) domains.push(";domain=." + parts.slice(i).join("."));
      document.cookie.split(";").map(c => c.split("=")[0].trim()).filter(n => /^_ga(_|$)/.test(n))
        .forEach(n => domains.forEach(d => { document.cookie = n + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/" + d; }));
    };
    const openPrefs = () => {
      const s = readConsent();
      if (toggle) toggle.checked = !!(s && s.analytics);
      if (prefs) prefs.hidden = false;
      if (saveBtn) saveBtn.hidden = false;
      if (configBtn) configBtn.hidden = true;
    };

    function apply(analytics) {
      try {
        localStorage.setItem("ss-consent", JSON.stringify({ analytics: !!analytics, ts: Date.now() }));
      } catch (e) {}
      // si se retira con gtag.js ya cargado, seguiría mandando eventos sin cookies: con esta
      // marca de Google deja de enviar nada en esta visita (al volver a aceptar se reactiva)
      if (window.__gaId) window["ga-disable-" + window.__gaId] = !analytics;
      if (window.gtag) {
        window.gtag("consent", "update", {
          analytics_storage: analytics ? "granted" : "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied"
        });
      }
      // con la analítica aceptada se carga gtag.js (hasta entonces no está en la página)
      if (analytics && window.__gaLoad) window.__gaLoad();
      if (!analytics) clearGa();
      hide();
    }

    const accept = $("#ck-accept");
    const reject = $("#ck-reject");
    if (accept) accept.addEventListener("click", () => apply(true));
    if (reject) reject.addEventListener("click", () => apply(false));
    // «Configurar» se oculta al abrir las preferencias: el foco pasa al interruptor para no perderse
    if (configBtn) configBtn.addEventListener("click", () => {
      openPrefs();
      if (toggle) toggle.focus({ preventScroll: true });
    });
    if (saveBtn) saveBtn.addEventListener("click", () => apply(toggle && toggle.checked));

    // reabrir desde el pie de página; el foco pasa al banner (va primero en el HTML)
    $$("[data-cookie-open]").forEach(el => el.addEventListener("click", (e) => {
      e.preventDefault();
      openPrefs();
      show();
      opener = el;
      if (toggle) toggle.focus({ preventScroll: true });
    }));

    // primera visita (sin decisión guardada) → mostrar banner
    if (!readConsent()) show();
  }

  /* ---------- INIT ---------- */
  applyLang(lang);
  onScroll();
  requestAnimationFrame(() => document.body.classList.add("loaded"));
  setTimeout(revealVisible, 200);
  typeHero();
  initConsent();
})();
