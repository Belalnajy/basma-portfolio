#!/usr/bin/env node
/**
 * Asset pipeline.
 *
 * Reads the designer's raw screenshots from `content/raw/`, copies them into
 * `public/projects/<slug>/`, and emits `src/content/generated/images.ts` with
 * the intrinsic size + a base64 blur placeholder for every asset.
 *
 * Intrinsic sizes matter here: the source screenshots came through a lossy
 * chat pipeline and several are only ~230px wide. Recording the real width
 * lets the UI cap how far an image is ever scaled up, instead of blowing a
 * 225px capture across a 1200px frame.
 *
 * Run with: npm run assets
 */
import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const rawDir = path.join(root, 'content', 'raw')
const publicProjects = path.join(root, 'public', 'projects')
const publicDocs = path.join(root, 'public', 'docs')
const generatedDir = path.join(root, 'src', 'content', 'generated')

/** raw folder -> published project slug */
const folderToSlug = {
  'indstrz-web': 'indstrz',
  'indstrz-mobile': 'indstrz',
  'bilqalam-institute': 'bilqalam',
  'medicta-mobile': 'medicta',
  'sf-smart-fast-shopping': 'sf-shopping',
  'ns-motors': 'ns-motors',
  waferlee: 'waferlee',
  'journal-research-studies': 'journal-rs',
  'uduipa-african-universities-union': 'uduipa',
  'kmbc-construction': 'kmbc',
}

/** Published file name per raw file, so keys stay stable and readable. */
const rename = {
  'indstrz-web/01-blog.jpg': 'web-blog',
  'indstrz-web/02-vendors.jpg': 'web-vendors',
  'indstrz-web/03-home.jpg': 'web-home',
  'indstrz-mobile/01-blog.jpg': 'app-blog',
  'indstrz-mobile/02-rfq-form.jpg': 'app-rfq',
  'indstrz-mobile/03-product-detail.jpg': 'app-product',
  'indstrz-mobile/04-categories.jpg': 'app-categories',
  'indstrz-mobile/05-home.jpg': 'app-home',
}

const IMAGE_RE = /\.(jpe?g|png|webp)$/i

async function collect() {
  const entries = []
  const folders = (await readdir(rawDir, { withFileTypes: true }))
    .filter((d) => d.isDirectory() && d.name !== 'docs')
    .map((d) => d.name)
    .sort()

  for (const folder of folders) {
    const slug = folderToSlug[folder]
    if (!slug) {
      console.warn(`  ! no slug mapped for content/raw/${folder} — skipped`)
      continue
    }
    const files = (await readdir(path.join(rawDir, folder)))
      .filter((f) => IMAGE_RE.test(f))
      .sort()

    for (const file of files) {
      const rel = `${folder}/${file}`
      const base = rename[rel] ?? file.replace(/^\d+-/, '').replace(IMAGE_RE, '')
      entries.push({
        source: path.join(rawDir, folder, file),
        folder,
        slug,
        name: base,
        key: `${slug}/${base}`,
        outPath: path.join(publicProjects, slug, `${base}.jpg`),
        publicSrc: `/projects/${slug}/${base}.jpg`,
      })
    }
  }
  return entries
}

/** Raw folders that hold phone captures. Everything else is a web capture. */
const mobileFolders = new Set(['indstrz-mobile', 'medicta-mobile'])

/**
 * Classify a screenshot so the UI knows how to frame it.
 *  - `mobile`      : a phone screen that fits one viewport
 *  - `mobile-long` : a phone page taller than its viewport (scrolls in frame)
 *  - `browser`     : a desktop viewport capture
 *  - `browser-long`: a full-page desktop capture (scrolls in frame)
 *
 * The device comes from the source folder, never from pixel width: several web
 * full-page captures are narrower than a phone screenshot after compression.
 */
function classify(width, height, folder) {
  const ratio = width / height
  if (mobileFolders.has(folder)) return ratio >= 0.4 ? 'mobile' : 'mobile-long'
  return ratio >= 1.15 ? 'browser' : 'browser-long'
}

async function blurDataURL(input) {
  const buffer = await sharp(input)
    .resize(16, 16, { fit: 'inside' })
    .jpeg({ quality: 40 })
    .toBuffer()
  return `data:image/jpeg;base64,${buffer.toString('base64')}`
}

async function processImages() {
  const entries = await collect()
  const records = []

  for (const entry of entries) {
    await mkdir(path.dirname(entry.outPath), { recursive: true })

    // Re-encode rather than raw-copy: strips EXIF, normalises to progressive
    // JPEG, and keeps the original pixels (no resize — never upscale).
    const image = sharp(entry.source).rotate()
    const meta = await image.metadata()
    await image
      .jpeg({ quality: 88, progressive: true, mozjpeg: true })
      .toFile(entry.outPath)

    records.push({
      key: entry.key,
      src: entry.publicSrc,
      width: meta.width,
      height: meta.height,
      frame: classify(meta.width, meta.height, entry.folder),
      blurDataURL: await blurDataURL(entry.source),
    })
    console.log(
      `  ${entry.key.padEnd(28)} ${String(meta.width).padStart(4)}x${meta.height}  ${classify(meta.width, meta.height, entry.folder)}`,
    )
  }

  return records.sort((a, b) => a.key.localeCompare(b.key))
}

async function processDocs() {
  await mkdir(publicDocs, { recursive: true })
  const docs = []
  const srcDir = path.join(rawDir, 'docs')
  const files = await readdir(srcDir)

  for (const file of files) {
    if (file.endsWith('.pdf')) {
      await writeFile(
        path.join(publicDocs, file),
        await readFile(path.join(srcDir, file)),
      )
      docs.push(`/docs/${file}`)
      continue
    }
    if (!IMAGE_RE.test(file)) continue

    // The ITI certificate was scanned sideways — rotate it upright.
    const needsRotation = file.startsWith('iti-')
    const out = path.join(publicDocs, file.replace(IMAGE_RE, '.jpg'))
    const pipeline = sharp(path.join(srcDir, file))
    if (needsRotation) pipeline.rotate(90)
    await pipeline
      .resize({ width: 1400, withoutEnlargement: true })
      .jpeg({ quality: 86, progressive: true, mozjpeg: true })
      .toFile(out)
    docs.push(`/docs/${path.basename(out)}`)
  }
  return docs.sort()
}

async function main() {
  console.log('Processing project screenshots…')
  await rm(publicProjects, { recursive: true, force: true })
  const images = await processImages()

  console.log('Processing documents…')
  const docs = await processDocs()
  docs.forEach((d) => console.log(`  ${d}`))

  await mkdir(generatedDir, { recursive: true })
  const body = `// AUTO-GENERATED by scripts/process-assets.mjs — do not edit.
// Run \`npm run assets\` after changing anything in content/raw/.

export type ImageFrame = 'mobile' | 'mobile-long' | 'browser' | 'browser-long'

export type GeneratedImage = {
  src: string
  width: number
  height: number
  /** How this capture should be framed in the UI. */
  frame: ImageFrame
  blurDataURL: string
}

export const images = ${JSON.stringify(
    Object.fromEntries(
      images.map(({ key, ...rest }) => [key, rest]),
    ),
    null,
    2,
  )} as const satisfies Record<string, GeneratedImage>

export type ImageKey = keyof typeof images

export function getImage(key: ImageKey): GeneratedImage {
  return images[key]
}
`
  await writeFile(path.join(generatedDir, 'images.ts'), body)

  const hash = createHash('sha1')
    .update(images.map((i) => i.key + i.width + i.height).join('|'))
    .digest('hex')
    .slice(0, 8)
  console.log(`\n${images.length} images, ${docs.length} docs. Manifest ${hash}.`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
