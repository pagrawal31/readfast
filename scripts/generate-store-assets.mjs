import { mkdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')

async function renderSvg(svgPath, outputPath, width, height) {
  const svg = readFileSync(join(root, svgPath))
  mkdirSync(dirname(join(root, outputPath)), { recursive: true })
  await sharp(svg).resize(width, height).png().toFile(join(root, outputPath))
  console.log(`✓ ${outputPath} (${width}x${height})`)
}

console.log('Generating Play Store assets...\n')

await renderSvg('assets/branding/icon.svg', 'assets/icon-only.png', 1024, 1024)
await renderSvg('assets/branding/splash.svg', 'assets/splash-dark.png', 2732, 2732)
await renderSvg('assets/branding/icon.svg', 'play-store/hi-res-icon.png', 512, 512)
await renderSvg('assets/branding/feature-graphic.svg', 'play-store/feature-graphic.png', 1024, 500)

console.log('\nDone. Run `npm run assets:android` to apply icons to the native project.')
