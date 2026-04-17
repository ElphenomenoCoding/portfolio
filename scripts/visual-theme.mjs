import { chromium } from 'playwright'
import path from 'node:path'

const OUT = path.resolve('scripts/screens')
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()

page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))

await page.goto('http://localhost:5190', { waitUntil: 'networkidle' })
await page.waitForTimeout(1000)

// Move mouse over hero to trigger particle interaction
await page.mouse.move(720, 450)
await page.waitForTimeout(400)
await page.mouse.move(900, 400, { steps: 10 })
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(OUT, 'T1-hero-dark.png'), fullPage: false })

// Zoom on the controls (top right)
await page.screenshot({
  path: path.join(OUT, 'T2-controls-dark.png'),
  clip: { x: 1280, y: 0, width: 160, height: 80 },
})

// Click theme toggle
await page.locator('.theme-toggle').click()
await page.waitForTimeout(700)

await page.screenshot({ path: path.join(OUT, 'T3-hero-light.png'), fullPage: false })
await page.screenshot({
  path: path.join(OUT, 'T4-controls-light.png'),
  clip: { x: 1280, y: 0, width: 160, height: 80 },
})

// Scroll through the page in light mode
await page.evaluate(() => {
  const el = document.querySelector('.experience-section')
  if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' })
})
await page.waitForTimeout(500)
await page.screenshot({ path: path.join(OUT, 'T5-experience-light.png') })

await page.evaluate(() => {
  const el = document.querySelector('.skills-section')
  if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' })
})
await page.waitForTimeout(500)
await page.screenshot({ path: path.join(OUT, 'T6-skills-light.png') })

await browser.close()
console.log('DONE')
