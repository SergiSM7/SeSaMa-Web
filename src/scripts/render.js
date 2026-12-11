// HTML de las partes que salen de i18n.js. Lo usan Astro (al generar la página, en castellano)
// y app.js (al cambiar de idioma): el marcado es siempre el mismo

// cinta
export function marqueeHTML(t) {
  const items = t.marquee.map(x => `<span class="marquee-item">${x}</span>`).join("");
  return items + items; // duplicate for seamless loop
}

// experiencia: una fila por puesto (fechas · empresa · puesto · funciones).
// Si la empresa es la misma que en la fila anterior, solo la leen los lectores de pantalla.
export function timelineHTML(t) {
  const items = t.experience.items;
  return items.map((it, i) => {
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

// Ancho de la ventana del proyecto: 90vw hasta 900 px, 52vw hasta 1000, 59vw hasta 1440 y 853 px
// a partir de ahí (medido en Chrome). Las capturas grandes miden 1706 px, el doble de 853 (las de
// Daniel Esteban y ACF, 1200)
const SHOT_SIZES = "(max-width: 900px) 90vw, (max-width: 1000px) 52vw, (max-width: 1440px) 59vw, 853px";

// Cada captura está en WebP entera (p.shot, de p.shotW px de ancho, y a 853 px) y recortada a lo
// que enseña la ventana (la parte de arriba, en 15:8): -arriba y -arriba-853. Con ratón, la captura
// baja al pasar por encima y hace falta entera; en pantallas táctiles y con movimiento reducido no se
// mueve, así que basta el recorte (en móvil, unos 125 KB en pantallas 2x y 230 KB en las de 3x, en vez
// de 1,4 MB)
function shotHTML(p) {
  return pictureHTML(p.shot, p.shotW, 853, SHOT_SIZES, p.img);
}
// la captura (file, de w px de ancho) también está a `small` px: file-<small>.webp, y los recortes
// -arriba.webp y -arriba-<small>.webp. La primera de la página de proyecto se ve al entrar (en
// escritorio es lo más grande, el LCP): sin lazy y con prioridad alta
function pictureHTML(file, w, small, sizes, alt, lazy = true) {
  const base = file.replace(/\.webp$/, "");
  const load = lazy ? ' loading="lazy"' : ' fetchpriority="high"';
  return `<picture>`
    + `<source media="(hover: none), (prefers-reduced-motion: reduce)" srcset="${base}-arriba-${small}.webp ${small}w, ${base}-arriba.webp ${w}w" sizes="${sizes}" />`
    + `<img src="${file}" srcset="${base}-${small}.webp ${small}w, ${file} ${w}w" sizes="${sizes}" alt="${alt}"${load} decoding="async" />`
    + `</picture>`;
}

// barra de la ventana: puntos, candado y dirección (sin protocolo ni barra final)
const LOCK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>`;
function barHTML(address, dots = true) {
  return `<div class="browser-bar" aria-hidden="true">`
    + (dots ? `<div class="browser-dots"><span></span><span></span><span></span></div>` : "")
    + `<div class="browser-url">${LOCK}<span>${address}</span></div></div>`;
}

// proyectos: nombre grande, datos en columna y captura grande en una ventana de navegador
export function projectsHTML(t) {
  return t.projects.items.map((p) => {
    const links = [];
    // el nombre del proyecto va oculto dentro del enlace: los lectores de pantalla y los buscadores leen
    // «Visitar web (DECOWOOD®)» y no cuatro «Visitar web» iguales. Entre paréntesis y no con dos puntos:
    // Chrome pone un espacio delante del texto oculto («Visitar web : …»)
    const who = `<span class="vh"> (${p.name})</span>`;
    // con página propia (/proyectos/<page>/), su enlace va primero
    const page = p.page ? `/proyectos/${p.page}/` : "";
    if (page) links.push(`<a class="proj-link" href="${page}">${t.projects.case}${who}<span class="arr arr-in" aria-hidden="true">→</span></a>`);
    if (p.url) links.push(`<a class="proj-link" href="${p.url}" target="_blank" rel="noopener">${t.projects.view}${who}<span class="arr" aria-hidden="true">↗</span></a>`);
    if (p.code) links.push(`<a class="proj-link" href="${p.code}" target="_blank" rel="noopener">${t.projects.code}${who}<span class="arr" aria-hidden="true">↗</span></a>`);
    // dirección de la barra: la web sin protocolo ni barra final, o github.com si solo hay código.
    // Si no hay ninguna de las dos, el nombre del proyecto y sin candado. Con address, la de la captura:
    // la de Marta es de la web en castellano, aunque «Visitar web» lleve a la del idioma elegido
    const domain = p.address || (p.url ? p.url.replace(/^https?:\/\//, "").replace(/\/$/, "") : (p.code ? "github.com" : p.name));
    const lock = p.url || p.code ? LOCK : "";
    // captura larga que baja al pasar el ratón; si no hay, un texto en su lugar.
    // El texto alternativo describe la captura en el idioma elegido (el nombre ya está en el título)
    const media = p.shot ? shotHTML(p) : `<span class="ph">${p.img}</span>`;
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
            ${page
              // con página propia, la ventana también lleva a ella (con el ratón o el dedo). Fuera del
              // tabulador y de los lectores de pantalla: «Ver proyecto» ya lleva a la misma página
              ? `<a class="proj-media" href="${page}" tabindex="-1" aria-hidden="true">`
              : `<div class="proj-media">`}
              <div class="browser-bar" aria-hidden="true">
                <div class="browser-dots"><span></span><span></span><span></span></div>
                <div class="browser-url">${lock}<span>${domain}</span></div>
              </div>
              <div class="proj-shot">${media}</div>
            ${page ? "</a>" : "</div>"}
          </div>
        </article>`;
  }).join("");
}

// stack
export function stackHTML(t) {
  return t.stack.groups.map(g => `
        <div class="stack-row grid reveal">
          <h3>${g.title}</h3>
          <p class="stack-items">${g.items.map(x => `<span>${x}</span>`).join(" ")}</p>
        </div>`).join("");
}

// página de proyecto (/proyectos/<slug>/). c sale de casos.js (datos y textos en los tres idiomas),
// l es el idioma y t, los textos de i18n.js. Como en la portada, los datos van en las columnas 1-4 y
// el texto y las capturas de la 5 a la 12; las ventanas y sus capturas son las de los proyectos.
// Las del móvil se ven, como mucho, a 266 px: tres en la columna de 853 px
const PHONE_SIZES = "(max-width: 900px) 29vw, (max-width: 1000px) 16vw, (max-width: 1440px) 18vw, 266px";

export function caseHTML(c, l, t) {
  const x = c[l] || c.es;
  const u = t.caseUI;
  // sin textos en este idioma salen los de castellano: solo ellos llevan lang="es" (las etiquetas de
  // i18n.js siguen en el idioma elegido)
  const langEs = c[l] ? "" : ' lang="es"';
  // «Visitar web»: la portada de la web en el idioma elegido
  const site = `<a class="proj-link" href="${x.url || c.es.url}" target="_blank" rel="noopener">${t.projects.view}<span class="vh"> (${c.name})</span><span class="arr" aria-hidden="true">↗</span></a>`;
  // las tecnologías, al final: en el móvil los datos van en dos columnas y ellas, a todo el ancho
  const facts = [
    // «2023 - 2026» se escribe «2023–2026», como en la ficha de la portada
    [u.year, c.year.replace(/\s*-\s*/g, "–")],
    [u.kind, x.kind, langEs],
    [u.role, x.role, langEs],
    [u.langs, x.langs, langEs],
    [u.tech, c.tech.map(s => `<span>${s}</span>`).join(" ")]
  ].map(([k, v, a = ""]) => `<div><dt>${k}</dt><dd${a}>${v}</dd></div>`).join("");

  // la primera captura se ve al entrar: sin lazy y sin la entrada al hacer scroll
  let first = true;
  const blocks = c.layout.map((key) => {
    if (key.startsWith("shot:")) {
      const id = key.slice(5), s = c.shots[id], cap = x.shots[id];
      const html = `
            <figure class="case-fig${first ? "" : " reveal"}">
              <div class="case-win">${barHTML(s.address)}<div class="proj-shot">${pictureHTML(s.file, s.w, 853, SHOT_SIZES, cap.alt, !first)}</div></div>
              <figcaption>${cap.caption}</figcaption>
            </figure>`;
      first = false;
      return html;
    }
    if (key === "phones") {
      const phones = c.phones.map((s, i) =>
        `<div class="case-phone">${barHTML(s.address, false)}<div class="phone-shot">${pictureHTML(s.file, s.w, s.w / 2, PHONE_SIZES, x.phones.alt[i])}</div></div>`
      ).join("");
      return `
            <figure class="case-fig reveal">
              <div class="case-phones">${phones}</div>
              <figcaption>${x.phones.caption}</figcaption>
            </figure>`;
    }
    // apartado de texto: título y párrafos, o una lista
    const s = x.sections[key];
    const body = s.list
      ? `<ul class="case-list">${s.list.map(li => `<li>${li}</li>`).join("")}</ul>`
      : s.p.map(p => `<p>${p}</p>`).join("");
    return `
            <section class="case-sec reveal">
              <h2>${s.h}</h2>
              ${body}
            </section>`;
  }).join("");

  return `
      <div class="wrap">
        <a class="case-back" href="/#projects"><span class="arr" aria-hidden="true">←</span>${u.back}</a>
        <h1 class="h2 case-title">${c.name}</h1>
        <div class="case-body grid">
          <p class="case-lead"${langEs}>${x.lead}</p>
          <div class="case-data">
            <dl class="case-facts">${facts}</dl>
            <div class="proj-links">${site}</div>
          </div>
          <div class="case-main"${langEs}>${blocks}
          </div>
        </div>
        <div class="case-end">
          <a class="proj-link" href="/#projects"><span class="arr arr-back" aria-hidden="true">←</span>${t.projects.heading}</a>
          ${site}
        </div>
      </div>`;
}

// tabla de la política de cookies (solo en /cookies/)
export function cookieRowsHTML(t) {
  return t.cookiesPage.rows.map(r =>
    `<tr><td>${r.name}</td><td>${r.provider}</td><td>${r.purpose}</td><td>${r.duration}</td></tr>`
  ).join("");
}
