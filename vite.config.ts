import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { projects } from './src/data/projects.ts'

/**
 * Injects the public site URL into index.html (canonical / Open Graph tags)
 * and emits robots.txt + sitemap.xml at build time. The sitemap lists the home page
 * plus every real (non-placeholder) project that has a case-study page.
 * Set VITE_SITE_URL in .env (or in your hosting provider's environment variables).
 */
function seo(siteUrl: string): Plugin {
  const url = siteUrl.replace(/\/+$/, '')
  const pages = [
    { path: '/', priority: '1.0' },
    ...projects.filter((p) => !p.isPlaceholder && p.caseStudy).map((p) => ({ path: `/projects/${p.slug}`, priority: '0.8' })),
  ]
  return {
    name: 'portfolio-seo',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', url)
    },
    generateBundle() {
      if (this.environment.name !== 'client') return
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${url}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = env.VITE_SITE_URL || 'https://myat-thu-hein.vercel.app'

  return {
    plugins: [react(), tailwindcss(), seo(siteUrl)],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    build: {
      target: 'es2022',
      cssCodeSplit: true,
      rolldownOptions: {
        output: {
          // Long-term-cacheable vendor chunk, separate from frequently-edited content.
          codeSplitting: {
            groups: [{ name: 'vendor', test: /node_modules[\\/](react|react-dom|scheduler|react-router|@remix-run|cookie|set-cookie-parser)[\\/]/ }],
          },
        },
      },
    },
  }
})
