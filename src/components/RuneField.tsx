import { useEffect, useRef } from 'react'

const RUNES = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ'.split('')

type Particle = { x: number; y: number; size: number; speed: number; glyph: string; alpha: number; drift: number }

/** Drifting runes that slowly ascend — the world rewriting itself behind the page. */
export default function RuneField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    let particles: Particle[] = []
    const pointer = { x: -9999, y: -9999 }

    const spawn = (anywhere: boolean): Particle => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 30,
      size: 12 + Math.random() * 24,
      speed: 0.12 + Math.random() * 0.45,
      glyph: RUNES[Math.floor(Math.random() * RUNES.length)],
      alpha: 0.06 + Math.random() * 0.32,
      drift: (Math.random() - 0.5) * 0.15,
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(18, Math.floor((w * h) / 20000))
      particles = Array.from({ length: count }, () => spawn(true))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      for (const p of particles) {
        const dx = p.x - pointer.x
        const dy = p.y - pointer.y
        const dist = Math.hypot(dx, dy)
        const glow = dist < 140 ? 1 - dist / 140 : 0
        ctx.font = `${p.size}px serif`
        ctx.fillStyle = `rgba(255,255,255,${Math.min(1, p.alpha + glow * 0.7)})`
        ctx.fillText(p.glyph, p.x, p.y)
        if (!reduce) {
          p.y -= p.speed
          p.x += p.drift + (dist < 140 ? (dx / (dist || 1)) * 0.4 : 0)
          if (p.y < -40) Object.assign(p, spawn(false))
        }
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} className="rune-field" aria-hidden="true" />
}
