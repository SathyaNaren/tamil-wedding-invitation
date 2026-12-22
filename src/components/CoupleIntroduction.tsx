import { motion } from 'framer-motion'
import { useRef } from 'react'
import { wedding } from '../config'
import { Kolam } from '../art/Kolam'
import { Lotus, TempleArch } from '../art/Ornaments'
import { useParallax } from '../useParallax'
import { Reveal, SectionHeading } from './ui'

function Portrait({ name, role, tamil, initial, photo, delay }: { name: string; role: string; tamil: string; initial: string; photo: string | null; delay: number }) {
  return (
    <Reveal delay={delay} className="flex flex-col items-center">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      <motion.div
        className="relative w-[min(40vw,300px,calc(36svh*0.78))]"
        style={{ aspectRatio: '0.78' }}
        variants={{
          hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
          show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.4, delay: delay + 0.1, ease: [0.65, 0, 0.35, 1] } },
        }}
      >
        {/* arched window */}
        <div
          className="absolute inset-[7%] overflow-hidden"
          style={{ borderRadius: '50% 50% 4px 4px / 34% 34% 4px 4px', background: 'radial-gradient(90% 70% at 50% 30%, #811f2d, #541923 60%, #30101a)' }}
        >
          {photo ? (
            <img src={photo} alt={`${name}`} loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center">
              <span className="gold-foil script relative text-[min(22vw,15svh,8.5rem)]">{initial}</span>
              <Lotus className="relative w-[28%] opacity-90" />
            </div>
          )}
        </div>
        <TempleArch className="pointer-events-none absolute inset-0 h-full w-full" />
      </motion.div>
      </motion.div>
      <p className="label mt-[clamp(8px,1.8svh,20px)] !text-[0.58rem] text-burgundy md:!text-[0.72rem]">{role}</p>
      <p className="tamil text-sm text-gold-deep">{tamil}</p>
      <p className="script -mt-1 whitespace-nowrap text-[clamp(1.9rem,min(8.6vw,6.5svh),3.8rem)] text-maroon">{name}</p>
    </Reveal>
  )
}

/** SECTION 02 — The Couple (typography & illustration; photos optional via config) */
export function CoupleIntroduction() {
  const ref = useRef<HTMLElement>(null)
  useParallax(ref)
  const { photos } = wedding
  return (
    <section ref={ref} id="couple" className="paper relative overflow-hidden px-4 flex flex-col justify-center py-10 md:min-h-[100svh] md:py-[clamp(36px,7svh,80px)]">
      <div data-speed="0.3" className="pointer-events-none absolute -left-[16%] top-[30%] hidden w-[30vw] max-w-[460px] opacity-[0.14] xl:block">
        <Kolam color="#811f2d" strokeWidth={1.6} rings={3} />
      </div>
      <div data-speed="0.4" className="pointer-events-none absolute -right-[16%] top-[45%] hidden w-[30vw] max-w-[460px] opacity-[0.14] xl:block">
        <Kolam color="#811f2d" strokeWidth={1.6} rings={3} />
      </div>

      <SectionHeading tone="light" eyebrow="The Couple" title={<>Two Hearts, <span className="italic">One Journey</span></>} tamil="இரு மனம் இணையும் திருநாள்" />

      <div className="relative mx-auto mt-[clamp(16px,3svh,36px)] grid w-full max-w-4xl grid-cols-[1fr_auto_1fr] items-start gap-1 md:gap-6">
        <Portrait name={wedding.groom} role="The Groom" tamil="மணமகன்" initial={wedding.groom[0]} photo={photos.groom} delay={0} />
        <Reveal delay={0.3} className="flex flex-col items-center self-center pb-[10svh]">
          <span className="script text-5xl text-gold-deep md:text-7xl">&amp;</span>
        </Reveal>
        <Portrait name={wedding.bride} role="The Bride" tamil="மணமகள்" initial={wedding.bride[0]} photo={photos.bride} delay={0.2} />
      </div>

      {photos.together && (
        <Reveal className="mx-auto mt-12 max-w-4xl">
          <div className="relative overflow-hidden border-[6px] border-gold/70 shadow-2xl" style={{ borderRadius: '48% 48% 6px 6px / 22% 22% 6px 6px' }}>
            <img src={photos.together} alt={`${wedding.groom} and ${wedding.bride}`} loading="lazy" className="h-full w-full object-cover" />
          </div>
        </Reveal>
      )}

      <Reveal delay={0.2} className="mx-auto mt-[clamp(14px,3svh,36px)] max-w-xl text-center">
        <p className="font-display text-[clamp(1rem,min(3.6vw,2.6svh),1.4rem)] italic leading-relaxed text-umber/85">
          “Like the jasmine and the thread that holds it, two lives are woven into one beautiful garland.”
        </p>
      </Reveal>
    </section>
  )
}
