import { chromium } from 'playwright'
import path from 'node:path'

const OUT = path.resolve('scripts/screens')
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()

page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))

await page.goto('http://localhost:5190', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)

// 1. Hero — no rotating words
await page.screenshot({ path: path.join(OUT, 'V1-hero.png') })

// 2. Journey section (orbit + security side-by-side + CVE card)
const journey = await page.locator('.journey-section').boundingBox()
if (journey) {
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), journey.y - 20)
  await page.waitForTimeout(700)
  await page.screenshot({ path: path.join(OUT, 'V2-journey.png') })
}

// 3. Expand Consort node, verify back-arrow for SQLI and forward-arrow for BugBounty
const nodes = await page.locator('.orbital-node').all()
await nodes[3].click({ force: true })
await page.waitForTimeout(1000)
await page.screenshot({ path: path.join(OUT, 'V3-consort-expanded.png') })

// Zoom on the card
const card = await page.locator('.orbital-card').boundingBox()
if (card) {
  await page.screenshot({
    path: path.join(OUT, 'V4-card-zoom.png'),
    clip: {
      x: Math.max(0, card.x - 20),
      y: Math.max(0, card.y - 60),
      width: Math.min(1440 - Math.max(0, card.x - 20), card.width + 40),
      height: Math.min(900, card.height + 120),
    },
  })
}

// 4. About / Download CV section - scroll in stages to outrun GSAP pins
await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight - 1800, behavior: 'instant' }))
await page.waitForTimeout(500)
await page.evaluate(() => {
  const el = document.querySelector('.about-section')
  if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' })
})
await page.waitForTimeout(900)
await page.screenshot({ path: path.join(OUT, 'V5-about-cv.png') })

await browser.close()
console.log('DONE')
