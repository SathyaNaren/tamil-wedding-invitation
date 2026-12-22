import { animate, motion, useMotionValue, useTransform, type PanInfo } from 'framer-motion'
import { gsap } from 'gsap'
import { ChevronsRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { wedding } from '../config'
import { Corner, Divider, PillaiyarSuzhi } from '../art/Ornaments'
import { prefersReducedMotion } from '../lib'
import { START_MUSIC } from '../music'
import { InvitationCard } from './InvitationCard'
import { WaxSeal, type WaxSealHandles } from './WaxSeal'

const POCKET = 'polygon(0 0, 50% 50%, 100% 0, 100% 100%, 0 100%)'
const FLAP = 'polygon(0 0, 100% 0, 50% 100%)'

/**
 * The closed maroon envelope. Guests slide the gold knob (or drag the envelope
 * sideways, or simply tap the seal) — the seal cracks, the flap swings open in 3D,
 * the ivory card rises out and expands into the website.
 */
export function EnvelopeAnimation({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const progress = useMotionValue(0)
  const knobX = useMotionValue(0)
  const envX = useMotionValue(0)
  const envRotate = useTransform(envX, [-160, 160], [-7, 7])
  const hintOpacity = useTransform(progress, [0, 0.3], [1, 0])
  const fillWidth = useTransform(knobX, (v) => v + 52)

  const trackRef = useRef<HTMLDivElement>(null)
  const envRef = useRef<HTMLDivElement>(null)
  const knobDragged = useRef(false)
  const envDragged = useRef(false)
  const flapRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const halves = useRef<WaxSealHandles>({ left: null, right: null, burst: null })
  const [opening, setOpening] = useState(false)
  const openingRef = useRef(false)

  const maxKnob = () => {
    const t = trackRef.current
    return t ? t.clientWidth - 56 : 240
  }

  const open = useCallback(() => {
    if (openingRef.current) return
    openingRef.current = true
    window.dispatchEvent(new Event(START_MUSIC))
    setOpening(true)
    progress.set(1)
    animate(knobX, maxKnob(), { type: 'spring', stiffness: 260, damping: 30 })
    animate(envX, 0, { type: 'spring', stiffness: 200, damping: 24 })

    if (prefersReducedMotion()) {
      gsap.to(envRef.current, { opacity: 0, duration: 0.5, onComplete: () => (onReveal(), onDone()) })
      return
    }

    const card = cardRef.current!
    const env = envRef.current!
    const rect = env.getBoundingClientRect()
    const cardRect = card.getBoundingClientRect()
    const fill = Math.max(window.innerWidth / cardRect.width, window.innerHeight / cardRect.height) * 1.08
    const centerShift = window.innerHeight / 2 - (rect.top + rect.height / 2)

    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
    const L = halves.current.left?.firstElementChild
    const R = halves.current.right?.firstElementChild
    tl.to(halves.current.burst, { opacity: 1, scale: 1.15, duration: 0.25, ease: 'power1.out' }, 0)
      .to(halves.current.burst, { opacity: 0, scale: 1.9, duration: 0.6, ease: 'power2.out' }, 0.25)
      .to(L ?? {}, { x: -46, y: 26, rotate: -28, opacity: 0, duration: 0.75, ease: 'power2.in' }, 0.12)
      .to(R ?? {}, { x: 46, y: 32, rotate: 24, opacity: 0, duration: 0.75, ease: 'power2.in' }, 0.12)
      .to('.seal-spray', { opacity: 0, duration: 0.5 }, 0.2)
      .to(flapRef.current, { rotateX: 180, duration: 1.15 }, 0.55)
      .set(flapRef.current, { zIndex: 5 }, 1.1)
      .to(card, { yPercent: -34, duration: 1.15, ease: 'power3.out' }, 1.45)
      .to(env.querySelectorAll('.env-part'), { yPercent: 62, opacity: 0, duration: 1.15, ease: 'power3.in' }, 1.6)
      .set(card, { zIndex: 40 }, 2.6)
      .to(card, { yPercent: 0, y: centerShift, scale: fill, duration: 1.2, ease: 'power3.inOut' }, 2.7)
      .add(() => onReveal(), 3.1)
      .to(card, { opacity: 0, duration: 0.7, ease: 'power1.out' }, 3.25)
      .add(() => onDone(), 3.95)
  }, [knobX, envX, progress, onReveal, onDone])

  /* knob dragging */
  const onKnobDrag = () => {
    knobDragged.current = true
    progress.set(Math.min(1, Math.max(0, knobX.get() / maxKnob())))
  }
  const onKnobEnd = () => {
    if (knobX.get() / maxKnob() > 0.8) open()
    else {
      animate(knobX, 0, { type: 'spring', stiffness: 380, damping: 32 })
      animate(progress, 0, { duration: 0.35 })
    }
  }

  /* dragging the envelope itself sideways */
  const onEnvDrag = (_: unknown, info: PanInfo) => {
    if (openingRef.current) return
    if (Math.abs(info.offset.x) > 6) envDragged.current = true
    const w = envRef.current?.clientWidth ?? 300
    const p = Math.min(1, Math.abs(info.offset.x) / (w * 0.42))
    progress.set(p)
    knobX.set(p * maxKnob())
  }
  const onEnvEnd = () => {
    if (openingRef.current) return
    if (progress.get() > 0.85) open()
    else {
      animate(progress, 0, { duration: 0.35 })
      animate(knobX, 0, { type: 'spring', stiffness: 380, damping: 32 })
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'Enter' || e.key === ' ') && document.activeElement === document.body) {
        e.preventDefault()
        open()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="relative flex w-full flex-col items-center">
      {/* envelope */}
      <motion.div
        ref={envRef}
        className="relative touch-none select-none"
        style={{
          width: 'min(86vw, 430px, calc((100svh - 210px) * 0.72))',
          aspectRatio: '0.72',
          containerType: 'inline-size',
          perspective: 1500,
          x: envX,
          rotate: envRotate,
        }}
        drag={opening ? false : 'x'}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.5}
        dragTransition={{ bounceStiffness: 300, bounceDamping: 26 }}
        onDrag={onEnvDrag}
        onDragEnd={onEnvEnd}
        onPointerDown={() => (envDragged.current = false)}
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1], delay: 0.2 }}
      >
        <InvitationCard ref={cardRef} />

        <>
          {/* inner back (visible once the flap lifts) */}
          <div
            className="env-part absolute inset-0 z-0 rounded-[3px]"
            style={{
              background:
                'radial-gradient(90% 60% at 50% 0%, #4a121c, #2a0910 70%), repeating-linear-gradient(45deg, rgba(213,173,98,.08) 0 1px, transparent 1px 14px)',
              boxShadow: '0 30px 60px -20px rgba(0,0,0,.85)',
            }}
          />

          {/* pocket front */}
          <div className="env-part silk absolute inset-0 z-20 rounded-[3px]" style={{ clipPath: POCKET, WebkitClipPath: POCKET }}>
            <svg viewBox="0 0 360 500" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path d="M0 500 L180 300 L360 500" fill="rgba(0,0,0,.14)" />
              <path d="M0 500 L180 300 L360 500" fill="none" stroke="#d5ad62" strokeOpacity="0.35" strokeWidth="1" />
              <path d="M0 0 L180 250 L360 0" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="3" />
              <path d="M0 0 L180 250 L360 0" fill="none" stroke="#d5ad62" strokeOpacity="0.55" strokeWidth="1" />
              <rect x="12" y="12" width="336" height="476" fill="none" stroke="#d5ad62" strokeWidth="1.6" />
              <rect x="18" y="18" width="324" height="464" fill="none" stroke="#d5ad62" strokeOpacity="0.5" strokeWidth="0.8" />
            </svg>
            <Corner className="absolute bottom-[2%] left-[2.5%] w-[17%]" style={{ transform: 'scaleY(-1)' }} />
            <Corner className="absolute bottom-[2%] right-[2.5%] w-[17%]" style={{ transform: 'scale(-1,-1)' }} />
          </div>

          {/* printed names on the pocket */}
          <div className="env-part pointer-events-none absolute inset-x-0 top-[67%] z-[22] text-center">
            <p className="gold-foil gold-foil-anim script inline-block whitespace-nowrap text-[10cqw]">
              {wedding.groom}
              <span className="mx-[1.5cqw]">&amp;</span>
              {wedding.bride}
            </p>
            <Divider className="mx-auto mt-[0.5cqw] w-[44%]" />
            <p className="label mt-[2.2cqw] !text-[2.9cqw] text-champagne">February {wedding.year}</p>
          </div>

          {/* top flap — 3D hinge */}
          <div
            ref={flapRef}
            className="env-part absolute inset-x-0 top-0 z-30 h-[56%]"
            style={{ transformOrigin: '50% 0%', transformStyle: 'preserve-3d' }}
          >
            <div
              className="silk absolute inset-0 rounded-t-[3px]"
              style={{
                clipPath: FLAP,
                WebkitClipPath: FLAP,
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                filter: 'drop-shadow(0 6px 8px rgba(0,0,0,.5))',
                backgroundColor: '#5c1b27',
              }}
            >
              <svg viewBox="0 0 360 280" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <path d="M12 12 H348 L180 266 Z" fill="none" stroke="#d5ad62" strokeWidth="1.6" />
                <path d="M22 18 H338 L180 254 Z" fill="none" stroke="#d5ad62" strokeOpacity="0.5" strokeWidth="0.8" />
                <path d="M0 0 L180 280 L360 0" fill="none" stroke="#f3dc9f" strokeOpacity="0.35" strokeWidth="1.2" />
              </svg>
              <Corner className="absolute left-[2.5%] top-[3%] w-[17%]" />
              <Corner className="absolute right-[2.5%] top-[3%] w-[17%]" style={{ transform: 'scaleX(-1)' }} />
              <div className="absolute inset-x-0 top-[9%] flex flex-col items-center text-center">
                <PillaiyarSuzhi className="text-[6cqw] leading-none" />
                <p className="label mt-[3.4cqw] !text-[2.55cqw] !tracking-[0.3em] text-champagne/90">
                  With the blessings
                  <br />
                  of our families
                </p>
                <p className="mt-[2.4cqw] font-display text-[4.8cqw] italic leading-tight text-ivory">
                  You are cordially invited
                </p>
              </div>
            </div>
            {/* inner lining of the flap */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: FLAP,
                WebkitClipPath: FLAP,
                transform: 'rotateX(180deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background:
                  'radial-gradient(circle at 50% 30%, rgba(213,173,98,.25) 0 1.2px, transparent 1.6px) 0 0/16px 16px, linear-gradient(#3d0f18, #2a0910)',
              }}
            />
          </div>

          <div className="env-part seal-spray">
            <WaxSeal
              progress={progress}
              onOpen={() => !envDragged.current && open()}
              halvesRef={halves}
              disabled={opening}
            />
          </div>
        </>
      </motion.div>

      {/* slide control */}
      <motion.div
        className="mt-7 flex w-[min(86vw,340px)] flex-col items-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: opening ? 0 : 1, y: 0 }}
        transition={{ duration: 0.8, delay: opening ? 0 : 1.1 }}
      >
        <div
          ref={trackRef}
          className="relative h-14 w-full touch-none overflow-hidden rounded-full border border-gold/50 bg-black/25 shadow-[inset_0_2px_8px_rgba(0,0,0,.5)]"
        >
          <motion.div className="absolute inset-y-0 left-0 rounded-full bg-gold/15" style={{ width: fillWidth }} />
          <motion.p
            className="label pointer-events-none absolute inset-0 flex items-center justify-center pl-12 !text-[0.62rem] text-champagne"
            style={{ opacity: hintOpacity }}
          >
            Slide to open the invitation
          </motion.p>
          <motion.button
            type="button"
            aria-label="Slide to open the invitation (or press to open)"
            onPointerDown={() => (knobDragged.current = false)}
            onClick={() => !knobDragged.current && open()}
            className="absolute left-1 top-1 flex h-12 w-12 cursor-grab items-center justify-center rounded-full text-maroon active:cursor-grabbing"
            style={{
              x: knobX,
              background: 'linear-gradient(180deg,#f6e3a6,#d5ad62 55%,#a8823d)',
              boxShadow: '0 1px 0 rgba(255,255,255,.6) inset, 0 6px 14px rgba(0,0,0,.45)',
            }}
            drag={opening ? false : 'x'}
            dragConstraints={trackRef}
            dragElastic={0}
            dragMomentum={false}
            onDrag={onKnobDrag}
            onDragEnd={onKnobEnd}
          >
            <ChevronsRight className="bob h-5 w-5" strokeWidth={2.4} />
          </motion.button>
        </div>
        <button
          type="button"
          onClick={open}
          className="label mt-4 !text-[0.6rem] text-champagne/70 underline decoration-gold/40 underline-offset-4 hover:text-gold"
        >
          or tap the seal to open
        </button>
      </motion.div>
    </div>
  )
}
