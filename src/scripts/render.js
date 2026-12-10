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
  const base = p.shot.replace(/\.webp$/, "");
  return `<picture>`
    + `<source media="(hover: none), (prefers-reduced-motion: reduce)" srcset="${base}-arriba-853.webp 853w, ${base}-arriba.webp ${p.shotW}w" sizes="${SHOT_SIZES}" />`
    + `<img src="${p.shot}" srcset="${base}-853.webp 853w, ${p.shot} ${p.shotW}w" sizes="${SHOT_SIZES}" alt="${p.img}" loading="lazy" decoding="async" />`
    + `</picture>`;
}

// proyectos: nombre grande, datos en columna y captura grande en una ventana de navegador
export function projectsHTML(t) {
  return t.projects.items.map((p) => {
    const links = [];
    // el nombre del proyecto va oculto dentro del enlace: los lectores de pantalla y los buscadores leen
    // «Visitar web (DECOWOOD®)» y no cuatro «Visitar web» iguales. Entre paréntesis y no con dos puntos:
    // Chrome pone un espacio delante del texto oculto («Visitar web : …»)
    const who = `<span class="vh"> (${p.name})</span>`;
    if (p.url) links.push(`<a class="proj-link" href="${p.url}" target="_blank" rel="noopener">${t.projects.view}${who}<span class="arr" aria-hidden="true">↗</span></a>`);
    if (p.code) links.push(`<a class="proj-link" href="${p.code}" target="_blank" rel="noopener">${t.projects.code}${who}<span class="arr" aria-hidden="true">↗</span></a>`);
    // dirección de la barra: la web sin protocolo ni barra final, o github.com si solo hay código.
    // Si no hay ninguna de las dos, el nombre del proyecto y sin candado
    const domain = p.url ? p.url.replace(/^https?:\/\//, "").replace(/\/$/, "") : (p.code ? "github.com" : p.name);
    const lock = p.url || p.code
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>`
      : "";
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
export function stackHTML(t) {
  return t.stack.groups.map(g => `
        <div class="stack-row grid reveal">
          <h3>${g.title}</h3>
          <p class="stack-items">${g.items.map(x => `<span>${x}</span>`).join(" ")}</p>
        </div>`).join("");
}

// tabla de la política de cookies (solo en /cookies/)
export function cookieRowsHTML(t) {
  return t.cookiesPage.rows.map(r =>
    `<tr><td>${r.name}</td><td>${r.provider}</td><td>${r.purpose}</td><td>${r.duration}</td></tr>`
  ).join("");
}
