import { useRef } from 'react'
import { wedding } from '../config'
import { Kolam } from '../art/Kolam'
import { FrameCorners, Lotus, PillaiyarSuzhi } from '../art/Ornaments'
import { useParallax } from '../useParallax'
import { Reveal } from './ui'

/** SECTION 01 — The Grand Invitation */
export function GrandInvitation() {
  const ref = useRef<HTMLElement>(null)
  useParallax(ref)
  return (
    <section ref={ref} id="invitation" className="silk relative overflow-hidden px-5 flex flex-col justify-center py-10 md:min-h-[100svh] md:py-[clamp(36px,7svh,80px)]">
      <div data-speed="0.35" data-rotate="-35" className="pointer-events-none absolute left-1/2 top-1/2 w-[min(170vw,1100px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.16]">
        <Kolam color="#d5ad62" strokeWidth={1.8} duration={3.4} />
      </div>
      <div data-speed="-0.2" className="pointer-events-none absolute left-[3%] top-10 hidden w-40 opacity-40 xl:block">
        <Lotus />
      </div>
      <div data-speed="-0.25" className="pointer-events-none absolute bottom-16 right-[3%] hidden w-44 opacity-40 xl:block">
        <Lotus />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <div className="relative border border-gold/50 bg-wine px-6 pt-[clamp(22px,4.5svh,56px)] pb-14 text-center shadow-[0_30px_60px_-30px_rgba(0,0,0,.8)] md:px-14 md:py-14">
          <div className="pointer-events-none absolute inset-2 border border-gold/25" />
          <FrameCorners size={58} inset={-6} />
          <Reveal>
            <PillaiyarSuzhi className="text-4xl" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="tamil mt-3 text-lg text-gold md:text-xl">திருமண அழைப்பிதழ்</p>
            <p className="label mt-2 text-champagne/70">The Grand Invitation</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-[clamp(12px,2.6svh,28px)] max-w-[38ch] font-display text-[clamp(1.05rem,min(3.8vw,2.7svh),1.6rem)] italic leading-relaxed text-ivory/95">
              With hearts full of gratitude and the blessings of our elders, we joyfully invite you to witness the
              sacred union of
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="gold-foil script mt-[clamp(6px,1.5svh,16px)] inline-block text-[clamp(2.6rem,min(11vw,7.5svh),5.2rem)]">
              {wedding.groom}
            </p>
            <p className="font-display text-2xl italic text-gold">&amp;</p>
            <p className="gold-foil script inline-block text-[clamp(2.6rem,min(11vw,7.5svh),5.2rem)]">
              {wedding.bride}
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <p className="mx-auto mt-[clamp(12px,2.6svh,28px)] max-w-[44ch] text-[0.92rem] leading-relaxed text-champagne/85 md:text-base">
              as they begin their journey together before the sacred fire, surrounded by family, friends and the
              timeless traditions of Tamil Nadu.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
