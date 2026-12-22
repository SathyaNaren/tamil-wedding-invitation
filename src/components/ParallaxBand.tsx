import { useRef } from 'react'
import { Kolam } from '../art/Kolam'
import { Bell, Festoon, GarlandStrand, Gopuram, KuthuVilakku, Toranam } from '../art/Temple'
import { useParallax } from '../useParallax'

/**
 * Purely decorative depth band between sections (no text, so nothing can
 * ever overlap reading content). Four layers move at different speeds.
 */
export function ParallaxBand({ variant = 'temple' }: { variant?: 'temple' | 'lamps' }) {
  const ref = useRef<HTMLDivElement>(null)
  useParallax(ref)
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative h-[clamp(220px,38vw,420px)] overflow-hidden"
      style={{ background: 'radial-gradient(70% 90% at 50% 60%, #6b1a27, #2a0910 75%)' }}
    >
      {/* far: gopuram skyline */}
      <div data-speed="0.55" className="absolute inset-x-0 bottom-[-30%] flex items-end justify-center gap-[6vw] opacity-[0.16]">
        <Gopuram tiers={5} className="w-[22vw] max-w-[220px]" />
        <Gopuram tiers={8} className="w-[30vw] max-w-[300px]" />
        <Gopuram tiers={5} className="w-[22vw] max-w-[220px]" />
      </div>
      {/* rotating kolam medallion */}
      <div data-speed="0.3" data-rotate="70" className="absolute left-1/2 top-1/2 w-[min(80vw,560px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.18]">
        <Kolam color="#d5ad62" strokeWidth={2} rings={3} />
      </div>
      {/* mid: lamps or festoon */}
      {variant === 'lamps' ? (
        <div data-speed="0.1" className="absolute inset-x-0 bottom-[-12%] flex items-end justify-center gap-[10vw]">
          <KuthuVilakku className="h-[clamp(150px,26vw,300px)]" />
          <KuthuVilakku className="h-[clamp(190px,32vw,360px)]" />
          <KuthuVilakku className="h-[clamp(150px,26vw,300px)]" />
        </div>
      ) : (
        <div data-speed="0.12" className="absolute inset-x-0 top-[18%] h-[45%]">
          <Festoon className="h-full w-full" swags={3} depth={150} />
        </div>
      )}
      {/* near: toranam + strands swinging faster than the scroll */}
      <div data-speed="-0.35" className="absolute inset-x-0 top-[-6%]">
        <div className="h-[clamp(56px,8vw,90px)]">
          <Toranam className="h-full w-full" />
        </div>
        {['6%', '20%', '80%', '94%'].map((l, i) => (
          <div key={l} className="absolute top-[30px]" style={{ left: l, marginLeft: -15 }}>
            <div className="sway" style={{ animationDelay: `${-i * 1.4}s` }}>
              <GarlandStrand length={220 + (i % 2) * 70} seed={40 + i} marigold={i % 2 ? 'url(#g-marigold-y)' : 'url(#g-marigold)'} />
            </div>
          </div>
        ))}
        {['36%', '64%'].map((l, i) => (
          <div key={l} className="absolute top-[40px] hidden sm:block" style={{ left: l }}>
            <div className="sway" style={{ animationDuration: '4s', animationDelay: `${-i}s` }}>
              <Bell className="w-8" />
            </div>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0" style={{ boxShadow: 'inset 0 30px 40px -20px rgba(0,0,0,.6), inset 0 -30px 40px -20px rgba(0,0,0,.6)' }} />
    </div>
  )
}
