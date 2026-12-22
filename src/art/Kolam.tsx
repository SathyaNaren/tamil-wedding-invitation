import { motion } from 'framer-motion'
import { useMemo, type CSSProperties } from 'react'

/**
 * Procedural kolam inspired by traditional braided (sikku-style) kolam:
 * nested braided squares with pulli dots inside every loop, lotus motifs at the
 * corners and scalloped crowns on each side. Lines draw themselves when visible.
 */

type Pt = [number, number]

function superellipse(a: number, n: number, samples = 720): Pt[] {
  const pts: Pt[] = []
  for (let i = 0; i < samples; i++) {
    const t = (i / samples) * Math.PI * 2
    const c = Math.cos(t)
    const s = Math.sin(t)
    pts.push([a * Math.sign(c) * Math.abs(c) ** (2 / n), a * Math.sign(s) * Math.abs(s) ** (2 / n)])
  }
  return pts
}

function braid(a: number, amp: number, waveLen: number) {
  const base = superellipse(a, 6)
  // cumulative arc length
  const L: number[] = [0]
  for (let i = 1; i <= base.length; i++) {
    const p = base[i % base.length]
    const q = base[i - 1]
    L.push(L[i - 1] + Math.hypot(p[0] - q[0], p[1] - q[1]))
  }
  const total = L[L.length - 1]
  const waves = Math.max(4, Math.round(total / waveLen / 4) * 4)
  const strands: string[] = []
  const dots: Pt[] = []
  for (const phase of [0, Math.PI]) {
    let d = ''
    const N = 900
    let j = 0
    for (let k = 0; k <= N; k++) {
      const target = (k / N) * total
      while (j < base.length - 1 && L[j + 1] < target) j++
      const p0 = base[j % base.length]
      const p1 = base[(j + 1) % base.length]
      const seg = L[j + 1] - L[j] || 1
      const f = (target - L[j]) / seg
      const x = p0[0] + (p1[0] - p0[0]) * f
      const y = p0[1] + (p1[1] - p0[1]) * f
      const tx = (p1[0] - p0[0]) / seg
      const ty = (p1[1] - p0[1]) / seg
      const off = amp * Math.sin((target / total) * waves * Math.PI * 2 + phase)
      const nx = ty
      const ny = -tx
      d += `${k === 0 ? 'M' : 'L'}${(x + nx * off).toFixed(1)},${(y + ny * off).toFixed(1)}`
      if (phase === 0 && k < N) {
        // dot at the middle of each loop (where strands are furthest apart)
        const w = ((target / total) * waves * 2) % 2
        const prevW = (((k - 1) / N) * waves * 2) % 2
        if (k > 0 && ((w >= 0.5 && prevW < 0.5) || (w >= 1.5 && prevW < 1.5))) dots.push([x, y])
      }
    }
    strands.push(d + 'Z')
  }
  return { strands, dots }
}

function petal(cx: number, cy: number, len: number, w: number, deg: number) {
  return {
    d: `M0,0 C${-w},${-len * 0.35} ${-w * 0.5},${-len * 0.85} 0,${-len} C${w * 0.5},${-len * 0.85} ${w},${-len * 0.35} 0,0 Z`,
    t: `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${deg})`,
  }
}

export function Kolam({
  className,
  style,
  color = '#f4e8d0',
  strokeWidth = 2.2,
  animate = true,
  duration = 2.6,
  rings = 4,
}: {
  className?: string
  style?: CSSProperties
  color?: string
  strokeWidth?: number
  animate?: boolean
  duration?: number
  rings?: number
}) {
  const art = useMemo(() => {
    const paths: { d: string; t?: string; w?: number }[] = []
    const dots: Pt[] = []
    for (let r = 0; r < rings; r++) {
      const a = 60 + r * 40
      const b = braid(a, 9, 22)
      b.strands.forEach((d) => paths.push({ d }))
      dots.push(...b.dots)
    }
    const outer = 60 + (rings - 1) * 40 + 22
    // scalloped crowns on four sides
    for (let s = 0; s < 4; s++) {
      const deg = s * 90
      for (let k = 0; k < 3; k++) {
        const h = 46 - k * 13
        const w = 70 - k * 20
        const y0 = -outer - 4 - k * 4
        paths.push({
          d: `M${-w},${y0} C${-w * 0.7},${y0 - h * 0.6} ${-w * 0.25},${y0 - h} 0,${y0 - h - 6} C${w * 0.25},${y0 - h} ${w * 0.7},${y0 - h * 0.6} ${w},${y0}`,
          t: `rotate(${deg})`,
        })
      }
      const tip = petal(0, -outer - 62, 26, 10, 0)
      paths.push({ d: tip.d, t: `rotate(${deg}) ${tip.t}` })
      dots.push(
        ...[-38, -14, 14, 38].map((x) => {
          const rad = (deg * Math.PI) / 180
          const y = -outer - 18
          return [x * Math.cos(rad) - y * Math.sin(rad), x * Math.sin(rad) + y * Math.cos(rad)] as Pt
        }),
      )
    }
    // lotus at four diagonal corners
    for (let s = 0; s < 4; s++) {
      const deg = 45 + s * 90
      const R = outer * 1.08 + 10
      const rad = ((deg - 90) * Math.PI) / 180
      const cx = Math.cos(rad) * R
      const cy = Math.sin(rad) * R
      ;[-40, -20, 0, 20, 40].forEach((o, i) => {
        const p = petal(cx, cy, i === 2 ? 58 : i % 2 ? 50 : 40, 15, deg + o)
        paths.push({ d: p.d, t: p.t })
      })
      // spiral bud at the lotus heart
      paths.push({
        d: `M${cx},${cy} m-9,0 a9,9 0 1,0 18,0 a9,9 0 1,0 -18,0 m5,0 a4,4 0 1,1 8,0`,
      })
    }
    return { paths, dots, extent: outer + 120 }
  }, [rings])

  const v = art.extent
  return (
    <svg viewBox={`${-v} ${-v} ${v * 2} ${v * 2}`} className={className} style={style} aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        {art.paths.map((p, i) =>
          animate ? (
            <motion.path
              key={i}
              d={p.d}
              transform={p.t}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration, delay: (i % 24) * 0.06, ease: [0.45, 0, 0.2, 1] }}
            />
          ) : (
            <path key={i} d={p.d} transform={p.t} />
          ),
        )}
      </g>
      <g fill={color}>
        {art.dots.map(([x, y], i) =>
          animate ? (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r={strokeWidth * 1.35}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.6 + (i % 40) * 0.03 }}
            />
          ) : (
            <circle key={i} cx={x} cy={y} r={strokeWidth * 1.35} />
          ),
        )}
      </g>
    </svg>
  )
}
