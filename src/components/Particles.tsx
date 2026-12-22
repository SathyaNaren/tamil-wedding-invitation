import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib'

type Kind = 'petal' | 'gold'
interface Part {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  rot: number
  vr: number
  phase: number
  color: string
  kind: Kind
}

const PETAL_COLORS = ['#f6a21d', '#f7cf2c', '#ffffff', '#f4ead2', '#c8303f', '#f08a24']

/**
 * Falling flower petals + drifting golden dust.
 * Pauses when off-screen; disabled for reduced-motion users.
 */
export function Particles({ petals = 22, gold = 40, className = '' }: { petals?: number; gold?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || prefersReducedMotion()) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const small = window.innerWidth < 640
    const nPetals = Math.round(petals * (small ? 0.6 : 1))
    const nGold = Math.round(gold * (small ? 0.6 : 1))
    let w = 0
    let h = 0
    let dpr = 1
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const make = (kind: Kind, anywhere: boolean): Part => ({
      kind,
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : kind === 'petal' ? -20 : h + 10,
      vx: (Math.random() - 0.5) * (kind === 'petal' ? 0.35 : 0.15),
      vy: kind === 'petal' ? 0.35 + Math.random() * 0.55 : -(0.12 + Math.random() * 0.3),
      r: kind === 'petal' ? 4 + Math.random() * 5 : 0.8 + Math.random() * 1.8,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.03,
      phase: Math.random() * Math.PI * 2,
      color: kind === 'petal' ? PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)] : '#f3dc9f',
    })
    const parts: Part[] = [
      ...Array.from({ length: nPetals }, () => make('petal', true)),
      ...Array.from({ length: nGold }, () => make('gold', true)),
    ]
    let raf = 0
    let visible = true
    let t = 0
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      t += 1
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i]
        p.phase += 0.012
        p.x += p.vx + Math.sin(p.phase) * (p.kind === 'petal' ? 0.45 : 0.18)
        p.y += p.vy
        p.rot += p.vr
        if (p.kind === 'petal') {
          if (p.y > h + 20) parts[i] = make('petal', false)
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rot)
          ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(p.phase * 1.7)))
          ctx.fillStyle = p.color
          ctx.globalAlpha = 0.85
          ctx.beginPath()
          ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        } else {
          if (p.y < -10) parts[i] = make('gold', false)
          const a = 0.35 + 0.45 * Math.abs(Math.sin(p.phase * 2 + t * 0.01))
          ctx.globalAlpha = a
          ctx.fillStyle = p.color
          ctx.shadowColor = '#f3dc9f'
          ctx.shadowBlur = 6
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
          ctx.shadowBlur = 0
        }
      }
      ctx.globalAlpha = 1
    }
    raf = requestAnimationFrame(tick)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [petals, gold])

  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true" />
}
