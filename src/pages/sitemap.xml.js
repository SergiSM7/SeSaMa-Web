// /sitemap.xml: la portada y las páginas de proyecto. /cookies/ y la 404 no, porque van con noindex.
// robots.txt la anuncia (astro.config.mjs)
import { CASOS } from "../scripts/casos.js"

export function GET({ site }) {
  const paths = ["/", ...Object.keys(CASOS).map((slug) => `/proyectos/${slug}/`)]
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join("\n")
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } })
}
