import { useEffect, useRef } from 'react'

/**
 * Particle canvas for the hero:
 *  - 60–90 drifting dots with random velocities
 *  - Cursor attracts nearby particles with a smooth radial force
 *  - Lines connect particles closer than LINK_DIST, opacity falls off with distance
 *  - Ambient mesh glows behind particles for depth (matches previous aesthetic)
 *  - Reads live colors from CSS vars so it works on both light and dark themes
 */
export default function HeroCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const CFG = {
      density: 13000,   // 1 particle per X pixels²
      maxCount: 90,
      minR: 0.6,
      maxR: 1.9,
      speed: 0.3,
      mouseRadius: 160,
      mouseForce: 2.2,
      linkDist: 130,
    }

    const mouse = { x: null, y: null }
    let particles = []
    let blobs = []
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let W = 0, H = 0
    let raf = 0
    let accentRGB = '74, 255, 139'
    let accent2RGB = '200, 169, 126'
    let bg = '#0a0a0b'
    let particleAlpha = 0.75
    let linkAlphaBase = 0.22

    function readThemeColors() {
      const style = getComputedStyle(document.documentElement)
      const accent = style.getPropertyValue('--accent').trim() || '#4aff8b'
      const accent2 = style.getPropertyValue('--accent2').trim() || '#c8a97e'
      bg = style.getPropertyValue('--bg').trim() || '#0a0a0b'
      accentRGB = hexToRgb(accent)
      accent2RGB = hexToRgb(accent2)
      const pa = parseFloat(style.getPropertyValue('--canvas-particle-alpha'))
      const la = parseFloat(style.getPropertyValue('--canvas-link-alpha'))
      if (!Number.isNaN(pa)) particleAlpha = pa
      if (!Number.isNaN(la)) linkAlphaBase = la
    }

    function hexToRgb(hex) {
      const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
      if (!m) return '74, 255, 139'
      return `${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}`
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      W = rect.width
      H = rect.height
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      init()
    }

    function init() {
      const count = Math.min(CFG.maxCount, Math.floor((W * H) / CFG.density))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * CFG.speed,
        vy: (Math.random() - 0.5) * CFG.speed,
        r: CFG.minR + Math.random() * (CFG.maxR - CFG.minR),
      }))

      blobs = [
        { x: 0.2, y: 0.3, r: 0.35, color: accentRGB, a: 0.10, vx: 0.00007, vy: 0.00005 },
        { x: 0.8, y: 0.7, r: 0.4,  color: accent2RGB, a: 0.08, vx: -0.00005, vy: 0.00006 },
        { x: 0.55, y: 0.2, r: 0.3, color: '94, 173, 181', a: 0.07, vx: 0.00006, vy: -0.00004 },
      ]
    }

    function draw() {
      // Solid background wipe using CSS var (so it follows theme)
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, W, H)

      // Ambient mesh glows
      ctx.globalCompositeOperation = 'lighter'
      blobs.forEach((b) => {
        b.x += b.vx
        b.y += b.vy
        if (b.x < -0.2 || b.x > 1.2) b.vx *= -1
        if (b.y < -0.2 || b.y > 1.2) b.vy *= -1

        const cx = b.x * W, cy = b.y * H
        const radius = b.r * Math.max(W, H)
        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
        grd.addColorStop(0, `rgba(${b.color}, ${b.a})`)
        grd.addColorStop(1, 'transparent')
        ctx.fillStyle = grd
        ctx.fillRect(0, 0, W, H)
      })
      ctx.globalCompositeOperation = 'source-over'

      // Update particles
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy

        // Wrap around edges
        if (p.x < -4) p.x = W + 4
        else if (p.x > W + 4) p.x = -4
        if (p.y < -4) p.y = H + 4
        else if (p.y > H + 4) p.y = -4

        // Mouse repulsion / attraction
        if (mouse.x != null) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist > 0 && dist < CFG.mouseRadius) {
            const t = 1 - dist / CFG.mouseRadius
            const f = t * t * CFG.mouseForce
            p.x += (dx / dist) * f
            p.y += (dy / dist) * f
          }
        }
      }

      // Connection lines
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d = Math.hypot(dx, dy)
          if (d < CFG.linkDist) {
            const alpha = (1 - d / CFG.linkDist) * linkAlphaBase
            ctx.strokeStyle = `rgba(${accentRGB}, ${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      // Particles
      ctx.fillStyle = `rgba(${accentRGB}, ${particleAlpha})`
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Mouse halo
      if (mouse.x != null) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, CFG.mouseRadius)
        g.addColorStop(0, `rgba(${accentRGB}, 0.08)`)
        g.addColorStop(1, `rgba(${accentRGB}, 0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, CFG.mouseRadius, 0, Math.PI * 2)
        ctx.fill()
      }

      raf = requestAnimationFrame(draw)
    }

    function onPointerMove(e) {
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const inside = x >= 0 && x <= r.width && y >= 0 && y <= r.height
      if (inside) { mouse.x = x; mouse.y = y }
      else { mouse.x = null; mouse.y = null }
    }
    function onPointerLeave() { mouse.x = null; mouse.y = null }
    function onThemeChange() { readThemeColors() }

    readThemeColors()
    resize()
    draw()

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)

    // React to theme changes (data-theme attribute on <html>)
    const themeObserver = new MutationObserver(onThemeChange)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      themeObserver.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
}
