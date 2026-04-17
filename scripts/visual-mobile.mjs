import { chromium } from 'playwright'
import path from 'node:path'

const OUT = path.resolve('scripts/screens')
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }) // iPhone 14 Pro
const page = await ctx.newPage()

page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))

await page.goto('http://localhost:5190', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)

// 1. Projects section — verify new labels
await page.evaluate(() => {
  const el = document.querySelector('.projects-section')
  if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' })
})
await page.waitForTimeout(600)
await page.screenshot({ path: path.join(OUT, 'M1-projects-labels.png'), fullPage: false })

// 2. Experience cards — mobile per-card date header
await page.evaluate(() => {
  const el = document.querySelector('.experience-section')
  if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' })
})
await page.waitForTimeout(600)
await page.screenshot({ path: path.join(OUT, 'M2-exp-top.png'), fullPage: false })

// Scroll into the second card
await page.evaluate(() => {
  const cards = document.querySelectorAll('.experience-card')
  cards[1]?.scrollIntoView({ block: 'start', behavior: 'instant' })
  window.scrollBy(0, -80)
})
await page.waitForTimeout(600)
await page.screenshot({ path: path.join(OUT, 'M3-exp-card2.png'), fullPage: false })

await page.evaluate(() => {
  const cards = document.querySelectorAll('.experience-card')
  cards[2]?.scrollIntoView({ block: 'start', behavior: 'instant' })
  window.scrollBy(0, -80)
})
await page.waitForTimeout(600)
await page.screenshot({ path: path.join(OUT, 'M4-exp-card3.png'), fullPage: false })

// 3. About / CV
await page.evaluate(() => {
  const el = document.querySelector('.about-section')
  if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' })
})
await page.waitForTimeout(600)
await page.screenshot({ path: path.join(OUT, 'M5-about-top.png'), fullPage: false })

// Scroll further down about to reach CV + socials
await page.evaluate(() => window.scrollBy(0, 700))
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(OUT, 'M6-about-bottom.png'), fullPage: false })

await browser.close()
console.log('DONE')
