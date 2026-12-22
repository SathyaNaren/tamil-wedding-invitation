import { useRef } from 'react'
import { wedding } from '../config'
import { Divider, Lotus } from '../art/Ornaments'
import { Festoon, KuthuVilakku } from '../art/Temple'
import { useParallax } from '../useParallax'
import { Particles } from './Particles'
import { Reveal } from './ui'
import { WhatsAppShare } from './WhatsAppShare'

/** SECTION 06 — Final invitation & blessings */
export function FinalInvitation() {
  const ref = useRef<HTMLElement>(null)
  useParallax(ref)
  return (
    <section
      ref={ref}
      id="blessings"
      className="relative flex flex-col justify-center overflow-hidden px-5 pb-10 pt-24 md:min-h-[100svh] md:pb-[clamp(36px,7svh,80px)] md:pt-[clamp(84px,14svh,150px)]"
      style={{ background: 'radial-gradient(70% 55% at 50% 45%, #6b1a27 0%, #3a0f17 60%, #1e070b 100%)' }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[64px] md:h-[110px]">
        <Festoon className="h-full w-full" swags={5} />
      </div>
      <Particles petals={16} gold={26} />

      <div data-speed="0.05" className="pointer-events-none absolute bottom-0 left-[3%] hidden h-[min(46vh,420px)] xl:block">
        <KuthuVilakku className="h-full" />
      </div>
      <div data-speed="0.05" className="pointer-events-none absolute bottom-0 right-[3%] hidden h-[min(46vh,420px)] xl:block">
        <KuthuVilakku className="h-full" />
      </div>

      <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
        <Reveal>
          <Lotus className="w-14" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="tamil mt-3 text-base text-gold md:text-lg">உங்கள் வருகையும் ஆசீர்வாதமும் எங்கள் மகிழ்ச்சி</p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-[clamp(10px,2svh,24px)] font-display text-[clamp(1.3rem,min(4.6vw,3.6svh),2.2rem)] leading-snug text-ivory">
            Your presence and blessings will make our celebration even more special.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <Divider className="mx-auto mt-[clamp(10px,2svh,24px)] w-48" />
          <p className="mt-[clamp(10px,2svh,24px)] max-w-[40ch] font-display text-[clamp(1.02rem,min(3.4vw,2.6svh),1.45rem)] italic leading-relaxed text-champagne">
            We warmly invite you to celebrate this beautiful beginning with us.
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <p className="gold-foil gold-foil-anim script mt-[clamp(8px,2svh,24px)] inline-block text-[clamp(2.4rem,min(10vw,7svh),5rem)]">
            {wedding.groom} &amp; {wedding.bride}
          </p>
        </Reveal>
        <Reveal delay={0.5} className="mt-[clamp(14px,3svh,40px)]">
          <p className="label mb-3 text-champagne/70">Share the invitation</p>
          <WhatsAppShare />
        </Reveal>
      </div>
    </section>
  )
}
