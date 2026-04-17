import { chromium } from 'playwright'
import path from 'node:path'

const OUT = path.resolve('scripts/screens')
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()

page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))

await page.goto('http://localhost:5190', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)

// 1. Security section (should now sit after Skills)
await page.evaluate(() => {
  const el = document.querySelector('.security-section')
  if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' })
})
await page.waitForTimeout(700)
await page.screenshot({ path: path.join(OUT, 'W1-security.png') })

// 2. Experience — scroll through each card, capture the sticky year badge
const cards = await page.$$('.experience-card')
for (let i = 0; i < cards.length; i++) {
  await cards[i].scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)
  // Scroll an extra ~200px to trigger center intersection
  await page.evaluate(() => window.scrollBy(0, 160))
  await page.waitForTimeout(500)
  await page.screenshot({
    path: path.join(OUT, `W2-exp-card-${i + 1}.png`),
    clip: { x: 0, y: 0, width: 1440, height: 900 },
  })
}

await browser.close()
console.log('DONE')
