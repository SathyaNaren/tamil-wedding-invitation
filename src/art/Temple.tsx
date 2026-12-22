import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { rng } from '../lib'

type P = { className?: string; style?: CSSProperties }

/**
 * Width, in drawing units, that exactly matches the on-screen shape of the SVG
 * when its drawing is `unitsHigh` tall — so hanging art fills any screen width
 * without being stretched or cropped.
 */
function useFittedWidth(unitsHigh: number, fallback: number) {
  const ref = useRef<SVGSVGElement>(null)
  const [width, setWidth] = useState(fallback)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect
      if (w && h) setWidth(Math.round((w / h) * unitsHigh))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [unitsHigh])
  return [ref, width] as const
}

/* ─────────────── carved wooden temple pillar with pothigai brackets ─────────────── */
export function Pillar({ className, style }: P) {
  const bands = [250, 450, 650, 830]
  return (
    <svg viewBox="0 0 160 1000" preserveAspectRatio="xMidYMax meet" className={className} style={style} aria-hidden="true">
      {/* pothigai bracket + plank */}
      <path d="M0 64 H160 V84 H0 Z" fill="url(#g-wood)" />
      <path d="M0 64 H160" stroke="#d5ad62" strokeWidth="2" />
      <path d="M0 84 H160" stroke="#d5ad62" strokeWidth="1" opacity="0.7" />
      <path
        d="M10 84 C10 112 30 122 46 120 L114 120 C130 122 150 112 150 84 Z"
        fill="url(#g-wood-v)"
        stroke="#d5ad62"
        strokeWidth="1.4"
      />
      {/* banana-flower pendants (vazhaipoo) */}
      {[16, 144].map((x) => (
        <g key={x} transform={`translate(${x} 96)`}>
          <path d="M0 0 C-7 10 -6 24 0 34 C6 24 7 10 0 0 Z" fill="url(#g-gold)" />
          <circle cy="38" r="2.6" fill="#d5ad62" />
        </g>
      ))}
      {/* capital: palagai + kalasa */}
      <rect x="30" y="120" width="100" height="12" fill="url(#g-gold-h)" />
      <path d="M40 132 C28 150 30 172 52 182 H108 C130 172 132 150 120 132 Z" fill="url(#g-wood)" stroke="#d5ad62" strokeWidth="1.2" />
      <path d="M48 150 Q80 162 112 150" stroke="#d5ad62" strokeWidth="1.2" fill="none" />
      <rect x="44" y="182" width="72" height="10" fill="url(#g-gold-h)" />
      {/* shaft */}
      <rect x="46" y="192" width="68" height="688" fill="url(#g-wood)" />
      {[58, 70, 90, 102].map((x) => (
        <line key={x} x1={x} y1="192" x2={x} y2="880" stroke="#000" strokeOpacity="0.18" strokeWidth="1" />
      ))}
      <line x1="80" y1="192" x2="80" y2="880" stroke="#c08a5a" strokeOpacity="0.25" strokeWidth="2" />
      {/* carved gold bands */}
      {bands.map((y) => (
        <g key={y}>
          <rect x="40" y={y} width="80" height="36" fill="url(#g-gold-h)" />
          <rect x="40" y={y} width="80" height="36" fill="none" stroke="#7d5823" strokeWidth="1" />
          {Array.from({ length: 5 }, (_, i) => (
            <path key={i} d={`M${48 + i * 16} ${y + 18} l6 -9 l6 9 l-6 9 Z`} fill="#541923" opacity="0.75" />
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i}>
              <circle cx={44 + i * 8} cy={y - 4} r="2.6" fill="#d5ad62" />
              <circle cx={44 + i * 8} cy={y + 40} r="2.6" fill="#d5ad62" />
            </g>
          ))}
        </g>
      ))}
      {/* lotus medallions between bands */}
      {[350, 550, 740].map((y) => (
        <g key={y} transform={`translate(80 ${y})`} fill="none" stroke="#d5ad62" strokeWidth="1.3">
          <path d="M0 -22 C-10 -10 -10 4 0 12 C10 4 10 -10 0 -22 Z" />
          <path d="M0 12 C-14 6 -20 -6 -18 -14 M0 12 C14 6 20 -6 18 -14" />
          <circle r="2.6" cy="-4" fill="#d5ad62" />
        </g>
      ))}
      {/* base / plinth */}
      <path d="M36 880 H124 L132 900 H28 Z" fill="url(#g-gold-h)" />
      <rect x="22" y="900" width="116" height="40" fill="url(#g-wood)" stroke="#d5ad62" strokeWidth="1.2" />
      <path d="M30 920 H130" stroke="#d5ad62" strokeWidth="1" strokeDasharray="2 6" />
      <rect x="10" y="940" width="140" height="22" fill="url(#g-gold-h)" />
      <rect x="0" y="962" width="160" height="38" fill="url(#g-wood)" />
    </svg>
  )
}

/* ─────────────── hanging jasmine / marigold strand ─────────────── */
export function GarlandStrand({
  length = 400,
  seed = 1,
  className,
  style,
  marigold = 'url(#g-marigold)',
}: P & { length?: number; seed?: number; marigold?: string }) {
  const r = rng(seed)
  const items = []
  let y = 6
  let i = 0
  while (y < length - 34) {
    if (i % 7 === 6) {
      items.push(
        <g key={i}>
          <circle cx="15" cy={y + 6} r="8" fill={marigold} />
          <circle cx="15" cy={y + 6} r="5.5" fill="none" stroke="#b25a07" strokeOpacity="0.5" strokeDasharray="1.5 2" />
          <circle cx="15" cy={y + 6} r="2.4" fill="#b25a07" opacity="0.5" />
        </g>,
      )
      y += 16
    } else if (i % 7 === 3) {
      items.push(
        <g key={i}>
          {[-5, 0, 5].map((dx) => (
            <ellipse key={dx} cx={15 + dx} cy={y + 4} rx="2.6" ry="4.6" fill="#f08a24" transform={`rotate(${dx * 4} ${15 + dx} ${y + 4})`} />
          ))}
        </g>,
      )
      y += 10
    } else {
      const rot = (i % 2 ? 1 : -1) * (18 + r() * 16)
      items.push(
        <ellipse key={i} cx="15" cy={y + 4} rx="3.4" ry="5.6" fill="url(#g-jasmine)" transform={`rotate(${rot.toFixed(1)} 15 ${y + 4})`} />,
      )
      y += 8.2
    }
    i++
  }
  return (
    <svg viewBox={`0 0 30 ${length}`} width="30" height={length} className={className} style={style} aria-hidden="true">
      <line x1="15" y1="0" x2="15" y2={length - 30} stroke="#f4e8d0" strokeOpacity="0.4" strokeWidth="0.8" />
      {items}
      {/* tassel: rose + jasmine drops */}
      <circle cx="15" cy={length - 26} r="7" fill="url(#g-rose)" />
      <path d={`M10 ${length - 28} q5 -4 10 0`} stroke="#ff8fa0" strokeOpacity="0.5" fill="none" />
      {[-6, 0, 6].map((dx, k) => (
        <ellipse key={dx} cx={15 + dx} cy={length - 12 + (k === 1 ? 4 : 0)} rx="2.6" ry="5" fill="url(#g-jasmine)" />
      ))}
    </svg>
  )
}

/* ─────────────── mango-leaf toranam ─────────────── */
export function Toranam({ className, style }: P) {
  const [ref, width] = useFittedWidth(92, 1200)
  const leaves = []
  const n = Math.max(1, Math.round(width / 38))
  const step = width / n
  for (let i = 0; i < n; i++) {
    const x = step * (i + 0.5)
    const len = 58 + (i % 3) * 6
    const rot = ((i % 5) - 2) * 3
    leaves.push(
      <g key={i} transform={`translate(${x.toFixed(1)} 14) rotate(${rot})`}>
        <path d={`M0 0 C-12 ${len * 0.3} -10 ${len * 0.75} 0 ${len} C10 ${len * 0.75} 12 ${len * 0.3} 0 0 Z`} fill="url(#g-leaf)" />
        <path d={`M0 2 V${len - 4}`} stroke="#a8c98a" strokeOpacity="0.55" strokeWidth="1" />
      </g>,
    )
    if (i < n - 1)
      leaves.push(
        <g key={`m${i}`}>
          <circle cx={x + step / 2} cy="15" r="8" fill={i % 2 ? 'url(#g-marigold)' : 'url(#g-marigold-y)'} />
          <circle cx={x + step / 2} cy="15" r="5" fill="none" stroke="#9a4e06" strokeOpacity="0.45" strokeDasharray="1.4 2" />
        </g>,
      )
  }
  return (
    <svg ref={ref} viewBox={`0 0 ${width} 92`} preserveAspectRatio="xMidYMin meet" className={className} style={style} aria-hidden="true">
      <path d={`M0 13 H${width}`} stroke="#c9a35a" strokeWidth="3" />
      {leaves}
    </svg>
  )
}

/* ─────────────── jasmine + marigold festoon (swag) ─────────────── */
export function Festoon({ className, style, swags = 3, depth = 110 }: P & { swags?: number; depth?: number }) {
  const [ref, width] = useFittedWidth(depth + 40, 1200)
  // keep each swag a natural length on every screen
  const count = Math.max(2, Math.round((width / 1200) * swags))
  const out = []
  const w = width / count
  for (let s = 0; s < count; s++) {
    const x0 = s * w
    for (let k = 0; k <= 34; k++) {
      const t = k / 34
      const x = x0 + t * w
      const y = 8 + Math.sin(t * Math.PI) * depth
      const isMari = k % 4 === 0
      out.push(
        isMari ? (
          <circle key={`${s}-${k}`} cx={x} cy={y} r="10" fill={s % 2 ? 'url(#g-marigold-y)' : 'url(#g-marigold)'} />
        ) : (
          <g key={`${s}-${k}`}>
            <circle cx={x} cy={y - 3} r="5.2" fill="url(#g-jasmine)" />
            <circle cx={x} cy={y + 4} r="4.6" fill="url(#g-jasmine)" />
          </g>
        ),
      )
    }
    // knot drop at each joint
    out.push(
      <g key={`d${s}`} transform={`translate(${x0} 8)`}>
        <circle r="12" fill="url(#g-rose)" />
        <ellipse cy="22" rx="4" ry="9" fill="url(#g-jasmine)" />
        <ellipse cy="38" rx="3.4" ry="7" fill="#f08a24" />
      </g>,
    )
  }
  out.push(<circle key="end" cx={width} cy="8" r="12" fill="url(#g-rose)" />)
  return (
    <svg ref={ref} viewBox={`0 -6 ${width} ${depth + 40}`} preserveAspectRatio="xMidYMin meet" className={className} style={style} aria-hidden="true">
      {out}
    </svg>
  )
}

/* ─────────────── brass temple bell ─────────────── */
export function Bell({ className, style }: P) {
  return (
    <svg viewBox="0 0 40 110" className={className} style={style} aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={i} cx="20" cy={6 + i * 9} rx="3" ry="5" fill="none" stroke="url(#g-brass)" strokeWidth="2" />
      ))}
      <path d="M20 58 C10 58 9 70 8 82 C7 92 3 94 2 98 H38 C37 94 33 92 32 82 C31 70 30 58 20 58 Z" fill="url(#g-brass)" />
      <path d="M6 92 H34" stroke="#5e4318" strokeOpacity="0.6" />
      <circle cx="20" cy="104" r="4" fill="url(#g-brass)" />
    </svg>
  )
}

/* ─────────────── kuthu vilakku (five-faced brass lamp) ─────────────── */
export function KuthuVilakku({ className, style }: P) {
  const flames = [
    { x: 22, y: 168, s: 0.85, c: 'f2' },
    { x: 62, y: 160, s: 0.7, c: 'f3' },
    { x: 100, y: 156, s: 1, c: '' },
    { x: 138, y: 160, s: 0.7, c: 'f2' },
    { x: 178, y: 168, s: 0.85, c: 'f3' },
  ]
  return (
    <svg viewBox="0 0 200 640" className={className} style={style} aria-hidden="true">
      {/* glow */}
      <ellipse className="flame-glow" cx="100" cy="140" rx="150" ry="110" fill="url(#g-glow)" />
      {/* crest (top finial) */}
      <path
        d="M100 4 C86 18 70 22 70 42 C70 60 88 66 100 80 C112 66 130 60 130 42 C130 22 114 18 100 4 Z"
        fill="url(#g-brass)"
      />
      <path d="M100 18 C92 28 84 32 84 42 C84 52 94 56 100 64 C106 56 116 52 116 42 C116 32 108 28 100 18 Z" fill="none" stroke="#5e4318" strokeOpacity="0.6" />
      <rect x="95" y="80" width="10" height="50" fill="url(#g-brass)" />
      <ellipse cx="100" cy="100" rx="11" ry="6" fill="url(#g-brass)" />
      {/* oil bowl with 5 spouts */}
      <path
        d="M4 168 C20 160 40 164 50 160 C70 152 130 152 150 160 C160 164 180 160 196 168 C180 178 170 184 150 190 C130 198 70 198 50 190 C30 184 20 178 4 168 Z"
        fill="url(#g-brass)"
      />
      <path d="M30 176 C70 188 130 188 170 176" stroke="#5e4318" strokeOpacity="0.5" fill="none" />
      {flames.map((f, i) => (
        <g key={i} transform={`translate(${f.x} ${f.y}) scale(${f.s})`}>
          <path className={`flame ${f.c}`} d="M0 0 C-9 -10 -10 -26 0 -46 C10 -26 9 -10 0 0 Z" fill="url(#g-flame)" />
          <path className={`flame ${f.c}`} d="M0 -2 C-4 -8 -4 -16 0 -24 C4 -16 4 -8 0 -2 Z" fill="#fffdf2" opacity="0.85" />
        </g>
      ))}
      {/* stem */}
      <path d="M92 196 H108 L104 260 H96 Z" fill="url(#g-brass)" />
      {[262, 330, 400, 460].map((y, i) => (
        <g key={y}>
          <ellipse cx="100" cy={y} rx={i % 2 ? 14 : 20} ry="8" fill="url(#g-brass)" />
          <rect x="94" y={y + 6} width="12" height={i === 3 ? 60 : 62} fill="url(#g-brass)" />
        </g>
      ))}
      <ellipse cx="100" cy="300" rx="10" ry="16" fill="url(#g-brass)" />
      {/* base */}
      <path d="M90 524 C70 540 30 560 18 600 H182 C170 560 130 540 110 524 Z" fill="url(#g-brass)" />
      <ellipse cx="100" cy="604" rx="92" ry="12" fill="url(#g-brass)" />
      <ellipse cx="100" cy="618" rx="98" ry="10" fill="url(#g-brass)" />
      <path d="M40 584 C80 572 120 572 160 584" stroke="#5e4318" strokeOpacity="0.45" fill="none" />
    </svg>
  )
}

/* ─────────────── banana plant ─────────────── */
function leafPath(x0: number, y0: number, angle: number, len: number, w: number, droop: number) {
  const a = (angle * Math.PI) / 180
  const tipx = x0 + Math.cos(a) * len
  const tipy = y0 + Math.sin(a) * len + droop
  const cx = x0 + Math.cos(a) * len * 0.55
  const cy = y0 + Math.sin(a) * len * 0.55 - droop * 0.35
  const N = 24
  const left: string[] = []
  const right: string[] = []
  const mid: string[] = []
  for (let i = 0; i <= N; i++) {
    const t = i / N
    const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * tipx
    const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * tipy
    const dx = 2 * (1 - t) * (cx - x0) + 2 * t * (tipx - cx)
    const dy = 2 * (1 - t) * (cy - y0) + 2 * t * (tipy - cy)
    const l = Math.hypot(dx, dy) || 1
    const nx = -dy / l
    const ny = dx / l
    const width = w * Math.sin(Math.PI * Math.min(1, t * 1.15)) ** 0.7 * (t < 0.06 ? t / 0.06 : 1)
    const tear = i % 5 === 2 ? 0.82 : 1
    left.push(`${(x + nx * width * tear).toFixed(1)},${(y + ny * width * tear).toFixed(1)}`)
    right.push(`${(x - nx * width).toFixed(1)},${(y - ny * width).toFixed(1)}`)
    mid.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return {
    outline: `M${left.join(' L')} L${right.reverse().join(' L')} Z`,
    rib: `M${mid.join(' L')}`,
  }
}

export function BananaPlant({ className, style, flip = false }: P & { flip?: boolean }) {
  const leaves = [
    { a: -150, l: 260, w: 44, d: 90 },
    { a: -118, l: 300, w: 46, d: 40 },
    { a: -92, l: 290, w: 42, d: -10 },
    { a: -64, l: 300, w: 46, d: 40 },
    { a: -32, l: 260, w: 44, d: 90 },
    { a: -100, l: 200, w: 30, d: 0 },
  ].map((p) => leafPath(200, 330, p.a, p.l, p.w, p.d))
  return (
    <svg viewBox="0 0 400 900" className={className} style={{ ...style, transform: flip ? 'scaleX(-1)' : undefined }} aria-hidden="true">
      <path d="M180 900 C182 700 186 500 190 330 H210 C214 500 218 700 220 900 Z" fill="url(#g-banana)" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${186 + i * 9} 900 C${188 + i * 8} 700 ${191 + i * 6} 500 ${193 + i * 5} 340`} stroke="#203d1e" strokeOpacity="0.35" fill="none" />
      ))}
      {leaves.map((lf, i) => (
        <g key={i}>
          <path d={lf.outline} fill="url(#g-banana)" stroke="#1d361c" strokeOpacity="0.4" />
          <path d={lf.rib} stroke="#c7dba0" strokeOpacity="0.6" strokeWidth="2.2" fill="none" />
        </g>
      ))}
    </svg>
  )
}

/* ─────────────── kalasam: brass pot with mango leaves & coconut ─────────────── */
export function Kalasam({ className, style }: P) {
  const leaves = [-70, -45, -22, 0, 22, 45, 70]
  return (
    <svg viewBox="0 0 240 280" className={className} style={style} aria-hidden="true">
      {leaves.map((a, i) => (
        <g key={i} transform={`translate(120 112) rotate(${a})`}>
          <path d="M0 0 C-14 -26 -12 -64 0 -86 C12 -64 14 -26 0 0 Z" fill="url(#g-leaf)" />
          <path d="M0 -4 V-80" stroke="#a8c98a" strokeOpacity="0.55" />
        </g>
      ))}
      {/* coconut */}
      <ellipse cx="120" cy="84" rx="30" ry="36" fill="url(#g-coconut)" />
      <path d="M120 48 C116 36 124 30 120 22" stroke="#7a4a22" strokeWidth="3" fill="none" />
      <path d="M100 70 C110 64 130 64 140 70" stroke="#e7c48a" strokeOpacity="0.3" fill="none" />
      <circle cx="120" cy="96" r="5" fill="#b81f2f" />
      {/* pot */}
      <path d="M82 116 H158 L150 132 H90 Z" fill="url(#g-brass)" />
      <path d="M90 132 C40 150 36 240 90 262 H150 C204 240 200 150 150 132 Z" fill="url(#g-brass)" />
      <path d="M58 190 C90 204 150 204 182 190" stroke="#e8b923" strokeWidth="6" fill="none" opacity="0.85" />
      <path d="M58 190 C90 204 150 204 182 190" stroke="#8b1d2c" strokeWidth="1.4" strokeDasharray="3 5" fill="none" />
      <circle cx="120" cy="226" r="6" fill="#b81f2f" />
      <path d="M114 226 h-10 M126 226 h10" stroke="#f4e8d0" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <ellipse cx="120" cy="268" rx="40" ry="8" fill="url(#g-brass)" />
    </svg>
  )
}

/* ─────────────── gopuram (temple tower) silhouette ─────────────── */
export function Gopuram({ className, style, tiers = 7, fill = '#d5ad62' }: P & { tiers?: number; fill?: string }) {
  const parts = []
  const H = 52
  let y = 560
  for (let k = 0; k < tiers; k++) {
    const w = 280 - k * 30
    const x = 150 - w / 2
    y -= H
    parts.push(
      <g key={k}>
        <rect x={x} y={y} width={w} height={H} fill={fill} opacity={0.9 - k * 0.04} />
        <rect x={x - 6} y={y} width={w + 12} height="6" fill={fill} />
        {Array.from({ length: Math.max(1, Math.floor(w / 30)) }, (_, i) => {
          const nx = x + 10 + i * ((w - 20) / Math.max(1, Math.floor(w / 30)))
          return <path key={i} d={`M${nx} ${y + H - 6} v-24 a8 8 0 0 1 16 0 v24 z`} fill="#000" opacity="0.22" />
        })}
      </g>,
    )
  }
  const topW = 280 - tiers * 30 + 10
  const tx = 150 - topW / 2
  parts.push(
    <path
      key="shala"
      d={`M${tx} ${y} V${y - 26} C${tx} ${y - 62} ${tx + topW} ${y - 62} ${tx + topW} ${y - 26} V${y} Z`}
      fill={fill}
    />,
  )
  for (let i = 0; i < 5; i++) {
    const kx = tx + 8 + i * ((topW - 16) / 4)
    parts.push(
      <g key={`k${i}`} transform={`translate(${kx} ${y - 54})`}>
        <ellipse cx="0" cy="0" rx="6" ry="7" fill={fill} />
        <path d="M0 -6 L0 -22" stroke={fill} strokeWidth="2.4" />
      </g>,
    )
  }
  return (
    <svg viewBox="0 0 300 600" preserveAspectRatio="xMidYMax meet" className={className} style={style} aria-hidden="true">
      <rect x="0" y="560" width="300" height="40" fill={fill} />
      <path d="M120 600 V570 a30 30 0 0 1 60 0 V600 Z" fill="#000" opacity="0.3" />
      {parts}
    </svg>
  )
}

/* ─────────────── yagam / homam: the sacred marriage fire ─────────────── */
const flameShape = 'M0 0 C-26 -6 -30 -36 -14 -58 C-8 -68 -10 -84 2 -104 C4 -80 22 -72 24 -48 C32 -52 32 -62 30 -70 C46 -44 38 -8 0 0 Z'

export function Homam({ className, style }: P) {
  // back to front, so the small bright tongues sit inside the tall ones
  const flames = [
    { x: 122, s: 0.95, c: 'f2' },
    { x: 182, s: 1.05, c: 'f3' },
    { x: 150, s: 1.5, c: '' },
    { x: 134, s: 0.8, c: 'f3' },
    { x: 168, s: 0.7, c: 'f2' },
  ]
  const tiers = [
    { y: 182, w: 148, h: 26 },
    { y: 208, w: 184, h: 28 },
    { y: 236, w: 222, h: 30 },
  ]
  return (
    <svg viewBox="0 0 300 280" className={className} style={style} aria-hidden="true">
      <ellipse className="flame-glow" cx="150" cy="130" rx="150" ry="125" fill="url(#g-glow)" />
      {/* smoke */}
      {[132, 164].map((x, i) => (
        <path key={x} className="smoke" style={{ animationDelay: `${i * -2.2}s` }} d={`M${x} 70 C${x - 18} 52 ${x + 16} 40 ${x - 4} 18 C${x - 14} 8 ${x - 2} 2 ${x + 4} 0`} stroke="#f4e8d0" strokeWidth="5" strokeLinecap="round" fill="none" />
      ))}
      {flames.map((f, i) => (
        <g key={i} transform={`translate(${f.x} 178) scale(${f.s})`}>
          <g className={`flame ${f.c}`}>
            <path d={flameShape} fill="url(#g-flame)" />
            <path d={flameShape} transform="scale(0.45)" fill="#fff3b0" opacity="0.85" />
          </g>
        </g>
      ))}
      {/* samidh — sacred sticks */}
      {[-24, -9, 11, 26].map((a, i) => (
        <rect key={a} x="104" y={168 + (i % 2) * 4} width="92" height="8" rx="4" fill="url(#g-wood)" stroke="#d5ad62" strokeOpacity="0.4" transform={`rotate(${a} 150 ${172 + (i % 2) * 4})`} />
      ))}
      {/* stepped brick kundam with turmeric and kumkum */}
      {tiers.map((t) => (
        <g key={t.y}>
          <rect x={150 - t.w / 2} y={t.y} width={t.w} height={t.h} fill="#8c3b22" stroke="url(#g-gold-h)" strokeWidth="2" />
          <rect x={150 - t.w / 2} y={t.y} width={t.w} height="6" fill="#e2a72e" />
          {Array.from({ length: Math.floor(t.w / 30) }, (_, i) => {
            const x = 150 - ((Math.floor(t.w / 30) - 1) * 30) / 2 + i * 30
            return (
              <g key={i}>
                <path d={`M${x - 8} ${t.y + 11} V${t.y + t.h - 5} M${x} ${t.y + 11} V${t.y + t.h - 5} M${x + 8} ${t.y + 11} V${t.y + t.h - 5}`} stroke="#f4e8d0" strokeWidth="2.4" />
                <circle cx={x} cy={t.y + (t.h + 6) / 2} r="3.4" fill="#c0182c" />
              </g>
            )
          })}
        </g>
      ))}
      <rect x="30" y="266" width="240" height="9" rx="2" fill="url(#g-brass)" />
    </svg>
  )
}
