/**
 * Builds the CV and the social preview image from the site's own data:
 *   public/cv/Myat-Thu-Hein-CV.pdf   ← src/data/* (profile, languages, skills, projects, education, certifications …)
 *   public/cv/Myat-Thu-Hein-CV.docx  ← the same content as an editable Word file (scripts/cv-docx.mjs)
 *   public/og-image.jpg              ← scripts/templates/og-image.html
 *
 * Run after editing anything in src/data:   npm run cv
 *
 * Needs Playwright with Chromium (one-time):  npm i -D playwright && npx playwright install chromium
 *
 * The CV is ATS-friendly: one column, real text (no text in images), standard section
 * headings, and links printed as readable URLs. It is laid out for A4 and normally fits
 * on one page; longer content flows onto a second page without cutting entries in half.
 */
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createServer } from 'vite'
import { buildCvDocx } from './cv-docx.mjs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const fileUrl = (...parts) => pathToFileURL(path.join(root, ...parts)).href
const skipOg = process.argv.includes('--cv-only')

let chromium
try {
  ;({ chromium } = await import('playwright'))
} catch {
  console.error('Playwright is not installed. Run:  npm i -D playwright && npx playwright install chromium')
  process.exit(1)
}

/* ---------------------------------------------------------------- data */

// Vite loads the TypeScript data files (with the @/ alias) exactly as the site does.
const vite = await createServer({ root, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false } })
const load = (file) => vite.ssrLoadModule(file)
const [{ personalInfo: info }, { skillCategories }, { projects }, { education }, { strengths }, { certifications }] = await Promise.all([
  load('/src/data/personalInfo.ts'),
  load('/src/data/skills.ts'),
  load('/src/data/projects.ts'),
  load('/src/data/education.ts'),
  load('/src/data/strengths.ts'),
  load('/src/data/certifications.ts'),
])
await vite.close()

/* ------------------------------------------------------------- helpers */

const en = (value) => (typeof value === 'string' ? value : value.en)
const esc = (text) => String(text).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch])
const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '')
const link = (url) => `<a href="${esc(url)}">${esc(bare(url))}</a>`
const ordinal = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth']
const real = (items) => items.filter((item) => !item.isPlaceholder)
const section = (title, body) => (body ? `<section><h2>${title}</h2>${body}</section>` : '')

/* ---------------------------------------------------------------- content */

// One content model feeds both the PDF (HTML below) and the Word file (scripts/cv-docx.mjs),
// so the two versions of the CV always say exactly the same thing.
const portfolioUrl = info.cv.portfolioUrl?.trim()
const school = education[0]

// Technical skills: one "Label: items" row per group, so the text reads naturally to an ATS.
const groupLabels = { frontend: 'Frontend', backend: 'Backend', database: 'Databases', networking: 'Networking' }
const skillRows = []
const tools = []
for (const category of skillCategories) {
  if (category.learning) continue
  for (const group of category.groups) {
    const names = group.skills.map((skill) => skill.name)
    if (group.label === 'tools') tools.push(...names)
    else skillRows.push({ label: groupLabels[group.label] ?? en(category.title), text: names.join(', ') })
  }
}
if (tools.length) skillRows.push({ label: 'Tools', text: tools.join(', ') })
for (const category of skillCategories.filter((c) => c.learning)) {
  const topics = category.groups.flatMap((group) => group.skills.map((skill) => skill.name))
  skillRows.push({ label: 'Currently learning', text: `${en(category.title)} (${topics.join(', ')})` })
}

const model = {
  name: info.name,
  headline: info.roles.join(' | '),
  contact: [
    { text: en(info.location) },
    { text: info.email, url: `mailto:${info.email}` },
    { text: bare(info.social.github.url), url: info.social.github.url },
    { text: bare(info.social.linkedin.url), url: info.social.linkedin.url },
    ...(portfolioUrl ? [{ text: bare(portfolioUrl), url: portfolioUrl }] : []),
  ],
  summary: info.cv.summary,
  education: {
    institution: en(school.institution),
    graduation: `Expected graduation: ${school.expectedGraduation}`,
    programme: `${en(school.degree)} · ${ordinal[(school.currentYear ?? 1) - 1]} Year`,
    location: school.location ? en(school.location) : '',
  },
  projects: real(projects).map((project) => ({
    title: project.title,
    summary: project.cvSummary ?? en(project.summary),
    technologies: project.technologies.join(', '),
    links: [project.links.github, project.links.demo].filter(Boolean).map((url) => ({ text: bare(url), url })),
  })),
  skills: skillRows,
  certifications: real(certifications).map((cert) => ({
    title: cert.title,
    issuer: cert.issuer,
    credentialId: cert.credentialId,
    credentialUrl: cert.credentialUrl,
  })),
  languages: info.languages ?? [],
  strengths: strengths.map((s) => en(s.title)).join(', '),
  photoFile: info.cv.includePhoto !== false ? path.join(root, 'public', info.photo.fallback.replace('-800', '-480')) : null,
}

/* ---------------------------------------------------------------- HTML (PDF) */

const anchor = ({ text, url }) => (url ? `<a href="${esc(url)}">${esc(text)}</a>` : esc(text))
const contactItems = model.contact.map(anchor)

const educationHtml = `
  <div class="entry">
    <div class="row"><h3>${esc(model.education.institution)}</h3><span class="meta">${esc(model.education.graduation)}</span></div>
    <div class="row"><span>${esc(model.education.programme)}</span><span class="meta">${esc(model.education.location)}</span></div>
  </div>`

// Repository and live demo are printed as readable URLs on the title line.
const projectsHtml = model.projects
  .map(
    (project) => `
  <div class="entry">
    <div class="row"><h3>${esc(project.title)}</h3><span class="meta links">${project.links.map((l) => `<span>${anchor(l)}</span>`).join('')}</span></div>
    <p>${esc(project.summary)}</p>
    <p class="detail"><span class="label">Technologies:</span> ${esc(project.technologies)}</p>
  </div>`,
  )
  .join('')

const skillsHtml = `<dl class="skills">${model.skills
  .map(({ label, text }) => `<div><dt>${esc(label)}:</dt> <dd>${esc(text)}</dd></div>`)
  .join('')}</dl>`

// Certifications (real entries only; the section is left out when there are none)
const certificationsHtml = model.certifications
  .map((cert) => {
    const extra = [
      cert.credentialId && `Credential ID: ${esc(cert.credentialId)}`,
      // Credential pages have long random addresses, so the link is labelled instead of printed in full.
      cert.credentialUrl && `<a class="credential" href="${esc(cert.credentialUrl)}">View credential</a>`,
    ].filter(Boolean)
    return `<li><strong>${esc(cert.title)}</strong> — ${esc(cert.issuer)}${extra.length ? `<span class="meta"> · ${extra.join(' · ')}</span>` : ''}</li>`
  })
  .join('')

const languagesHtml = model.languages
  .map((language) => `<li><strong>${esc(language.name)}</strong> — ${esc(language.level)}</li>`)
  .join('')

const strengthsHtml = esc(model.strengths)

const photo = model.photoFile ? `<img class="photo" src="${pathToFileURL(model.photoFile).href}" alt="" />` : ''

/* ---------------------------------------------------------------- document */

const cvHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${esc(info.name)} — CV</title>
<meta name="author" content="${esc(info.name)}" />
<style>
  /* Static (non-variable) font files: PDF viewers and ATS parsers read them as normal text fonts. */
  ${[400, 600, 700].map((w) => `@font-face { font-family: Inter; font-weight: ${w}; src: url('${fileUrl(`node_modules/@fontsource/inter/files/inter-latin-${w}-normal.woff2`)}') format('woff2'); }`).join('\n  ')}
  /* Margins live on @page, so a second page (if the content ever grows) gets the same margins. */
  @page { size: A4; margin: 12mm 15mm 11mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { font-family: Inter, Arial, Helvetica, sans-serif; font-size: 9.4pt; line-height: 1.4; color: #1f2937; }
  a { color: inherit; text-decoration: none; }

  header { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-bottom: 9px; border-bottom: 1.5px solid #111827; }
  h1 { font-size: 21pt; line-height: 1.1; font-weight: 700; letter-spacing: 0.01em; color: #111827; }
  .headline { margin-top: 3px; font-size: 10.5pt; font-weight: 600; color: #1e3a8a; }
  .contact { margin-top: 6px; font-size: 8.6pt; color: #374151; }
  /* Each item stays whole (a URL is never broken across lines); wrapping happens between items. */
  .contact span { white-space: nowrap; }
  .contact span + span::before { content: '|'; margin: 0 6px; color: #9ca3af; }
  .photo { width: 22mm; height: 27.5mm; object-fit: cover; border-radius: 3px; flex-shrink: 0; }

  section { margin-top: 10px; }
  /* No letter-spacing on headings: spaced-out capitals can be read as separate words by ATS parsers. */
  h2 { font-size: 9.6pt; font-weight: 700; letter-spacing: 0.02em; text-transform: uppercase; color: #1e3a8a; padding-bottom: 2.5px; margin-bottom: 5px; border-bottom: 0.75px solid #cbd5e1; break-after: avoid; }
  h3 { font-size: 10pt; font-weight: 600; color: #111827; }
  p { color: #1f2937; }
  .entry { break-inside: avoid; }
  .entry + .entry { margin-top: 6px; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .meta { font-size: 8.9pt; color: #4b5563; white-space: nowrap; }
  .detail { margin-top: 1.5px; font-size: 8.9pt; color: #374151; }
  .label { font-weight: 600; color: #111827; }
  .links span { white-space: nowrap; }
  a.credential { color: #1e3a8a; text-decoration: underline; text-underline-offset: 1.5px; }
  .links span + span::before { content: '|'; margin: 0 6px; color: #9ca3af; }

  .skills > div { display: flex; gap: 6px; break-inside: avoid; }
  .skills > div + div { margin-top: 2px; }
  dt { flex: 0 0 31mm; font-weight: 600; color: #111827; white-space: nowrap; }
  dd { flex: 1; }

  ul.plain { list-style: none; }
  ul.plain li + li { margin-top: 2px; }
  ul.inline { list-style: none; display: flex; flex-wrap: wrap; gap: 3px 26px; }

  /* Denser variants, used automatically only when the content would not fit on one page. */
  body.compact { font-size: 9.1pt; line-height: 1.36; }
  body.compact section { margin-top: 8px; }
  body.compact .entry + .entry { margin-top: 5px; }
  body.tight { font-size: 8.8pt; line-height: 1.32; }
  body.tight section { margin-top: 7px; }
  body.tight .entry + .entry { margin-top: 4px; }
  body.tight header { padding-bottom: 7px; }
</style>
</head>
<body>
  <header>
    <div>
      <h1>${esc(info.name)}</h1>
      <p class="headline">${info.roles.map(esc).join(' | ')}</p>
      <p class="contact">${contactItems.map((item) => `<span>${item}</span>`).join('')}</p>
    </div>
    ${photo}
  </header>

  ${section('Profile', `<p>${esc(info.cv.summary)}</p>`)}
  ${section('Education', educationHtml)}
  ${section('Projects', projectsHtml)}
  ${section('Technical Skills', skillsHtml)}
  ${section('Certifications', certificationsHtml && `<ul class="plain">${certificationsHtml}</ul>`)}
  ${section('Languages', languagesHtml && `<ul class="inline">${languagesHtml}</ul>`)}
  ${section('Strengths', strengthsHtml && `<p>${strengthsHtml}</p>`)}
</body>
</html>`

/* ---------------------------------------------------------------- render */

// Rendered from a file:// page so it can load the local photo and font.
const tempDir = await mkdtemp(path.join(tmpdir(), 'cv-'))
const cvSource = path.join(tempDir, 'cv.html')
await writeFile(cvSource, cvHtml)

const browser = await chromium.launch()
try {
  await mkdir(path.join(root, 'public', 'cv'), { recursive: true })
  const cvFile = path.join(root, 'public', info.cv.url)
  const cv = await browser.newPage()
  await cv.goto(pathToFileURL(cvSource).href, { waitUntil: 'load' })
  await cv.evaluate(() => document.fonts.ready)
  await cv.emulateMedia({ media: 'print' })

  // Auto-fit: use the normal layout if it fits on one A4 page, otherwise a slightly denser one.
  // If even the densest layout needs two pages, keep the normal (most readable) layout on two pages.
  const countPages = (pdf) => (pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length
  const render = async (density) => {
    await cv.evaluate((d) => { document.body.className = d }, density)
    const pdf = await cv.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true })
    return { density, pdf, pages: countPages(pdf) }
  }
  const attempts = []
  for (const density of ['normal', 'compact', 'tight']) {
    attempts.push(await render(density))
    if (attempts.at(-1).pages === 1) break
  }
  const chosen = attempts.find((a) => a.pages === 1) ?? attempts[0]
  await writeFile(cvFile, chosen.pdf)
  console.log(`✓ ${path.relative(root, cvFile)} (${chosen.pages} A4 page${chosen.pages === 1 ? '' : 's'}, ${chosen.density} layout)`)
  if (chosen.pages > 1) console.warn('! The CV is longer than one page. Entries are never split across pages, but consider shortening the text.')

  // Word version (same content). Regenerated every run, so edit src/data rather than the .docx.
  const docxFile = cvFile.replace(/\.pdf$/i, '.docx')
  await writeFile(docxFile, await buildCvDocx(model))
  console.log(`✓ ${path.relative(root, docxFile)}`)

  if (!skipOg) {
    const og = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
    await og.goto(fileUrl('scripts', 'templates', 'og-image.html'), { waitUntil: 'networkidle' })
    await og.evaluate(() => document.fonts.ready)
    await og.screenshot({ path: path.join(root, 'public', 'og-image.jpg'), type: 'jpeg', quality: 88 })
    console.log('✓ public/og-image.jpg')
  }
} finally {
  await browser.close()
  await rm(tempDir, { recursive: true, force: true })
}
