import { useCallback, useState } from 'react'
import { SvgDefs } from './art/Defs'
import { CoupleIntroduction } from './components/CoupleIntroduction'
import { EventDetails } from './components/EventDetails'
import { FinalInvitation } from './components/FinalInvitation'
import { FloatingControls } from './components/FloatingControls'
import { Footer } from './components/Footer'
import { GrandInvitation } from './components/GrandInvitation'
import { InvitationIntro } from './components/InvitationIntro'
import { MandapamHero } from './components/MandapamHero'
import { ParallaxBand } from './components/ParallaxBand'
import { VenueSection } from './components/VenueSection'
import { WeddingCountdown } from './components/WeddingCountdown'
import { ScrollTrigger } from './useParallax'

export default function App() {
  const [introOpen, setIntroOpen] = useState(true)
  const [revealed, setRevealed] = useState(false)
  const [introKey, setIntroKey] = useState(0)

  const onReveal = useCallback(() => setRevealed(true), [])
  const onDone = useCallback(() => {
    setIntroOpen(false)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])
  const replay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    setRevealed(false)
    setIntroKey((k) => k + 1)
    setIntroOpen(true)
  }, [])

  return (
    <>
      <SvgDefs />
      {introOpen && <InvitationIntro key={introKey} onReveal={onReveal} onDone={onDone} />}
      <main inert={introOpen && !revealed} aria-hidden={introOpen && !revealed ? true : undefined}>
        <MandapamHero revealed={revealed} />
        <GrandInvitation />
        <ParallaxBand variant="temple" />
        <CoupleIntroduction />
        <EventDetails />
        <ParallaxBand variant="lamps" />
        <VenueSection />
        <WeddingCountdown />
        <FinalInvitation />
        <Footer onReplay={replay} />
      </main>
      <FloatingControls onReplay={replay} visible={!introOpen} />
    </>
  )
}
