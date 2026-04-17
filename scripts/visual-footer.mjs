import { chromium } from 'playwright'
import path from 'node:path'

const OUT = path.resolve('scripts/screens')
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()

await page.goto('http://localhost:5190', { waitUntil: 'networkidle' })
await page.waitForTimeout(500)

// Scroll to bottom
await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
await page.waitForTimeout(600)

const box = await page.locator('footer').boundingBox()
if (box) {
  await page.screenshot({
    path: path.join(OUT, 'FT-footer.png'),
    clip: {
      x: 0,
      y: Math.max(0, box.y - 10),
      width: 1440,
      height: Math.min(900, box.height + 20),
    },
  })
}

await browser.close()
console.log('DONE')
