import { useRef } from 'react'
import { wedding } from '../config'
import { Kolam } from '../art/Kolam'
import { useParallax } from '../useParallax'
import { EventCard } from './EventCard'
import { SectionHeading } from './ui'

/** SECTION 03 — The Wedding Celebrations */
export function EventDetails() {
  const ref = useRef<HTMLElement>(null)
  useParallax(ref)
  return (
    <section
      ref={ref}
      id="celebrations"
      className="relative overflow-hidden px-5 flex flex-col justify-center py-10 md:min-h-[100svh] md:py-[clamp(24px,4svh,80px)]"
      style={{ background: 'linear-gradient(180deg, #263d2d 0%, #1c2e22 100%)' }}
    >
      <div data-speed="0.3" className="pointer-events-none absolute -right-[18%] top-[40%] hidden w-[32vw] max-w-[480px] opacity-[0.1] xl:block">
        <Kolam color="#d5ad62" strokeWidth={1.6} />
      </div>
      <SectionHeading eyebrow="The Wedding Celebrations" title={<>Two Days of <span className="italic">Celebration</span></>} tamil="திருமண விழா" />
      <div className="relative -mx-5 mt-[clamp(18px,3.5svh,40px)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[7vw] pb-2 [scrollbar-width:none] md:mx-auto md:grid md:max-w-5xl md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
        <div className="w-[86vw] shrink-0 snap-center md:w-auto">
          <EventCard event={wedding.reception} index={0} variant="night" />
        </div>
        <div className="w-[86vw] shrink-0 snap-center md:w-auto">
          <EventCard event={wedding.marriage} index={1} variant="temple" />
        </div>
      </div>
      <p className="label mt-3 text-center !text-[0.58rem] text-champagne/60 md:hidden">Swipe for the next celebration →</p>
    </section>
  )
}
