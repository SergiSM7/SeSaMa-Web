import { defineConfig } from 'astro/config'

import robotsTxt from "astro-robots-txt"

// https://astro.build/config
export default defineConfig({
  // robots.txt anuncia /sitemap.xml, que sale de src/pages/sitemap.xml.js (la portada y las páginas de
  // proyecto que van a Google)
  integrations: [robotsTxt({ sitemap: true, sitemapBaseFileName: "sitemap" })],
  site: 'https://sergisagrera.com/',
  // las páginas se publican como carpetas (/cookies/). Cloudflare redirige /cookies → /cookies/ con
  // un 307, así que los enlaces internos llevan la barra; con 'always', `astro dev` da 404 si falta
  trailingSlash: 'always'
})
