import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { CalendarPlus, Clock, MapPin } from 'lucide-react'
import type { PointerEvent } from 'react'
import { wedding, type WeddingEvent } from '../config'
import { eventParts, googleCalendarUrl } from '../lib'
import brideWalk from '../assets/couple/bride-walk.webp'
import bride from '../assets/couple/bride.webp'
import groomWalk from '../assets/couple/groom-walk.webp'
import groom from '../assets/couple/groom.webp'
import { FrameCorners } from '../art/Ornaments'
import { BananaPlant, Gopuram, Homam, Toranam } from '../art/Temple'

const HEART = 'M100 156 C58 126 14 98 14 58 C14 30 34 14 58 14 C77 14 93 26 100 44 C107 26 123 14 142 14 C166 14 186 30 186 58 C186 98 142 126 100 156 Z'

/** A heart woven from jasmine and roses. */
function FlowerHeart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 170" className={className} aria-hidden="true">
      <g fill="none" strokeLinecap="round">
        <path d={HEART} stroke="#355c28" strokeWidth="13" opacity="0.7" />
        <path d={HEART} stroke="#fbf6e8" strokeWidth="10" strokeDasharray="0.1 8" />
        <path d={HEART} stroke="#e0324b" strokeWidth="14" strokeDasharray="0.1 32" />
      </g>
    </svg>
  )
}

/** Little hearts drifting up. */
function FloatingHearts({ color }: { color: string }) {
  return (
    <>
      {[12, 31, 45, 58, 70, 88].map((left, i) => (
        <motion.span
          key={left}
          className="absolute bottom-0 leading-none"
          style={{ left: `${left}%`, color, fontSize: 9 + (i % 3) * 3 }}
          animate={{ y: [0, -110], opacity: [0, 0.9, 0] }}
          transition={{ duration: 4 + (i % 3), delay: i * 0.7, repeat: Infinity, ease: 'easeOut' }}
        >
          ♥
        </motion.span>
      ))}
    </>
  )
}

/** Reception: an evening under fairy lights, the two walking towards each other. */
function ReceptionArt() {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(70% 90% at 50% 55%, #9a2442, #4a0f24 55%, #1c0612)' }}>
      {Array.from({ length: 30 }, (_, i) => (
        <motion.span
          key={i}
          className="absolute h-[3px] w-[3px] rounded-full bg-[#ffe6a8] shadow-[0_0_8px_2px_rgba(255,214,130,.8)]"
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 70}%` }}
          animate={{ opacity: [0.25, 1, 0.25] }}
          transition={{ duration: 2 + (i % 4) * 0.5, delay: (i % 7) * 0.3, repeat: Infinity }}
        />
      ))}
      <motion.div
        className="absolute inset-x-0 top-[2%] flex justify-center"
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="relative h-full">
          <FlowerHeart className="h-[clamp(70px,11svh,200px)] w-auto drop-shadow-[0_0_16px_rgba(255,120,150,.6)]" />
          <p className="script gold-foil absolute inset-0 flex items-center justify-center !py-0 text-[clamp(1.4rem,3.6svh,3rem)]">D &amp; S</p>
        </div>
      </motion.div>
      <img src={groomWalk} alt="" className="absolute bottom-0 left-[19%] h-[92%] w-auto max-w-none -translate-x-1/2 brightness-110 drop-shadow-[0_0_10px_rgba(255,200,110,.45)]" />
      <img src={brideWalk} alt="" className="absolute bottom-0 left-[81%] h-[92%] w-auto max-w-none -translate-x-1/2 brightness-110 drop-shadow-[0_0_10px_rgba(255,200,110,.45)]" />
      <p className="tamil absolute inset-x-0 bottom-[3%] text-center text-lg leading-tight text-champagne">வரவேற்பு</p>
      <FloatingHearts color="#ff8fa3" />
    </div>
  )
}

/** Muhurtham: a golden morning, the couple seated on either side of the sacred fire. */
function MarriageArt() {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(75% 100% at 50% 75%, #fff6dc, #f6d99a 50%, #dc9d55)' }}>
      <div className="absolute inset-x-0 bottom-0 flex justify-center">
        <Gopuram fill="#a9742c" className="h-full w-auto opacity-30" />
      </div>
      <div className="absolute inset-x-0 top-0 h-[24%]">
        <Toranam className="h-full w-full" />
      </div>
      <BananaPlant className="absolute bottom-[-8%] left-[-9%] w-[28%]" />
      <BananaPlant flip className="absolute bottom-[-8%] right-[-9%] w-[28%]" />
      <div className="absolute inset-x-0 bottom-[2%] flex h-[78%] items-end justify-center">
        <img src={groom} alt="" className="h-full w-auto max-w-none" />
        <Homam className="-mx-1 h-[62%] w-auto" />
        <img src={bride} alt="" className="h-full w-auto max-w-none" />
      </div>
      <FloatingHearts color="#b3122e" />
    </div>
  )
}

export function EventCard({ event, index, variant }: { event: WeddingEvent; index: number; variant: 'night' | 'temple' }) {
  const p = eventParts(event)
  const night = variant === 'night'
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 150, damping: 18 })
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const reset = () => {
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: { opacity: 0, y: 60 },
        show: { opacity: 1, y: 0, transition: { duration: 1.1, delay: index * 0.15, ease: [0.2, 0.7, 0.2, 1] } },
      }}
      className="h-full"
      style={{ perspective: 1200 }}
      aria-labelledby={`ev-${event.id}`}
    >
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{ rotateX: rx, rotateY: ry }}
        className={`group relative flex h-full flex-col overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,.8)] ${
          night ? 'bg-wine text-ivory' : 'paper text-umber'
        }`}
      >
        <div className={`pointer-events-none absolute inset-2.5 z-10 border ${night ? 'border-gold/45' : 'border-gold-deep/50'}`} />
        <FrameCorners size={46} inset={4} />
        <motion.div
          className="relative h-[clamp(90px,15svh,260px)] shrink-0"
          variants={{
            hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
            show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.3, delay: 0.35 + index * 0.15, ease: [0.65, 0, 0.35, 1] } },
          }}
        >
          <motion.div className="h-full w-full transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]">
            {night ? <ReceptionArt /> : <MarriageArt />}
          </motion.div>
        </motion.div>

        <div className="relative flex flex-1 flex-col px-6 pb-[clamp(18px,3svh,32px)] pt-[clamp(14px,2.4svh,26px)] text-center md:px-8">
          <p className={`label ${night ? 'text-gold' : 'text-burgundy'}`}>Event 0{index + 1}</p>
          <h3 id={`ev-${event.id}`} className={`mt-2 font-display text-[clamp(1.7rem,min(5vw,4.4svh),2.5rem)] font-medium leading-tight ${night ? 'text-ivory' : 'text-maroon'}`}>
            {event.title}
          </h3>
          <p className={`tamil mt-2 ${night ? 'text-champagne/80' : 'text-burgundy/80'}`}>{event.tamilTitle}</p>

          <div className={`mx-auto mt-[clamp(10px,2svh,22px)] flex max-w-xs items-center justify-center gap-4 border-y py-[clamp(8px,1.6svh,16px)] ${night ? 'border-gold/35' : 'border-gold-deep/35'}`}>
            <span className={`font-display text-[clamp(2.4rem,6svh,3.6rem)] font-medium leading-none ${night ? 'gold-foil' : 'text-burgundy'}`}>{p.day}</span>
            <span className="text-left">
              <span className="label block !tracking-[0.25em]">{p.weekday}</span>
              <span className={`mt-1 block font-display text-2xl ${night ? 'text-ivory' : 'text-maroon'}`}>
                {p.month} {p.year}
              </span>
            </span>
          </div>

          <p className={`mx-auto mt-[clamp(8px,1.6svh,18px)] inline-flex items-center gap-2 font-display text-xl md:text-2xl ${night ? 'text-gold' : 'text-burgundy'}`}>
            <Clock className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" /> {p.time} <span className="label !text-[0.6rem] opacity-70">IST</span>
          </p>
          <p className={`mx-auto mt-2 max-w-xs text-sm leading-relaxed ${night ? 'text-champagne/80' : 'text-umber/80'}`}>
            <MapPin className="mr-1.5 inline h-4 w-4 align-text-bottom" strokeWidth={1.6} aria-hidden="true" />
            {wedding.venue.name}, Ammapet, Salem
          </p>

          <div className="mt-auto flex flex-wrap justify-center gap-3 pt-[clamp(12px,2.4svh,26px)]">
            <a href={googleCalendarUrl(event)} target="_blank" rel="noopener noreferrer" className={`btn-ghost ${night ? 'text-gold hover:bg-gold hover:text-maroon' : 'text-burgundy hover:bg-burgundy hover:text-ivory'}`}>
              <CalendarPlus className="h-4 w-4" aria-hidden="true" /> Add to calendar
            </a>
          </div>
        </div>
      </motion.div>
    </motion.article>
  )
}
