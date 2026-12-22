import { motion, useTransform, type MotionValue } from 'framer-motion'
import { forwardRef, useMemo } from 'react'
import { Monogram } from '../art/Ornaments'

/** Irregular wax-blob outline (deterministic). */
function blobPath(cx: number, cy: number, r: number) {
  const pts: string[] = []
  const N = 40
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2
    const rr = r * (1 + 0.035 * Math.sin(a * 5 + 1) + 0.025 * Math.sin(a * 9 + 2) + 0.02 * Math.cos(a * 13))
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`)
  }
  return `M${pts.join(' L')} Z`
}

const CRACK = 'M100,0 L104,22 L94,40 L108,62 L96,84 L104,104 L92,126 L106,148 L98,170 L102,200'
const LEFT_CLIP = `M0,0 ${CRACK.replace('M', 'L')} L0,200 Z`
const RIGHT_CLIP = `M200,0 ${CRACK.replace('M', 'L')} L200,200 Z`

function SealFace({ clip, id }: { clip: string; id: string }) {
  const blob = useMemo(() => blobPath(100, 100, 82), [])
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full overflow-visible">
      <defs>
        <clipPath id={id}>
          <path d={clip} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <path d={blob} fill="url(#g-wax)" />
        <circle cx="100" cy="100" r="64" fill="none" stroke="#7d5823" strokeOpacity="0.55" strokeWidth="5" />
        <circle cx="100" cy="100" r="64" fill="none" stroke="#fff3cf" strokeOpacity="0.5" strokeWidth="1.4" transform="translate(-1.4 -1.4)" />
        <g transform="translate(36 36) scale(0.64)" opacity="0.92">
          <g transform="translate(1.6 1.8)">
            <Monogram stroke="#7d5823" fill="#7d5823" />
          </g>
          <Monogram stroke="#fff1c8" fill="#f8e6b2" />
        </g>
        <path d={blob} fill="none" stroke="#6a4a1c" strokeOpacity="0.35" strokeWidth="2" />
      </g>
    </svg>
  )
}

/** Mango leaves + jasmine tucked beneath the seal. */
function SealSpray() {
  return (
    <svg viewBox="-150 -60 300 170" className="absolute left-1/2 top-[58%] w-[190%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
      {[-152, -128, -52, -28].map((a, i) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={`M10 0 C34 -14 ${i % 2 ? 96 : 110} -12 ${i % 2 ? 118 : 136} 0 C${i % 2 ? 96 : 110} 12 34 14 10 0 Z`} fill="url(#g-leaf)" />
          <path d={`M14 0 H${i % 2 ? 112 : 130}`} stroke="#a8c98a" strokeOpacity="0.5" />
        </g>
      ))}
      {[
        [-60, 46],
        [-44, 58],
        [-26, 66],
        [26, 66],
        [44, 58],
        [60, 46],
        [-8, 74],
        [8, 74],
      ].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="6" ry="9" transform={`rotate(${x * 0.8} ${x} ${y})`} fill="url(#g-jasmine)" />
      ))}
    </svg>
  )
}

export interface WaxSealHandles {
  left: HTMLDivElement | null
  right: HTMLDivElement | null
  burst: HTMLDivElement | null
}

export const WaxSeal = forwardRef<
  HTMLButtonElement,
  { progress: MotionValue<number>; onOpen: () => void; halvesRef: React.MutableRefObject<WaxSealHandles>; disabled?: boolean }
>(function WaxSeal({ progress, onOpen, halvesRef, disabled }, ref) {
  const crack = useTransform(progress, [0.15, 0.85], [0, 1])
  const scale = useTransform(progress, [0, 1], [1, 1.07])
  const leftX = useTransform(progress, [0.5, 1], [0, -3])
  const rightX = useTransform(progress, [0.5, 1], [0, 3])
  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onOpen}
      disabled={disabled}
      aria-label="Break the wax seal to open the invitation"
      className="seal-glow absolute left-1/2 top-[55%] z-[35] aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full"
      style={{ scale }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
    >
      <SealSpray />
      <div
        ref={(el) => {
          halvesRef.current.burst = el
        }}
        className="pointer-events-none absolute inset-[-30%] rounded-full opacity-0"
        style={{ background: 'radial-gradient(circle, rgba(255,236,180,.95) 0%, rgba(243,220,159,.45) 30%, transparent 65%)' }}
      />
      <motion.div
        ref={(el) => {
          halvesRef.current.left = el
        }}
        className="absolute inset-0"
        style={{ x: leftX }}
      >
        <SealFace clip={LEFT_CLIP} id="seal-l" />
      </motion.div>
      <motion.div
        ref={(el) => {
          halvesRef.current.right = el
        }}
        className="absolute inset-0"
        style={{ x: rightX }}
      >
        <SealFace clip={RIGHT_CLIP} id="seal-r" />
      </motion.div>
      <motion.svg viewBox="0 0 200 200" className="pointer-events-none absolute inset-0 h-full w-full" style={{ opacity: crack }}>
        <path d={CRACK} fill="none" stroke="#4a2f0e" strokeWidth="3" strokeLinejoin="bevel" />
        <path d="M94 40 L78 50 M108 62 L124 70 M92 126 L76 136 M106 148 L120 158" stroke="#4a2f0e" strokeWidth="1.6" />
      </motion.svg>
    </motion.button>
  )
})
