import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Kolam } from '../art/Kolam'
import { EnvelopeAnimation } from './EnvelopeAnimation'
import { Particles } from './Particles'

/** Full-screen closed-invitation stage. Locks page scroll until opened. */
export function InvitationIntro({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.documentElement.classList.add('locked')
    return () => document.documentElement.classList.remove('locked')
  }, [])

  const reveal = () => {
    gsap.to(stage.current, { backgroundColor: 'rgba(42,9,16,0)', duration: 0.9, ease: 'power1.out' })
    gsap.to(stage.current?.querySelectorAll('.stage-bg') ?? [], { opacity: 0, duration: 0.7 })
    document.documentElement.classList.remove('locked')
    onReveal()
  }

  return (
    <div
      ref={stage}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation of Davabalan and Sowmiya — slide or tap the seal to open"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-4"
      style={{ backgroundColor: '#2a0910', overscrollBehavior: 'contain' }}
    >
      <div
        className="stage-bg pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 45%, rgba(129,31,45,.55), transparent 70%), radial-gradient(120% 100% at 50% 100%, rgba(0,0,0,.55), transparent 60%)',
        }}
      />
      <motion.div
        className="stage-bg pointer-events-none absolute left-1/2 top-1/2 w-[150vmax] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
        animate={{ rotate: 360 }}
        transition={{ duration: 240, repeat: Infinity, ease: 'linear' }}
      >
        <Kolam color="#d5ad62" strokeWidth={1.4} duration={4} />
      </motion.div>
      <div className="stage-bg pointer-events-none absolute inset-0">
        <Particles petals={0} gold={34} />
      </div>
      <motion.p
        className="stage-bg tamil relative mb-5 text-center text-sm text-gold/80 md:text-base"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
      >
        அன்புடன் அழைக்கிறோம்
        <span className="label mt-1 block !text-[0.58rem] text-champagne/60">We invite you with love</span>
      </motion.p>
      <EnvelopeAnimation onReveal={reveal} onDone={onDone} />
    </div>
  )
}
