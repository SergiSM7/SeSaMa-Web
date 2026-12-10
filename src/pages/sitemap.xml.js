// /sitemap.xml: la portada y las páginas de proyecto que van a Google. /cookies/, la 404 y los
// proyectos con noindex (casos.js) no. robots.txt la anuncia (astro.config.mjs)
import { CASOS } from "../scripts/casos.js"

export function GET({ site }) {
  const casos = Object.entries(CASOS).filter(([, c]) => !c.noindex).map(([slug]) => `/proyectos/${slug}/`)
  const paths = ["/", ...casos]
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join("\n")
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } })
}
