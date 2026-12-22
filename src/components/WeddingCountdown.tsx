import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { wedding } from '../config'
import { eventParts } from '../lib'
import { Kolam } from '../art/Kolam'
import { FrameCorners, Lotus } from '../art/Ornaments'
import { useParallax } from '../useParallax'
import { Reveal, SectionHeading } from './ui'

const TARGET = new Date(wedding.countdownTarget).getTime()

function remaining(now: number) {
  const diff = Math.max(0, TARGET - now)
  return {
    done: diff === 0,
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  }
}

function useNow() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (Date.now() >= TARGET) return
    let id = 0
    const tick = () => {
      const n = Date.now()
      setNow(n)
      if (n < TARGET) id = window.setTimeout(tick, 1000 - (n % 1000) + 5)
    }
    id = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5)
    const onVis = () => document.visibilityState === 'visible' && setNow(Date.now())
    document.addEventListener('visibilitychange', onVis)
    return () => {
      clearTimeout(id)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])
  return now
}

function Unit({ value, label, pad = 2 }: { value: number; label: string; pad?: number }) {
  const text = String(value).padStart(pad, '0')
  return (
    <div className="relative isolate flex flex-col items-center border border-gold/35 bg-wine/50 px-2 py-5 md:px-6 md:py-8">
      <div className="pointer-events-none absolute inset-1.5 -z-10 border border-gold/15" />
      <div className="flex overflow-hidden font-display text-[clamp(2.5rem,10vw,5.5rem)] font-medium leading-none tabular-nums" aria-hidden="true">
        {text.split('').map((ch, i) => (
          <span key={i} className="relative inline-block w-[0.62em] text-center">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={ch}
                className="gold-foil inline-block"
                initial={{ y: '-70%', opacity: 0, filter: 'blur(4px)' }}
                animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                exit={{ y: '70%', opacity: 0, filter: 'blur(4px)' }}
                transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
              >
                {ch}
              </motion.span>
            </AnimatePresence>
          </span>
        ))}
      </div>
      <p className="label mt-3 !text-[0.58rem] text-champagne/80 md:!text-[0.7rem]">{label}</p>
    </div>
  )
}

/** SECTION 05 — Countdown to the Muhurtham (10 Feb 2027, 9:00 AM IST) */
export function WeddingCountdown() {
  const ref = useRef<HTMLElement>(null)
  useParallax(ref)
  const now = useNow()
  const r = remaining(now)
  const m = eventParts(wedding.marriage)
  return (
    <section ref={ref} id="countdown" className="silk relative overflow-hidden px-4 flex flex-col justify-center py-10 md:min-h-[100svh] md:py-[clamp(36px,7svh,80px)]">
      <div data-speed="0.3" data-rotate="40" className="pointer-events-none absolute -left-[14%] top-1/2 hidden w-[30vw] max-w-[440px] -translate-y-1/2 opacity-[0.14] xl:block">
        <Kolam color="#d5ad62" strokeWidth={1.6} />
      </div>
      <SectionHeading
        eyebrow={r.done ? 'The Auspicious Moment' : 'Counting Down to the Muhurtham'}
        title={r.done ? <>The Sacred Knot <span className="italic">Is Tied</span></> : <>Until We Say <span className="italic">“Forever”</span></>}
        tamil={r.done ? 'இனிதே நிறைவுற்றது' : 'சுப முகூர்த்தம் வரை'}
      />

      <div className="relative mx-auto mt-[clamp(18px,3.5svh,40px)] w-full max-w-4xl">
        {r.done ? (
          <Reveal className="relative mx-auto max-w-2xl border border-gold/50 bg-wine/60 px-8 py-14 text-center">
            <FrameCorners size={48} inset={-6} />
            <Lotus className="mx-auto w-16" />
            <p className="mt-6 font-display text-[clamp(1.5rem,4vw,2.2rem)] italic leading-snug text-ivory">
              {wedding.groom} &amp; {wedding.bride} are now joined in marriage.
            </p>
            <p className="mt-4 text-champagne/85">Thank you for your love, presence and blessings on this beautiful beginning.</p>
          </Reveal>
        ) : (
          <>
            <div
              className="grid grid-cols-4 gap-2 md:gap-5"
              role="timer"
              aria-label={`${r.days} days, ${r.hours} hours, ${r.minutes} minutes and ${r.seconds} seconds until the Muhurtham`}
            >
              <Unit value={r.days} label="Days" pad={r.days >= 100 ? 3 : 2} />
              <Unit value={r.hours} label="Hours" />
              <Unit value={r.minutes} label="Minutes" />
              <Unit value={r.seconds} label="Seconds" />
            </div>
            <Reveal className="mt-10 text-center">
              <p className="label !text-[0.6rem] !tracking-[0.16em] text-gold md:!text-[0.74rem] md:!tracking-[0.32em]">
                {m.weekday} · {m.day} {m.month} {m.year} · {m.time} IST
              </p>
            </Reveal>
          </>
        )}
      </div>
    </section>
  )
}
