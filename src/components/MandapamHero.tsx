import { motion, type Variants } from 'framer-motion'
import { useRef } from 'react'
import { wedding } from '../config'
import { eventParts } from '../lib'
import { Kolam } from '../art/Kolam'
import { Divider, Lotus } from '../art/Ornaments'
import { Offerings } from '../art/Offerings'
import { SeatedCouple } from '../art/SeatedCouple'
import { BananaPlant, Bell, Festoon, GarlandStrand, Gopuram, Homam, KuthuVilakku, Pillar, Toranam } from '../art/Temple'
import { useParallax } from '../useParallax'
import { Particles } from './Particles'

const ease = [0.2, 0.7, 0.2, 1] as const

const fade = (delay: number, y = 24, duration = 1.1): Variants => ({
  hidden: { opacity: 0, y },
  show: { opacity: 1, y: 0, transition: { delay, duration, ease } },
})

function Beam() {
  return (
    <svg viewBox="0 0 1200 120" preserveAspectRatio="xMidYMin slice" className="h-full w-full" aria-hidden="true">
      <rect width="1200" height="64" fill="url(#g-wood-v)" />
      <path d="M0 8 H1200 M0 56 H1200" stroke="#d5ad62" strokeOpacity="0.5" />
      {Array.from({ length: 30 }, (_, i) => (
        <g key={i} transform={`translate(${20 + i * 40} 32)`} fill="none" stroke="#d5ad62" strokeOpacity="0.7" strokeWidth="1.2">
          <path d="M-10 0 C-6 -10 6 -10 10 0 C6 10 -6 10 -10 0 Z" />
          <circle r="2" fill="#d5ad62" />
        </g>
      ))}
      <rect y="64" width="1200" height="24" fill="url(#g-gold)" />
      {Array.from({ length: 60 }, (_, i) => (
        <path key={i} d={`M${10 + i * 20} 76 l6 -7 l6 7 l-6 7 Z`} fill="#541923" opacity="0.6" />
      ))}
      {Array.from({ length: 120 }, (_, i) => (
        <circle key={i} cx={5 + i * 10} cy="94" r="3.4" fill="#d5ad62" />
      ))}
      {Array.from({ length: 60 }, (_, i) => (
        <path key={i} d={`M${i * 20 + 4} 100 h12 l-6 12 Z`} fill="#a8823d" />
      ))}
    </svg>
  )
}

export function MandapamHero({ revealed }: { revealed: boolean }) {
  const ref = useRef<HTMLElement>(null)
  useParallax(ref, 'hero')
  const rec = eventParts(wedding.reception)
  const mar = eventParts(wedding.marriage)
  const state = revealed ? 'show' : 'hidden'

  return (
    <section
      ref={ref}
      id="home"
      aria-label="Wedding of Davabalan and Sowmiya"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden [--floor:clamp(170px,22.5vh,260px)]"
      style={{ background: 'radial-gradient(80% 60% at 50% 42%, #7a1f2c 0%, #4a121c 45%, #1e070b 100%)' }}
    >
      <motion.div className="absolute inset-0" initial="hidden" animate={state}>
        {/* ── far background: gopurams + light rays ── */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            className="absolute inset-0"
            variants={{ hidden: { opacity: 0, scale: 1.08 }, show: { opacity: 1, scale: 1, transition: { duration: 2.2, ease } } }}
          >
            {[-26, -12, 0, 12, 26].map((r, i) => (
              <div
                key={r}
                className="ray absolute left-1/2 top-[-12%] h-[110%] w-[16vw] origin-top blur-2xl"
                style={{
                  transform: `translateX(-50%) rotate(${r}deg)`,
                  background: 'linear-gradient(to bottom, rgba(255,214,140,.22), rgba(255,214,140,0) 75%)',
                  animationDelay: `${i * -1.7}s`,
                }}
              />
            ))}
            <Gopuram className="absolute bottom-0 left-0 h-[var(--floor)] opacity-[0.12]" />
            <Gopuram className="absolute bottom-0 right-0 h-[var(--floor)] opacity-[0.12]" />
            
          </motion.div>
        </div>

        {/* ── floor with kolam ── */}
        <div className="absolute inset-x-0 bottom-0 h-[var(--floor)]">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent, rgba(20,6,8,.75) 40%, #14060a)' }} />
          {revealed && (
            <div
              className="absolute left-1/2 top-[58%] aspect-square w-[min(92vw,600px)]"
              style={{ transform: 'translate(-50%, -50%) perspective(900px) rotateX(72deg)', transformOrigin: '50% 50%' }}
            >
              <Kolam color="#f4e8d0" strokeWidth={3} duration={3.2} className="w-full opacity-60" />
            </div>
          )}
        </div>

        {/* ── mid layer: pillars, beam, garlands ── */}
        <div data-speed="0.18" className="absolute inset-0">
          <motion.div
            className="absolute bottom-0 top-[40px] w-[clamp(34px,11vw,154px)] overflow-hidden md:top-[56px]"
            style={{ left: 0 }}
            variants={{ hidden: { opacity: 0, x: -80 }, show: { opacity: 1, x: 0, transition: { delay: 0.3, duration: 1.4, ease } } }}
          >
            <div className="absolute inset-y-0 right-0" style={{ aspectRatio: '0.16' }}>
              <Pillar className="h-full w-full" />
            </div>
          </motion.div>
          <motion.div
            className="absolute bottom-0 top-[40px] w-[clamp(34px,11vw,154px)] overflow-hidden md:top-[56px]"
            style={{ right: 0 }}
            variants={{ hidden: { opacity: 0, x: 80 }, show: { opacity: 1, x: 0, transition: { delay: 0.3, duration: 1.4, ease } } }}
          >
            <div className="absolute inset-y-0 left-0" style={{ aspectRatio: '0.16' }}>
              <Pillar className="h-full w-full" />
            </div>
          </motion.div>

          {/* hanging jasmine strands */}
          {[
            { l: 'clamp(17px,5.5vw,9%)', len: 300, seed: 3, d: 0.9, cls: 'md:hidden' },
            { l: 'calc(100% - clamp(17px,5.5vw,9%))', len: 300, seed: 2, d: 0.9, cls: 'md:hidden' },
            { l: '9%', len: 460, seed: 3, d: 0.9, cls: 'hidden md:block' },
            { l: '15%', len: 330, seed: 7, d: 1.1, cls: 'hidden lg:block' },
            { l: '85%', len: 330, seed: 5, d: 1.1, cls: 'hidden lg:block' },
            { l: '91%', len: 460, seed: 2, d: 0.9, cls: 'hidden md:block' },
          ].map((g, i) => (
            <motion.div
              key={i}
              className={`absolute top-[60px] md:top-[84px] ${g.cls}`}
              style={{ left: g.l, marginLeft: -15 }}
              variants={{ hidden: { y: -560, opacity: 0 }, show: { y: 0, opacity: 1, transition: { delay: g.d, duration: 1.6, ease } } }}
            >
              <div className="sway" style={{ animationDelay: `${i * -1.3}s`, animationDuration: `${5 + (i % 3)}s` }}>
                <GarlandStrand length={g.len} seed={g.seed} marigold={i % 2 ? 'url(#g-marigold-y)' : 'url(#g-marigold)'} />
              </div>
            </motion.div>
          ))}

          {/* bells */}
          {['24%', '76%'].map((l, i) => (
            <motion.div
              key={l}
              className="absolute top-[150px] hidden xl:block"
              style={{ left: l }}
              variants={{ hidden: { y: -200, opacity: 0 }, show: { y: 0, opacity: 1, transition: { delay: 1.3 + i * 0.1, duration: 1.4, ease } } }}
            >
              <div className="sway" style={{ animationDuration: '4s', animationDelay: `${-i}s` }}>
                <Bell className="w-7" />
              </div>
            </motion.div>
          ))}

          {/* beam + toranam + festoon */}
          <motion.div
            className="absolute inset-x-0 top-0"
            variants={{ hidden: { y: -160, opacity: 0 }, show: { y: 0, opacity: 1, transition: { delay: 0.6, duration: 1.3, ease } } }}
          >
            <div className="relative h-[58px] md:h-[84px]">
              <Beam />
            </div>
            <div className="sway absolute inset-x-0 top-[50px] h-[70px] md:top-[74px] md:h-[100px]" style={{ animationDuration: '9s' }}>
              <Festoon className="h-full w-full" swags={4} />
            </div>
            <div className="absolute inset-x-0 top-[44px] h-[56px] md:top-[66px] md:h-[78px]">
              <Toranam className="h-full w-full" />
            </div>
          </motion.div>
        </div>

        {/* ── lamps & kalasam on the floor ── */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[3%]">
          <motion.div
            className="absolute bottom-0 left-[13%] h-[calc(var(--floor)*0.92)] -translate-x-1/2 md:left-[24%]"
            variants={{ hidden: { y: 80, opacity: 0 }, show: { y: 0, opacity: 1, transition: { delay: 1.4, duration: 1.4, ease } } }}
          >
            <KuthuVilakku className="h-full" />
          </motion.div>
          <motion.div
            className="absolute bottom-0 left-[87%] h-[calc(var(--floor)*0.92)] -translate-x-1/2 md:left-[76%]"
            variants={{ hidden: { y: 80, opacity: 0 }, show: { y: 0, opacity: 1, transition: { delay: 1.5, duration: 1.4, ease } } }}
          >
            <KuthuVilakku className="h-full" />
          </motion.div>
        </div>

        {/* ── foreground banana plants ── */}
        <div data-speed="-0.12" className="pointer-events-none absolute inset-x-0 bottom-0 h-full">
          <motion.div
            className="absolute bottom-[-4%] left-[-9%] w-[clamp(86px,20vw,300px)] md:left-[-5%]"
            variants={{ hidden: { y: 200, opacity: 0 }, show: { y: 0, opacity: 1, transition: { delay: 1.0, duration: 1.6, ease } } }}
          >
            <div className="sway" style={{ transformOrigin: '50% 100%', animationDuration: '8s' }}>
              <BananaPlant />
            </div>
          </motion.div>
          <motion.div
            className="absolute bottom-[-4%] right-[-9%] w-[clamp(86px,20vw,300px)] md:right-[-5%]"
            variants={{ hidden: { y: 200, opacity: 0 }, show: { y: 0, opacity: 1, transition: { delay: 1.1, duration: 1.6, ease } } }}
          >
            <div className="sway" style={{ transformOrigin: '50% 100%', animationDuration: '9s', animationDelay: '-3s' }}>
              <BananaPlant flip />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {revealed && <Particles petals={26} gold={46} className="z-[5]" />}

      {/* ── hero text ── */}
      <motion.div
        data-fade=""
        className="relative z-10 mx-auto flex w-full max-w-[46rem] lg:max-w-[64rem] flex-1 flex-col items-center justify-center px-[12vw] pb-[calc(var(--floor)*1.22+26px)] pt-[clamp(108px,14vh,150px)] text-center md:px-6 md:pt-[clamp(122px,14vh,184px)]"
        initial="hidden"
        animate={state}
      >
        <div
          className="pointer-events-none absolute inset-x-[-10%] inset-y-[10%] -z-10"
          style={{ background: 'radial-gradient(closest-side, rgba(30,7,11,.78), rgba(30,7,11,.35) 60%, transparent)' }}
        />
        <motion.div variants={fade(1.7, 10)}>
          <Lotus className="mx-auto mb-3 hidden w-12 md:block lg:invisible" />
        </motion.div>
        <motion.p variants={fade(1.85)} className="label max-w-[30ch] leading-relaxed text-champagne md:max-w-none">
          With immense joy and the blessings of our families
        </motion.p>
        <h1 className="mt-2 leading-none md:mt-3 lg:flex lg:items-center lg:justify-center lg:gap-6">
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
              show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { delay: 2.05, duration: 1.6, ease } },
            }}
            className="gold-foil gold-foil-anim script inline-block whitespace-nowrap text-[clamp(3.2rem,min(15vw,11.5vh),8.5rem)] lg:text-[clamp(3.2rem,min(7vw,10vh),6.5rem)]"
          >
            {wedding.groom}
          </motion.span>
          <motion.span variants={fade(2.35, 10)} className="block font-display italic text-gold text-[clamp(1.4rem,min(5vw,4.5vh),2.4rem)]">
            &amp;
          </motion.span>
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
              show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { delay: 2.5, duration: 1.6, ease } },
            }}
            className="gold-foil gold-foil-anim script inline-block whitespace-nowrap text-[clamp(3.2rem,min(15vw,11.5vh),8.5rem)] lg:text-[clamp(3.2rem,min(7vw,10vh),6.5rem)]"
          >
            {wedding.bride}
          </motion.span>
        </h1>
        <motion.div variants={fade(2.8, 0)}>
          <Divider className="mx-auto mt-2 hidden w-56 md:block [@media(max-height:760px)]:!hidden" />
        </motion.div>
        <motion.p variants={fade(2.95)} className="label mt-3 max-w-[34ch] leading-relaxed text-ivory/90 md:mt-2">
          Request the pleasure of your presence at their wedding celebrations
        </motion.p>

        <motion.div variants={fade(3.2)} className="mt-3 grid w-full md:mt-4 max-w-xl grid-cols-2 border-y border-gold/40">
          {[
            { p: rec, label: `Reception · ${rec.time}` },
            { p: mar, label: `Marriage · ${mar.time}` },
          ].map(({ p, label }, i) => (
            <div key={i} className={`px-1 py-2 md:py-3 ${i === 0 ? 'border-r border-gold/40' : ''}`}>
              <p className="font-display whitespace-nowrap text-[clamp(0.85rem,3.4vw,1.5rem)] font-semibold tracking-wide text-ivory">
                {p.day} <span className="sm:hidden">{p.month.slice(0, 3).toUpperCase()}</span>
                <span className="hidden sm:inline">{p.month.toUpperCase()}</span> {p.year}
              </p>
              <p className="label mt-1.5 whitespace-nowrap !text-[0.5rem] !tracking-[0.14em] text-gold sm:!text-[0.6rem] sm:!tracking-[0.22em] md:!text-[0.7rem]">{label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* the couple walk in from either side and sit behind the fire */}
      <div className="pointer-events-none absolute bottom-[calc(3%+var(--floor)*0.17)] left-1/2 z-[5] h-[calc(var(--floor)*1.02)] -translate-x-1/2">
        <SeatedCouple revealed={revealed} className="h-full" />
      </div>

      {/* yagam: the sacred marriage fire, centre-front */}
      <motion.div
        className="pointer-events-none absolute bottom-[calc(3%+var(--floor)*0.17)] left-1/2 z-[6] flex h-[calc(var(--floor)*0.56)] -translate-x-1/2 items-end gap-2 md:gap-5"
        initial={{ opacity: 0, y: 40 }}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ delay: 1.8, duration: 1.4, ease }}
      >
        <Homam className="h-full w-auto" />
      </motion.div>

      {/* muhurtham essentials set out before the fire */}
      <motion.div
        className="pointer-events-none absolute bottom-[2%] left-1/2 z-[7] w-[min(84vw,calc(var(--floor)*2.9))] md:w-[min(96vw,calc(var(--floor)*2.9))] -translate-x-1/2"
        initial={{ opacity: 0, y: 30 }}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ delay: 2.1, duration: 1.4, ease }}
      >
        <Offerings className="w-full" />
      </motion.div>

    </section>
  )
}
