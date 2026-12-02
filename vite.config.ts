import { defineConfig, type Plugin } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { APP_NAME } from './src/config'
import { FAQ, SEO } from './src/content'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * Fills the SEO placeholders in index.html from src/content.ts and emits
 * robots.txt + sitemap.xml. Set VITE_SITE_URL (e.g. https://example.com) at
 * build time to enable canonical/OG URLs and the sitemap; without it those
 * tags are dropped rather than pointing at a wrong address.
 */
function seo(): Plugin {
  const site = (process.env.VITE_SITE_URL ?? '').trim().replace(/\/+$/, '')

  return {
    name: 'seo',
    transformIndexHtml(html) {
      const jsonLd = [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: APP_NAME,
          description: SEO.description,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any (web browser)',
          browserRequirements: 'Requires JavaScript',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          ...(site ? { url: `${site}/` } : {}),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ]
      const faqHtml = FAQ.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')

      let out = html
        .replaceAll('__TITLE__', esc(SEO.title))
        .replaceAll('__DESCRIPTION__', esc(SEO.description))
        .replaceAll('__APP_NAME__', esc(APP_NAME))
        .replace('__JSON_LD__', JSON.stringify(jsonLd).replace(/</g, '\\u003c'))
        .replace('__FAQ_NOSCRIPT__', faqHtml)

      out = site
        ? out.replaceAll('__SITE_URL__', site)
        : out.split('\n').filter((l) => !l.includes('__SITE_URL__')).join('\n')
      return out
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`,
      })
      if (site) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`,
        })
      }
    },
  }
}

export default defineConfig({
  // Set VITE_BASE=/repo-name/ when hosting under a sub-path (e.g. GitHub Pages project sites).
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss(), seo()],
  test: { environment: 'node' },
})
