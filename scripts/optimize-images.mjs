/**
 * Image optimisation script.
 *
 * Converts source photos in scripts/source-images/ into responsive AVIF/WebP/JPEG
 * files in public/images/profile/. They live in public/ (stable URLs) so index.html
 * can preload the hero photo. Run it again whenever you replace a source image:
 *
 *   npm run images
 *
 * To replace your profile photo, overwrite scripts/source-images/profile.jpg
 * (portrait orientation, ideally 4:5, at least 1000px wide) and re-run.
 */
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const srcDir = path.join(root, 'scripts', 'source-images')
const outDir = path.join(root, 'public', 'images', 'profile')

/** name: source file, widths: output widths, aspect: width / height crop */
const jobs = [{ name: 'profile', file: 'profile.jpg', widths: [480, 800], aspect: 4 / 5 }]

await mkdir(outDir, { recursive: true })

for (const job of jobs) {
  const input = path.join(srcDir, job.file)
  for (const width of job.widths) {
    const height = Math.round(width / job.aspect)
    const base = sharp(input).rotate().resize(width, height, { fit: 'cover', position: 'attention' })
    await base.clone().avif({ quality: 55, effort: 6 }).toFile(path.join(outDir, `${job.name}-${width}.avif`))
    await base.clone().webp({ quality: 78, effort: 6 }).toFile(path.join(outDir, `${job.name}-${width}.webp`))
    await base
      .clone()
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(path.join(outDir, `${job.name}-${width}.jpg`))
    console.log(`✓ ${job.name} @ ${width}w`)
  }
}
