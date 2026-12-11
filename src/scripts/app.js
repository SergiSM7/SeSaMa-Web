/* ============================================================
   Sergi Sagrera — Portfolio · app.js
   ============================================================ */
import { I18N } from "./i18n.js";
import { marqueeHTML, timelineHTML, projectsHTML, stackHTML, cookieRowsHTML, caseHTML } from "./render.js";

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
  // si en esta página no se ha podido guardar algo (el idioma, el tema o las cookies), lo que muestra
  // es más nuevo que lo guardado: al volver con Atrás o Adelante no se recarga (ver ATRÁS / ADELANTE)
  let unsaved = false;
  function setTheme(t, fromUser) {
    html.setAttribute("data-theme", t);
    if (themeBtn) themeBtn.innerHTML = t === "dark" ? SUN : MOON;
    if (fromUser) {
      userPickedTheme = true;
      try { localStorage.setItem("ss-theme", t); } catch (e) { unsaved = true; }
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
  if (!I18N[lang]) lang = "es";

  // página de proyecto: sus textos en los tres idiomas vienen en un JSON de la propia página
  // (casos.js), así no pesan en las demás
  const caseData = (() => {
    const el = $("#case-data");
    if (!el) return null;
    try { return JSON.parse(el.textContent); } catch (e) { return null; }
  })();

  function renderDynamic(t) {
    const mq = $("#marquee");
    if (mq) mq.innerHTML = marqueeHTML(t);
    const tl = $("#timeline");
    if (tl) tl.innerHTML = timelineHTML(t);
    const pl = $("#projects-list");
    if (pl) pl.innerHTML = projectsHTML(t);
    const sg = $("#stack-groups");
    if (sg) sg.innerHTML = stackHTML(t);
    const ckRows = $("#cookie-rows");
    if (ckRows && t.cookiesPage) ckRows.innerHTML = cookieRowsHTML(t);
    const cs = $("#case");
    if (cs && caseData) cs.innerHTML = caseHTML(caseData, lang, t);
  }
  // idioma en el que viene pintado el HTML (Astro lo genera en castellano con render.js)
  let painted = html.getAttribute("lang") || "es";

  function applyLang(l) {
    lang = l;
    const t = I18N[l];
    html.setAttribute("lang", l);
    try { localStorage.setItem("ss-lang", l); } catch (e) { unsaved = true; }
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
    // título de la pestaña en el idioma elegido: /cookies/, la página 404, las de proyecto y la portada
    if ($("#cookie-rows") && t.cookiesPage) document.title = `${t.cookiesPage.title} — Sergi Sagrera`;
    else if ($("#not-found") && t.notFound) document.title = `${t.notFound.title} — Sergi Sagrera`;
    else if (caseData) document.title = (caseData[l] || caseData.es).title;
    else if ($("#hero") && t.title) document.title = t.title;
    if (l !== painted) { renderDynamic(t); painted = l; }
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
    if (!l1 || !em || !bar) {
      // sin portada (/cookies/, la 404) no hay nombre que escribir: fuera la clase del head
      document.documentElement.classList.remove("typing");
      return;
    }
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      document.documentElement.classList.remove("typing");
      paint(l1, em, bar, NAME[0], NAME[1], Infinity, Infinity, 2);
      return;
    }
    typeSeq(NAME[0], NAME[1], 300);
    // easter egg: al pulsar el nombre se reescribe con un guiño y vuelve
    const h1 = l1.closest("h1");
    if (h1 && !h1.dataset.egg) {
      h1.dataset.egg = "1";
      h1.style.cursor = "pointer";
      h1.addEventListener("click", playEgg);
    }
  }

  // pinta las dos líneas con n1 y n2 caracteres visibles y el caret en la línea indicada (1 ó 2).
  // Los que faltan no se borran: quedan en el DOM, transparentes (.type-rest), así el h1 siempre
  // contiene el texto completo (buscadores que pintan la página a media animación, lectores de pantalla)
  function fill(el, s, n, bar) {
    const chars = Array.from(s);
    el.textContent = chars.slice(0, n).join("");
    if (bar) el.appendChild(bar);
    if (n < chars.length) {
      const rest = document.createElement("span");
      rest.className = "type-rest";
      rest.textContent = chars.slice(n).join("");
      el.appendChild(rest);
    }
  }
  function paint(l1, em, bar, a, b, n1, n2, caretLine) {
    fill(l1, a, n1, caretLine === 1 ? bar : null);
    fill(em, b, n2, caretLine === 2 ? bar : null);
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
    paint(l1, em, bar, a, b, 0, 0, 1);
    // ya con todas las letras transparentes: el script del head lo ocultaba hasta ahora (clase typing)
    document.documentElement.classList.remove("typing");
    heroText = [a, b];
    fitHero();
    // por caracteres completos y no por unidades UTF-16: así 👋 y 🌍 no salen partidos («�»)
    const A = Array.from(a), B = Array.from(b);
    let i = 0, j = -1;
    const step = () => {
      if (i < A.length) { i++; paint(l1, em, bar, a, b, i, 0, 1); setTimeout(step, TYPE); }
      else if (j < 0) { j = 0; paint(l1, em, bar, a, b, Infinity, 0, 2); setTimeout(step, 130); }
      else if (j < B.length) { j++; paint(l1, em, bar, a, b, Infinity, j, 2); setTimeout(step, TYPE); }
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
      if (bi > 0) { bi--; paint(l1, em, bar, a, b, Infinity, bi, bi > 0 ? 2 : 1); setTimeout(step, ERASE); }
      else if (ai > 0) { ai--; paint(l1, em, bar, a, b, ai, 0, 1); setTimeout(step, ERASE); }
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
  // decisión que aplica la página: si se aceptó la analítica, o "" si aún no hay ninguna (banner abierto)
  let decided = "";
  function initConsent() {
    const prev = readConsent();
    decided = prev ? !!prev.analytics : "";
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
      decided = !!analytics;
      try {
        localStorage.setItem("ss-consent", JSON.stringify({ analytics: !!analytics, ts: Date.now() }));
      } catch (e) { unsaved = true; }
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

    // reabrir desde el pie de página; el foco pasa al banner (va primero en el HTML). En el HTML,
    // «Cookies» es un enlace a la política para quien no tiene JavaScript; aquí pasa a ser un botón,
    // que es lo que hace: abrir las preferencias en la misma página. Así lo anuncian los lectores de
    // pantalla y se abre también con la barra espaciadora
    $$("[data-cookie-open]").forEach(link => {
      const el = document.createElement("button");
      el.type = "button";
      [...link.attributes].forEach(a => { if (a.name !== "href") el.setAttribute(a.name, a.value); });
      el.textContent = link.textContent;
      // si ya tenía el foco (con Mayúsculas+Tab antes de que cargara este script), lo conserva
      const focused = document.activeElement === link;
      link.replaceWith(el);
      if (focused) el.focus({ preventScroll: true });
      el.addEventListener("click", () => {
        openPrefs();
        show();
        opener = el;
        if (toggle) toggle.focus({ preventScroll: true });
      });
    });

    // primera visita (sin decisión guardada) → mostrar banner
    if (!prev) show();
  }

  /* ---------- INIT ---------- */
  applyLang(lang);
  onScroll();
  setTimeout(revealVisible, 200);
  typeHero();
  initConsent();

  /* ---------- ATRÁS / ADELANTE ---------- */
  // al volver con Atrás o Adelante, el navegador puede devolver la página tal como se dejó (bfcache),
  // sin ejecutar nada. Si mientras tanto se ha cambiado el idioma, el tema o las cookies en otra
  // página o en otra pestaña, lo que muestra ya no es lo guardado: se recarga para aplicarlo, y para
  // cargar o no Google Analytics según la decisión nueva. Si no ha cambiado nada, o se ha cambiado y
  // se ha vuelto a lo de antes, se queda como está
  const outdated = () => {
    try {
      // solo cuenta lo que hay guardado: sin tema guardado, la página ya sigue el del sistema por su
      // cuenta
      const l = localStorage.getItem("ss-lang");
      const t = localStorage.getItem("ss-theme");
      const c = localStorage.getItem("ss-consent");
      // de las cookies solo cuenta si se aceptó la analítica: la fecha cambia cada vez que se guarda,
      // aunque se guarde lo mismo. Si la decisión ha caducado, readConsent() devuelve null y, al
      // recargar, vuelve a salir el banner
      const d = readConsent();
      return !!(l && (I18N[l] ? l : "es") !== lang)
        || !!(t && t !== html.getAttribute("data-theme"))
        || !!(c && (d ? !!d.analytics : "") !== decided);
    } catch (e) { return false; }
  };
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    // un tema guardado en otra página manda sobre el del sistema, como al cargar
    try { if (localStorage.getItem("ss-theme")) userPickedTheme = true; } catch (err) {}
    // sin conexión, no: la recarga daría la página de error del navegador. Y si en esta página no se
    // pudo guardar algo, tampoco: lo guardado es más viejo que lo que se ve y se perdería lo cambiado
    if (navigator.onLine === false || unsaved || !outdated()) return;
    // sin la almohadilla (#about…): con ella, si el scroll guardado no cabe en la página recargada
    // (ya sin el hueco del banner, o en inglés, que es más corta), el navegador salta a esa sección
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    location.reload();
  });
})();
