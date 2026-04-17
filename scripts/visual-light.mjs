import { chromium } from 'playwright'
import path from 'node:path'

const OUT = path.resolve('scripts/screens')
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()

page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))

await page.goto('http://localhost:5190', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)

// Switch to light mode
await page.locator('.theme-toggle').click()
await page.waitForTimeout(600)

// 1. Hero
await page.mouse.move(720, 450)
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(OUT, 'L1-hero.png') })

// 2. Controls closeup
await page.screenshot({
  path: path.join(OUT, 'L2-controls.png'),
  clip: { x: 1280, y: 0, width: 160, height: 80 },
})

// 3. Projects
await page.evaluate(() => {
  const el = document.querySelector('.projects-section')
  if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' })
})
await page.waitForTimeout(600)
await page.screenshot({ path: path.join(OUT, 'L3-projects.png') })

// 4. Tech Marquee
await page.evaluate(() => {
  const el = document.querySelector('.tech-marquee')
  if (el) el.scrollIntoView({ block: 'center', behavior: 'instant' })
})
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(OUT, 'L4-marquee.png') })

// 5. Security
await page.evaluate(() => {
  const el = document.querySelector('.security-section')
  if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' })
})
await page.waitForTimeout(500)
await page.screenshot({ path: path.join(OUT, 'L5-security.png') })

// 6. About CV
await page.evaluate(() => {
  const el = document.querySelector('.about-section')
  if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' })
})
await page.waitForTimeout(500)
await page.screenshot({ path: path.join(OUT, 'L6-about.png') })

await browser.close()
console.log('DONE')
