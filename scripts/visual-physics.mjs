import { chromium } from 'playwright'
import path from 'node:path'

const OUT = path.resolve('scripts/screens')
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()

page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))

await page.goto('http://localhost:5190', { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)

// 1) Initial spawn distribution
await page.screenshot({ path: path.join(OUT, 'P1-spawn.png') })

// 2) Move mouse across the hero — badges should scatter away
for (let t = 0; t <= 20; t++) {
  const x = 200 + (t / 20) * 1000
  const y = 400 + Math.sin(t / 3) * 150
  await page.mouse.move(x, y, { steps: 4 })
  await page.waitForTimeout(60)
}
await page.waitForTimeout(500)
await page.screenshot({ path: path.join(OUT, 'P2-after-mouse.png') })

// 3) Park mouse near center — repulsion ring should push badges outward
await page.mouse.move(720, 450)
await page.waitForTimeout(1200)
await page.screenshot({ path: path.join(OUT, 'P3-center-repulse.png') })

// 4) Move mouse off viewport (to corner), let badges settle
await page.mouse.move(1, 1)
await page.waitForTimeout(2000)
await page.screenshot({ path: path.join(OUT, 'P4-settled.png') })

// 5) Check no badge escaped the hero section — evaluate positions
const overflow = await page.evaluate(() => {
  const container = document.querySelector('.floating-badges')
  if (!container) return 'no container'
  const cr = container.getBoundingClientRect()
  const bads = [...document.querySelectorAll('.floating-badge')]
  const out = []
  bads.forEach((b) => {
    const r = b.getBoundingClientRect()
    if (r.left < cr.left - 1 || r.right > cr.right + 1 || r.top < cr.top - 1 || r.bottom > cr.bottom + 1) {
      out.push({ text: b.textContent, l: r.left, r: r.right, t: r.top, b: r.bottom })
    }
  })
  return { cr, out }
})
console.log('overflow check:', JSON.stringify(overflow).slice(0, 500))

await browser.close()
console.log('DONE')
