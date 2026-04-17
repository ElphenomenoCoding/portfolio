import { chromium } from 'playwright'
import path from 'node:path'

const OUT = path.resolve('scripts/screens')
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()

page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))

await page.goto('http://localhost:5190', { waitUntil: 'networkidle' })
await page.waitForTimeout(300)

// Scroll to spinner section
const box = await page.locator('.spinner-section').boundingBox()
if (!box) throw new Error('spinner section not found')
await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), box.y - 40)

// Capture at different moments of the cycle
const samples = [
  { label: 'S1-spin-start', delay: 400 },     // spinning (blur)
  { label: 'S2-spin-mid',   delay: 1600 },    // still spinning
  { label: 'S3-landing',    delay: 3000 },    // reels landing with stagger
  { label: 'S4-reveal',     delay: 4200 },    // revealed combo
]

await page.waitForTimeout(50)
for (const s of samples) {
  await page.waitForTimeout(s.delay - 50)
  await page.screenshot({
    path: path.join(OUT, s.label + '.png'),
    clip: { x: 0, y: 0, width: 1440, height: 900 },
  })
}

// Full arcade close-up
const arc = await page.locator('.arcade').boundingBox()
if (arc) {
  await page.waitForTimeout(400)
  await page.screenshot({
    path: path.join(OUT, 'S5-arcade-closeup.png'),
    clip: {
      x: Math.max(0, arc.x - 20),
      y: Math.max(0, arc.y - 20),
      width: Math.min(1440, arc.width + 40),
      height: Math.min(900, arc.height + 40),
    },
  })
}

await browser.close()
console.log('DONE')
