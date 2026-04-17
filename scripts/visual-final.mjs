import { chromium } from 'playwright'
import path from 'node:path'
import fs from 'node:fs'

const OUT = path.resolve('scripts/screens')
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()

page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))

await page.goto('http://localhost:5190', { waitUntil: 'networkidle' })
await page.waitForTimeout(3000) // give drifters time to fade in

// Full hero
await page.screenshot({ path: path.join(OUT, 'F1-hero.png') })

// Lang switcher closed (top right zoom)
await page.screenshot({
  path: path.join(OUT, 'F2-lang-closed.png'),
  clip: { x: 1280, y: 0, width: 160, height: 100 },
})

// Open lang dropdown
await page.locator('.lang-trigger').click()
await page.waitForTimeout(400)
await page.screenshot({
  path: path.join(OUT, 'F3-lang-open.png'),
  clip: { x: 1220, y: 0, width: 220, height: 180 },
})

// Select FR
await page.getByRole('option', { name: /français/i }).click()
await page.waitForTimeout(600)
await page.screenshot({
  path: path.join(OUT, 'F4-lang-fr.png'),
  clip: { x: 1280, y: 0, width: 160, height: 100 },
})

// Favicon check
const faviconHref = await page.getAttribute('link[rel="icon"]', 'href')
console.log('favicon href:', faviconHref)

// After a few seconds verify drifters span both sides
await page.waitForTimeout(1500)
await page.screenshot({ path: path.join(OUT, 'F5-drift-midpoint.png') })

await browser.close()
console.log('DONE')
