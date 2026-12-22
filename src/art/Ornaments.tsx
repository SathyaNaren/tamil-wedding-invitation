import type { CSSProperties } from 'react'

type P = { className?: string; style?: CSSProperties; color?: string }

/** A single lotus petal path pointing up from (0,0). */
export function petalPath(len: number, w: number) {
  return `M0,0 C${-w},${-len * 0.35} ${-w * 0.55},${-len * 0.8} 0,${-len} C${w * 0.55},${-len * 0.8} ${w},${-len * 0.35} 0,0 Z`
}

export function Lotus({ className, style, color = 'url(#g-gold)' }: P) {
  return (
    <svg viewBox="-60 -62 120 72" className={className} style={style} aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round">
        {[-62, -32, 32, 62].map((a) => (
          <path key={a} d={petalPath(a % 62 === 0 ? 40 : 50, 16)} transform={`rotate(${a})`} />
        ))}
        <path d={petalPath(58, 18)} />
        <path d="M-50,4 Q0,14 50,4" />
      </g>
      <circle cx="0" cy="-26" r="4" fill={color} />
    </svg>
  )
}

export function Divider({ className, style, color = 'url(#g-gold-h)' }: P) {
  return (
    <svg viewBox="0 0 320 28" className={className} style={style} aria-hidden="true">
      <g stroke={color} fill="none" strokeWidth="1.4">
        <path d="M6 14 H118" />
        <path d="M202 14 H314" />
        <path d="M118 14 l10 -7 l10 7 l-10 7 Z" />
        <path d="M182 14 l10 -7 l10 7 l-10 7 Z" />
        <path d="M160 2 C150 10 150 18 160 26 C170 18 170 10 160 2 Z" />
        <path d="M146 14 C150 8 155 6 160 6 M174 14 C170 8 165 6 160 6" />
      </g>
      <g fill={color}>
        <circle cx="6" cy="14" r="2" />
        <circle cx="314" cy="14" r="2" />
        <circle cx="160" cy="14" r="2.6" />
        <circle cx="96" cy="14" r="1.4" />
        <circle cx="224" cy="14" r="1.4" />
      </g>
    </svg>
  )
}

/** Ornamental corner – place with rotate/scale to mirror. */
export function Corner({ className, style, color = 'url(#g-gold)' }: P) {
  return (
    <svg viewBox="0 0 120 120" className={className} style={style} aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round">
        <path d="M4 116 V24 Q4 4 24 4 H116" />
        <path d="M12 116 V30 Q12 12 30 12 H116" strokeWidth="0.9" />
        <path d="M30 30 C46 26 54 38 46 46 C40 52 32 46 36 40 C39 36 44 38 43 42" />
        <path d="M30 30 C26 46 38 54 46 46" />
        <path d="M54 22 C66 16 80 20 92 26 M22 54 C16 66 20 80 26 92" />
        <path d="M60 22 c6 -6 14 -6 18 0 c-6 4 -12 4 -18 0 Z" />
        <path d="M22 60 c-6 6 -6 14 0 18 c4 -6 4 -12 0 -18 Z" />
      </g>
      <g fill={color}>
        <circle cx="24" cy="24" r="3" />
        <circle cx="100" cy="27" r="1.8" />
        <circle cx="27" cy="100" r="1.8" />
        <circle cx="84" cy="12" r="1.4" />
        <circle cx="12" cy="84" r="1.4" />
      </g>
    </svg>
  )
}

/** Four corners for a framed panel. */
export function FrameCorners({ size = 64, inset = 10, color }: { size?: number; inset?: number; color?: string }) {
  const s = { width: size, height: size, position: 'absolute' as const }
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <Corner color={color} style={{ ...s, top: inset, left: inset }} />
      <Corner color={color} style={{ ...s, top: inset, right: inset, transform: 'scaleX(-1)' }} />
      <Corner color={color} style={{ ...s, bottom: inset, left: inset, transform: 'scaleY(-1)' }} />
      <Corner color={color} style={{ ...s, bottom: inset, right: inset, transform: 'scale(-1,-1)' }} />
    </div>
  )
}

/** Pillaiyar suzhi “உ” – the traditional auspicious mark at the top of Tamil invitations. */
export function PillaiyarSuzhi({ className }: { className?: string }) {
  return (
    <span className={`tamil gold-foil ${className ?? ''}`} aria-label="Pillaiyar suzhi, an auspicious mark">
      உ
    </span>
  )
}

/**
 * Thiruvachi-style temple arch (prabhavali): pointed arch with flame scallops.
 * viewBox 0 0 400 520 — the opening is roughly the inner area.
 */
export function TempleArch({ className, style, color = 'url(#g-gold)', flames = true }: P & { flames?: boolean }) {
  const cx = 200
  const cy = 200
  const r = 170
  const items = []
  if (flames) {
    for (let i = 0; i <= 18; i++) {
      const a = Math.PI + (i / 18) * Math.PI
      const x = cx + Math.cos(a) * (r + 16)
      const y = cy + Math.sin(a) * (r + 16)
      const deg = (a * 180) / Math.PI + 90
      items.push(
        <path
          key={i}
          d="M0,6 C-7,0 -6,-10 0,-18 C1,-12 7,-8 5,-2 C4,2 2,5 0,6 Z"
          transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)})`}
          fill={color}
        />,
      )
    }
  }
  return (
    <svg viewBox="0 0 400 520" className={className} style={style} aria-hidden="true">
      <g fill="none" stroke={color} strokeLinecap="round">
        <path d={`M30 520 V${cy} A${r} ${r} 0 0 1 370 ${cy} V520`} strokeWidth="3" />
        <path d={`M44 520 V${cy} A${r - 14} ${r - 14} 0 0 1 356 ${cy} V520`} strokeWidth="1.2" />
        <path d={`M14 520 V${cy} A${r + 2} ${r + 2} 0 0 1 386 ${cy}`} strokeWidth="0.8" opacity="0.7" />
        {/* cusps */}
        <path
          d={Array.from({ length: 9 }, (_, i) => {
            const a0 = Math.PI + (i / 9) * Math.PI
            const a1 = Math.PI + ((i + 1) / 9) * Math.PI
            const rr = r - 26
            const x0 = cx + Math.cos(a0) * rr
            const y0 = cy + Math.sin(a0) * rr
            const x1 = cx + Math.cos(a1) * rr
            const y1 = cy + Math.sin(a1) * rr
            return `${i === 0 ? `M${x0.toFixed(1)} ${y0.toFixed(1)}` : ''} A 16 16 0 0 0 ${x1.toFixed(1)} ${y1.toFixed(1)}`
          }).join(' ')}
          strokeWidth="1.4"
        />
        <path d="M30 320 H44 M356 320 H370 M30 420 H44 M356 420 H370" strokeWidth="1.4" />
      </g>
      {items}
      <g transform={`translate(${cx} 6)`} fill={color}>
        <path d="M0,-4 C-9,8 -9,18 0,26 C9,18 9,8 0,-4 Z" />
        <circle cx="0" cy="32" r="4" />
      </g>
    </svg>
  )
}

/** Wedding monogram emblem used on the seal & elsewhere. */
export function Monogram({
  className,
  style,
  stroke = 'currentColor',
  fill = 'currentColor',
}: {
  className?: string
  style?: CSSProperties
  stroke?: string
  fill?: string
}) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden="true">
      <g fill="none" stroke={stroke} strokeWidth="2.4">
        <circle cx="100" cy="100" r="78" />
        <circle cx="100" cy="100" r="70" strokeWidth="1" />
      </g>
      {/* mango-leaf + jasmine wreath */}
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2
        const x = 100 + Math.cos(a) * 86
        const y = 100 + Math.sin(a) * 86
        const deg = (a * 180) / Math.PI
        return i % 2 === 0 ? (
          <path
            key={i}
            d="M0,0 C4,-5 12,-5 16,0 C12,5 4,5 0,0 Z"
            transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(deg + 90).toFixed(1)}) translate(-8 0)`}
            fill={fill}
          />
        ) : (
          <circle key={i} cx={x} cy={y} r="3" fill={fill} />
        )
      })}
      <text
        x="100"
        y="114"
        textAnchor="middle"
        fontFamily="Great Vibes, cursive"
        fontWeight="400"
        fontSize="58"
        fill={fill}
      >
        D<tspan fontSize="30" dy="-4" dx="2">&amp;</tspan>
        <tspan dy="4" dx="2">S</tspan>
      </text>
      <path d="M70 132 Q100 142 130 132" stroke={stroke} strokeWidth="1.4" fill="none" />
      <path d="M100 52 c-5 6 -5 12 0 16 c5 -4 5 -10 0 -16 Z" fill={fill} />
    </svg>
  )
}
