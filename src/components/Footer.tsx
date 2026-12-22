import { wedding } from '../config'
import { Lotus } from '../art/Ornaments'

export function Footer({ onReplay }: { onReplay: () => void }) {
  return (
    <footer className="relative border-t border-gold/20 bg-[#14060a] px-6 pb-24 pt-10 text-center">
      <Lotus className="mx-auto w-10 opacity-80" />
      <p className="script mt-2 text-4xl text-gold">
        {wedding.groom} &amp; {wedding.bride}
      </p>
      <p className="label mt-2 !text-[0.6rem] text-champagne/60">Salem · Tamil Nadu · February {wedding.year}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3 lg:hidden">
        <button type="button" onClick={onReplay} className="btn-ghost text-gold">
          Replay invitation
        </button>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="btn-ghost text-gold">
          Back to top
        </button>
      </div>
      <p className="tamil mt-5 text-sm text-champagne/60">நன்றி · With love and gratitude</p>
    </footer>
  )
}
