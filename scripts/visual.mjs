import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'

const URL = process.env.URL || 'http://localhost:5190'
const OUT = path.resolve('scripts/screens')
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()

page.on('console', (m) => {
  if (m.type() === 'error') console.log('BROWSER ERROR:', m.text())
})
page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))

await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(900)

// Full hero
await page.screenshot({ path: path.join(OUT, '01-hero.png'), fullPage: false })

// Zoomed language switcher (top-right)
const clip = { x: 1080, y: 0, width: 360, height: 90 }
await page.screenshot({ path: path.join(OUT, '02-lang-en.png'), clip })

// Click FR
await page.getByRole('button', { name: /français/i }).click()
await page.waitForTimeout(700)
await page.screenshot({ path: path.join(OUT, '03-lang-fr.png'), clip })

// Rotating words area — crop around hero center
await page.screenshot({
  path: path.join(OUT, '04-rotating.png'),
  clip: { x: 420, y: 300, width: 600, height: 260 },
})

// Switch back to EN
await page.getByRole('button', { name: /english/i }).click()
await page.waitForTimeout(500)

// Scroll to footer
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await page.waitForTimeout(700)
const footerBox = await page.locator('footer').boundingBox()
if (footerBox) {
  await page.screenshot({
    path: path.join(OUT, '05-footer.png'),
    clip: {
      x: Math.max(0, footerBox.x),
      y: Math.max(0, footerBox.y),
      width: Math.min(1440, footerBox.width),
      height: Math.min(900, footerBox.height),
    },
  })
}

// Full page
await page.screenshot({ path: path.join(OUT, '00-full.png'), fullPage: true })

await browser.close()
console.log('DONE — screens in', OUT)
