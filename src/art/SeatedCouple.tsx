import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import brideWalk from '../assets/couple/bride-walk.webp'
import bride from '../assets/couple/bride.webp'
import groomWalk from '../assets/couple/groom-walk.webp'
import groom from '../assets/couple/groom.webp'

// lifted so the silks and faces stand out against the dark mandapam
const picture = 'h-full w-auto max-w-none brightness-[1.22] saturate-[1.3] contrast-[1.04] drop-shadow-[0_0_14px_rgba(255,200,110,0.45)]'

/** Seconds: wait for the mandapam to appear, then walk in. */
const START = 1.4
const WALK = 3.6
const STEP = 0.62

interface PersonProps {
  seated: string
  walking: string
  ratio: string
  /** -1 enters from the left, 1 from the right */
  side: -1 | 1
  revealed: boolean
  sat: boolean
}

function Person({ seated, walking, ratio, side, revealed, sat }: PersonProps) {
  const stepping = revealed && !sat
  return (
    <div className="relative h-full" style={{ aspectRatio: ratio }}>
      {/* walking in */}
      <motion.div
        className="absolute inset-0 flex items-end justify-center"
        initial={{ x: `${side * 60}vw` }}
        animate={{ x: revealed ? '0vw' : `${side * 60}vw`, opacity: sat ? 0 : 1 }}
        transition={{ x: { delay: revealed ? START : 0, duration: revealed ? WALK : 0, ease: [0.3, 0.1, 0.5, 1] }, default: { duration: 0.6 } }}
      >
        <motion.img
          src={walking}
          alt=""
          className={picture}
          animate={stepping ? { y: [0, -1.5, 0] } : { y: 0 }}
          transition={stepping ? { duration: STEP, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
        />
      </motion.div>

      {/* seated in vanakkam: fades in, then stays perfectly still */}
      <motion.div
        className="absolute inset-0 flex items-end justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: sat ? 1 : 0 }}
        transition={{ duration: 0.8 }}
      >
        <img src={seated} alt="" className={picture} />
      </motion.div>
    </div>
  )
}

/**
 * Tamil bride and groom who walk in from either side, sit behind the sacred fire
 * and join their palms in vanakkam.
 * AI-generated illustration of generic figures (Magnific) — not likenesses of the couple.
 */
export function SeatedCouple({ revealed, className }: { revealed: boolean; className?: string }) {
  const reduce = useReducedMotion()
  const [sat, setSat] = useState(false)

  useEffect(() => {
    if (!revealed) return setSat(false)
    const t = setTimeout(() => setSat(true), reduce ? 0 : (START + WALK) * 1000)
    return () => clearTimeout(t)
  }, [revealed, reduce])

  return (
    <div data-couple="" className={`flex items-end gap-[calc(var(--floor)*0.26)] ${className ?? ''}`} aria-hidden="true">
      <Person seated={groom} walking={groomWalk} ratio="465 / 600" side={-1} revealed={revealed} sat={sat || !!reduce} />
      <Person seated={bride} walking={brideWalk} ratio="443 / 597" side={1} revealed={revealed} sat={sat || !!reduce} />
    </div>
  )
}
