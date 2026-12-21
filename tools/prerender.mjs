/**
 * Prerender + SEO artefacts, run after `vite build` (client) and
 * `vite build --ssr src/entry-server.tsx` (server):
 *
 *  1. Injects the rendered HTML into dist/index.html so crawlers that do not
 *     execute JavaScript still see every heading, project, FAQ and link.
 *  2. Replaces the __JSONLD__ placeholder with a full schema.org @graph.
 *  3. Emits /llms.txt (AEO/GEO) and a dated /sitemap.xml.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const ssrEntry = resolve(root, 'dist-ssr/entry-server.js')

const { render, seoJsonLd, llms } = await import(pathToFileURL(ssrEntry).href)

const templatePath = resolve(dist, 'index.html')
let html = readFileSync(templatePath, 'utf8')

const appHtml = render()
const jsonLd = seoJsonLd().replace(/</g, '\\u003c')

if (!html.includes('<!--app-html-->')) {
  throw new Error('dist/index.html is missing the <!--app-html--> marker')
}

html = html.replace('<!--app-html-->', appHtml)
html = html.replace(
  '</head>',
  `    <script type="application/ld+json" id="structured-data">${jsonLd}</script>\n  </head>`,
)
writeFileSync(templatePath, html)

writeFileSync(resolve(dist, 'llms.txt'), llms())

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>https://sushanth-reddy.vercel.app/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>https://sushanth-reddy.vercel.app/og.png</image:loc>
      <image:title>Sushanth Reddy — Software Engineer &amp; AI/ML Developer</image:title>
    </image:image>
  </url>
</urlset>
`
writeFileSync(resolve(dist, 'sitemap.xml'), sitemap)

console.log(`prerendered ${appHtml.length} chars into dist/index.html; wrote llms.txt and sitemap.xml`)
