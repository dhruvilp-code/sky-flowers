import { useEffect, useRef } from 'react'

const COLORS = ['#f4b6c4', '#f6b89a', '#f3d9d3', '#f19a86', '#fbe3d6']

// Soft petals drifting down the hero. They lean away from the cursor and
// pick up a little lift when you scroll. Paused when offscreen or the tab is hidden.
export default function Petals({ reduced }) {
  const ref = useRef(null)

  useEffect(() => {
    if (reduced) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const host = canvas.parentElement
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let visible = true
    let last = performance.now()
    let wind = 0
    let lastScroll = window.scrollY
    const pointer = { x: -999, y: -999 }

    const count = window.innerWidth < 640 ? 9 : 16
    const spawn = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -20 - Math.random() * 60,
      size: 7 + Math.random() * 7,
      vy: 18 + Math.random() * 22,
      vx: 0,
      sway: 14 + Math.random() * 20,
      phase: Math.random() * Math.PI * 2,
      freq: 0.5 + Math.random() * 0.6,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 1.2,
      flip: Math.random() * Math.PI * 2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: 0.45 + Math.random() * 0.35,
    })

    const resize = () => {
      const r = host.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const petals = Array.from({ length: count }, () => spawn(true))

    const draw = (p, t) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.scale(Math.max(0.25, Math.abs(Math.cos(p.flip + t * 1.3))), 1)
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = p.color
      ctx.beginPath()
      ctx.moveTo(0, -p.size)
      ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.6, p.size * 0.7, p.size * 0.7, 0, p.size)
      ctx.bezierCurveTo(-p.size * 0.7, p.size * 0.7, -p.size * 0.9, -p.size * 0.6, 0, -p.size)
      ctx.fill()
      ctx.restore()
    }

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const t = now / 1000
      wind *= 0.94
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i]
        const dx = p.x - pointer.x
        const dy = p.y - pointer.y
        const dist2 = dx * dx + dy * dy
        if (dist2 < 14000) {
          const f = (1 - dist2 / 14000) * 90
          const d = Math.sqrt(dist2) || 1
          p.vx += (dx / d) * f * dt * 6
        }
        p.vx *= 0.96
        p.x += (Math.sin(t * p.freq + p.phase) * p.sway + p.vx) * dt
        p.y += (p.vy - wind) * dt
        p.rot += p.spin * dt
        if (p.y > h + 24 || p.x < -40 || p.x > w + 40) petals[i] = spawn(false)
        draw(p, t)
      }
      raf = visible ? requestAnimationFrame(tick) : 0
    }

    const start = () => {
      if (!raf && visible && !document.hidden) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      visible ? start() : stop()
    })
    io.observe(host)
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
    }
    const onLeave = () => {
      pointer.x = pointer.y = -999
    }
    const onScroll = () => {
      const y = window.scrollY
      wind = Math.max(-60, Math.min(60, wind + (y - lastScroll) * 0.6))
      lastScroll = y
    }
    const onVis = () => (document.hidden ? stop() : start())

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    start()

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [reduced])

  if (reduced) return null
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
}
