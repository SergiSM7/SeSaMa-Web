import { defineConfig } from 'astro/config'

import robotsTxt from "astro-robots-txt"

// https://astro.build/config
export default defineConfig({
  // sin sitemap: la web no genera ninguno y anunciarlo daba un 404 en Search Console
  integrations: [robotsTxt({ sitemap: false })],
  site: 'https://sergisagrera.com/',
  // las páginas se publican como carpetas (/cookies/). Cloudflare redirige /cookies → /cookies/ con
  // un 307, así que los enlaces internos llevan la barra; con 'always', `astro dev` da 404 si falta
  trailingSlash: 'always'
})
