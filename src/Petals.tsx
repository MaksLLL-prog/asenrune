import { useEffect, useRef } from 'react'

type Flake = { x: number; y: number; s: number; vx: number; vy: number; a: number; spin: number; flip: number; vf: number; ash: boolean; alpha: number; extra: boolean }

/** Sakura and ash: a storm on load that settles into a quiet drift. */
export default function Petals({ on }: { on: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const born = useRef(performance.now())

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || !on) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let w = 0
    let h = 0
    let raf = 0
    let last = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const make = (extra: boolean): Flake => {
      const ash = Math.random() < 0.25
      return {
        x: Math.random() * w * 1.5 - w * 0.5,
        y: -20 - Math.random() * h * (extra ? 0.9 : 1.2),
        s: ash ? 1 + Math.random() * 2 : 5 + Math.random() * 8,
        vx: 20 + Math.random() * 50,
        vy: 35 + Math.random() * 55,
        a: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 2,
        flip: Math.random() * Math.PI * 2,
        vf: 1 + Math.random() * 3,
        ash,
        alpha: 0.35 + Math.random() * 0.5,
        extra,
      }
    }

    const small = window.innerWidth < 600
    const calm = small ? 16 : 34
    const stormy = performance.now() - born.current < 2000
    let flakes = [
      ...Array.from({ length: calm }, () => make(false)),
      ...(stormy ? Array.from({ length: small ? 80 : 190 }, () => make(true)) : []),
    ]
    // Calm petals start already on screen.
    flakes.slice(0, calm).forEach((f) => (f.y = Math.random() * h))

    const petal = (s: number) => {
      // Notched sakura petal.
      ctx.beginPath()
      ctx.moveTo(0, s)
      ctx.bezierCurveTo(-s, s * 0.35, -s * 0.8, -s * 0.8, -s * 0.22, -s)
      ctx.lineTo(0, -s * 0.65)
      ctx.lineTo(s * 0.22, -s)
      ctx.bezierCurveTo(s * 0.8, -s * 0.8, s, s * 0.35, 0, s)
      ctx.fill()
    }

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const age = (now - born.current) / 1000
      const wind = 1 + 4 * Math.exp(-age / 2.2) + Math.sin(now / 2300) * 0.35
      ctx.clearRect(0, 0, w, h)
      flakes = flakes.filter((f) => {
        f.x += f.vx * wind * dt
        f.y += f.vy * (f.extra ? 2.4 : 1) * dt
        f.a += f.spin * dt
        f.flip += f.vf * dt
        if (f.y > h + 30 || f.x > w + 30) {
          if (f.extra) return false
          Object.assign(f, make(false), { y: -20 })
          f.x = Math.random() * w * 1.2 - w * 0.3
        }
        ctx.save()
        ctx.translate(f.x, f.y)
        ctx.rotate(f.a)
        ctx.globalAlpha = f.alpha * (0.55 + 0.45 * Math.exp(-age / 3))
        ctx.fillStyle = '#fff'
        if (f.ash) ctx.fillRect(0, 0, f.s, f.s)
        else {
          ctx.scale(Math.max(0.18, Math.abs(Math.cos(f.flip))), 1)
          petal(f.s)
        }
        ctx.restore()
        return true
      })
      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      ctx.clearRect(0, 0, w, h)
    }
  }, [on])

  return <canvas ref={ref} className="petals" aria-hidden="true" />
}
