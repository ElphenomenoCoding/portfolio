import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'

const URL = 'http://localhost:5190'
const OUT = path.resolve('scripts/screens')
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()

page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))

await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(900)

// Projects
const projBox = await page.locator('.projects-section').boundingBox()
if (projBox) {
  await page.evaluate((y) => window.scrollTo(0, y), projBox.y - 20)
  await page.waitForTimeout(500)
  await page.screenshot({ path: path.join(OUT, '06-projects.png') })
}

// Marquee + experience
const expBox = await page.locator('.experience-section').boundingBox()
if (expBox) {
  await page.evaluate((y) => window.scrollTo(0, y - 120), expBox.y)
  await page.waitForTimeout(500)
  await page.screenshot({ path: path.join(OUT, '07-experience.png') })
}

// Skills
const skBox = await page.locator('.skills-section').boundingBox()
if (skBox) {
  await page.evaluate((y) => window.scrollTo(0, y - 40), skBox.y)
  await page.waitForTimeout(500)
  await page.screenshot({ path: path.join(OUT, '08-skills.png') })
}

// Testimonials
const tBox = await page.locator('.testimonials-section').boundingBox()
if (tBox) {
  await page.evaluate((y) => window.scrollTo(0, y - 40), tBox.y)
  await page.waitForTimeout(500)
  await page.screenshot({ path: path.join(OUT, '09-testimonials.png') })
}

await browser.close()
console.log('DONE')
