import { motion } from 'framer-motion'
import { Check, Copy, MapPin, Navigation } from 'lucide-react'
import { useRef, useState } from 'react'
import { wedding } from '../config'
import { FrameCorners } from '../art/Ornaments'
import { useParallax } from '../useParallax'
import { Reveal, SectionHeading } from './ui'
import { Gopuram } from '../art/Temple'

export function VenueMap() {
  const { lat, lng, name } = wedding.venue
  const [active, setActive] = useState(false)
  const src = `https://maps.google.com/maps?q=${lat},${lng}&z=16&hl=en&output=embed`
  return (
    <div className="relative bg-maroon p-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)] md:p-4">
      <div className="relative border border-gold/60 p-2">
        <FrameCorners size={40} inset={-10} />
        <div className="relative h-[clamp(170px,30svh,300px)] w-full overflow-hidden bg-sand lg:h-[clamp(280px,56svh,520px)]">
          <iframe
            title={`Map showing ${name}`}
            src={src}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 transition-[filter] duration-700"
            style={{ filter: active ? 'none' : 'sepia(.35) saturate(.9) contrast(1.02)' }}
            allowFullScreen
          />
          {!active && (
            <button
              type="button"
              onClick={() => setActive(true)}
              className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-maroon/40 via-transparent to-transparent pb-4"
              aria-label="Activate the interactive map"
            >
              <span className="label rounded-full bg-maroon/90 px-4 py-2 !text-[0.6rem] text-gold shadow-lg">Tap to explore the map</span>
            </button>
          )}
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[85%]"
            animate={active ? { opacity: 0 } : { y: [0, -8, 0], opacity: 1 }}
            transition={{ duration: 1.8, repeat: active ? 0 : Infinity, ease: 'easeInOut' }}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-maroon text-gold shadow-xl">
              <MapPin className="h-6 w-6" />
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

/** SECTION 04 — Venue */
export function VenueSection() {
  const ref = useRef<HTMLElement>(null)
  useParallax(ref)
  const v = wedding.venue
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${v.name}, ${v.addressLines.join(' ')}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      /* clipboard unavailable */
    }
  }
  return (
    <section ref={ref} id="venue" className="paper relative overflow-hidden px-5 flex flex-col justify-center py-10 md:min-h-[100svh] md:py-[clamp(36px,7svh,80px)]">
      <div data-speed="0.25" className="pointer-events-none absolute bottom-0 left-[-4%] hidden w-[18vw] max-w-[280px] opacity-[0.1] 2xl:block">
        <Gopuram fill="#811f2d" />
      </div>
      <div data-speed="0.25" className="pointer-events-none absolute bottom-0 right-[-4%] hidden w-[18vw] max-w-[280px] opacity-[0.1] 2xl:block">
        <Gopuram fill="#811f2d" />
      </div>
      <SectionHeading tone="light" eyebrow="Wedding Venue" title={<>The Place Where <span className="italic">We Celebrate</span></>} tamil="திருமண மண்டபம்" />

      <div className="relative mx-auto mt-[clamp(16px,3svh,40px)] grid w-full max-w-6xl items-center gap-[clamp(16px,3svh,48px)] lg:grid-cols-[1fr_1.35fr]">
        <Reveal className="text-center lg:text-left">
          <span className="mx-auto hidden h-14 w-14 items-center justify-center rounded-full border border-gold-deep/60 bg-maroon text-gold lg:mx-0 lg:flex">
            <MapPin className="h-6 w-6" aria-hidden="true" />
          </span>
          <h3 className="font-display text-[clamp(1.5rem,min(5vw,4.4svh),2.8rem)] font-medium leading-[1.1] text-maroon lg:mt-6">{v.name}</h3>
          <address className="mt-2 text-sm not-italic leading-relaxed text-umber/85 md:text-base">
            {v.addressLines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <div className="mt-[clamp(12px,2.4svh,32px)] flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href={v.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
              <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
            </a>
            <button type="button" onClick={copy} className="btn-ghost text-burgundy hover:bg-burgundy hover:text-ivory">
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy address'}
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            {copied ? 'Address copied to clipboard' : ''}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <VenueMap />
        </Reveal>
      </div>
    </section>
  )
}
