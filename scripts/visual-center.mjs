import { chromium } from 'playwright'
import path from 'node:path'

const OUT = path.resolve('scripts/screens')
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()

await page.goto('http://localhost:5190', { waitUntil: 'networkidle' })
await page.waitForTimeout(1500) // let typewriter finish

// Check centering — draw a center guide
await page.addStyleTag({
  content: `body::before { content:""; position:fixed; left:50%; top:0; bottom:0; width:1px; background:red; z-index:9999; pointer-events:none; }`,
})

// Wait for a rotating word to appear (not in the middle of an exit)
await page.waitForFunction(() => {
  const w = document.querySelector('.rotating-word')
  return w && w.textContent && w.textContent.trim().length > 0
}, { timeout: 4000 })
await page.waitForTimeout(500) // settle animation
await page.screenshot({
  path: path.join(OUT, '10-center-guide-en.png'),
  clip: { x: 350, y: 360, width: 740, height: 160 },
})

// Switch to French and check
await page.getByRole('button', { name: /français/i }).click()
await page.waitForTimeout(1800)
await page.waitForFunction(() => {
  const w = document.querySelector('.rotating-word')
  return w && w.textContent && w.textContent.trim().length > 0
}, { timeout: 4000 })
await page.waitForTimeout(500)
await page.screenshot({
  path: path.join(OUT, '11-center-guide-fr.png'),
  clip: { x: 350, y: 360, width: 740, height: 160 },
})

await browser.close()
