import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, MailOpen } from 'lucide-react'
import { useEffect, useState } from 'react'
import { MusicController } from './MusicController'

const btn =
  'hidden h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-wine/85 text-gold shadow-[0_10px_24px_-8px_rgba(0,0,0,.7)] backdrop-blur transition hover:bg-maroon lg:flex'

/** Music toggle, replay-invitation and back-to-top, bottom-right. */
export function FloatingControls({ onReplay, visible }: { onReplay: () => void; visible: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > window.innerHeight * 0.8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <motion.div
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-2 z-50 flex flex-col items-end gap-3 md:right-6"
      initial={{ opacity: 0, y: 20 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay: visible ? 1.5 : 0 }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
    >
      <AnimatePresence>
        {scrolled && (
          <motion.button
            key="top"
            type="button"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className={btn}
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
      <button type="button" onClick={onReplay} aria-label="Replay the invitation opening" title="Replay invitation" className={btn}>
        <MailOpen className="h-5 w-5" aria-hidden="true" />
      </button>
      <MusicController hint={visible} />
    </motion.div>
  )
}
