/**
 * Renders the social preview image (shown when the site is shared on LinkedIn, Facebook, LINE …):
 *   public/og-image.jpg  ←  scripts/templates/og-image.html
 *
 * Run after editing the template:   npm run og
 * Needs Playwright with Chromium (one-time):  npm i -D playwright && npx playwright install chromium
 *
 * The CV itself is your own PDF in public/cv (see `cv` in src/data/personalInfo.ts).
 */
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))

let chromium
try {
  ;({ chromium } = await import('playwright'))
} catch {
  console.error('Playwright is not installed. Run:  npm i -D playwright && npx playwright install chromium')
  process.exit(1)
}

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  await page.goto(pathToFileURL(path.join(root, 'scripts', 'templates', 'og-image.html')).href, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: path.join(root, 'public', 'og-image.jpg'), type: 'jpeg', quality: 88 })
  console.log('✓ public/og-image.jpg')
} finally {
  await browser.close()
}
