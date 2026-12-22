import { forwardRef } from 'react'
import { wedding } from '../config'
import { Divider, FrameCorners, PillaiyarSuzhi } from '../art/Ornaments'
import { Kolam } from '../art/Kolam'

/** The ivory invitation card that emerges from the envelope. Sizes use container units of the envelope. */
export const InvitationCard = forwardRef<HTMLDivElement>(function InvitationCard(_, ref) {
  return (
    <div
      ref={ref}
      className="paper absolute left-[5%] top-[3.5%] z-10 h-[93%] w-[90%] overflow-hidden rounded-[2px] shadow-[0_10px_30px_-10px_rgba(0,0,0,.6)]"
      aria-hidden="true"
    >
      <div className="absolute inset-[3.5%] border border-gold/70" />
      <div className="absolute inset-[5%] border border-gold/40" />
      <FrameCorners size={36} inset={6} />
      <Kolam
        animate={false}
        color="#d5ad62"
        strokeWidth={1.6}
        rings={3}
        className="absolute bottom-[-18%] left-1/2 w-[85%] -translate-x-1/2 opacity-25"
      />
      <div className="relative flex h-full flex-col items-center px-[8%] pt-[11%] text-center text-maroon">
        <PillaiyarSuzhi className="text-[8cqw] leading-none" />
        <p className="tamil mt-[2cqw] text-[3.6cqw] text-burgundy">திருமண அழைப்பிதழ்</p>
        <Divider className="mt-[3cqw] w-[46%]" />
        <p className="label mt-[4cqw] !text-[2.3cqw] !tracking-[0.3em] text-umber/80">Together with their families</p>
        <p className="script mt-[2cqw] text-[12cqw] text-maroon">{wedding.groom}</p>
        <p className="font-display text-[5cqw] italic leading-none text-gold-deep">&amp;</p>
        <p className="script text-[12cqw] text-maroon">{wedding.bride}</p>
        <Divider className="mt-[4cqw] w-[46%]" />
        <p className="label mt-[3.5cqw] !text-[2.6cqw] text-burgundy">9 &amp; 10 · February · {wedding.year}</p>
        <p className="mt-[1.5cqw] font-display text-[3.6cqw] italic text-umber/80">Salem, Tamil Nadu</p>
      </div>
    </div>
  )
})
