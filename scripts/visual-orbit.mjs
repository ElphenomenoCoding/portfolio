import { chromium } from 'playwright'
import path from 'node:path'

const OUT = path.resolve('scripts/screens')
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()

page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))

await page.goto('http://localhost:5190', { waitUntil: 'networkidle' })
await page.waitForTimeout(300)

// Scroll to orbit section
const box = await page.locator('.orbit-section').boundingBox()
if (!box) throw new Error('orbit section not found')
await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), box.y - 20)
await page.waitForTimeout(800)

// 1. Auto-rotation snapshot
await page.screenshot({ path: path.join(OUT, 'O1-idle.png') })

// 2. Expand the "consort" node (Radio icon)
// Find a node by its title (they render monospace)
const nodes = await page.locator('.orbital-node').all()
console.log('node count:', nodes.length)

// Click the 4th node (Consort)
await nodes[3].click({ force: true })
await page.waitForTimeout(900)
await page.screenshot({ path: path.join(OUT, 'O2-expanded.png') })

// 3. Zoom on the expanded card
const card = await page.locator('.orbital-card').boundingBox()
if (card) {
  await page.screenshot({
    path: path.join(OUT, 'O3-card.png'),
    clip: {
      x: Math.max(0, card.x - 20),
      y: Math.max(0, card.y - 60),
      width: Math.min(1440 - Math.max(0, card.x - 20), card.width + 40),
      height: Math.min(900, card.height + 120),
    },
  })
}

// 4. Click outside to close
await page.mouse.click(100, 100)
await page.waitForTimeout(800)
await page.screenshot({ path: path.join(OUT, 'O4-reset.png') })

await browser.close()
console.log('DONE')
