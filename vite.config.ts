import { existsSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { certifications } from './src/data/certifications.ts'
import { projects } from './src/data/projects.ts'
import { publicAsset, publicSrcSet } from './src/utils/assets.ts'

/**
 * Stops the build with a clear message when a certification or project image in src/data
 * points to a file that is not in /public (otherwise the live site shows a broken image).
 */
function checkImages(): Plugin {
  return {
    name: 'portfolio-check-images',
    apply: 'build',
    buildStart() {
      const refs = [
        ...certifications.flatMap((c) => (c.image ? [{ owner: `Certification "${c.title}"`, path: c.image }] : [])),
        ...projects.flatMap((p) => [
          ...(p.thumbnail ? [{ owner: `Project "${p.title}"`, path: p.thumbnail }] : []),
          ...(p.thumbnailSrcSet ? publicSrcSet(p.thumbnailSrcSet).split(', ').map((e) => ({ owner: `Project "${p.title}"`, path: e.split(' ')[0] })) : []),
        ]),
      ]
      const missing = refs.filter(({ path }) => {
        const url = publicAsset(path)
        return url.startsWith('/') && !url.startsWith('//') && !existsSync(fileURLToPath(new URL(`./public${decodeURI(url)}`, import.meta.url)))
      })
      if (missing.length) {
        this.error(
          'Image file not found in /public:\n' +
            missing.map(({ owner, path }) => `  - ${owner}: "${path}" (expected public${publicAsset(path)})`).join('\n') +
            '\nCheck the file name (it is case-sensitive on the server) and that the file is committed.',
        )
      }
    },
  }
}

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
    plugins: [react(), tailwindcss(), seo(siteUrl), checkImages()],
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
            groups: [
              { name: 'vendor', test: /node_modules[\\/](react|react-dom|scheduler|react-router|@remix-run|cookie|set-cookie-parser)[\\/]/ },
              // three.js + React Three Fiber: only downloaded when a 3D scene loads (after the first paint).
              { name: 'three', test: /node_modules[\\/](three|@react-three|its-fine|zustand|suspend-react|react-use-measure)[\\/]/ },
            ],
          },
        },
      },
    },
  }
})
