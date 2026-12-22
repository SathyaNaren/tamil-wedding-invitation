import { AnimatePresence, motion } from 'framer-motion'
import { Music, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { wedding } from '../config'
import { START_MUSIC, VeenaEngine } from '../music'
import { useSpotify } from '../useSpotify'

/**
 * Floating music control. Never autoplays — sound only starts when the guest taps.
 * Priority: a licensed audio file (musicUrl) → the Spotify track (spotifyTrackId),
 * started by the same tap → the built-in veena melody.
 */
export function MusicController({ hint }: { hint: boolean }) {
  const mode = wedding.musicUrl ? 'file' : wedding.spotifyTrackId ? 'spotify' : 'synth'
  const [localOn, setOn] = useState(false)
  const [panel, setPanel] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const audio = useRef<HTMLAudioElement | null>(null)
  const synth = useRef<VeenaEngine | null>(null)
  const spotify = useSpotify(mode === 'spotify' ? wedding.spotifyTrackId : null, true)
  const on = mode === 'spotify' ? spotify.playing : localOn

  // once the song is playing, tuck the player away so it never sits over the text
  useEffect(() => {
    if (!panel || !spotify.playing) return
    const t = setTimeout(() => setPanel(false), 3500)
    return () => clearTimeout(t)
  }, [panel, spotify.playing])

  useEffect(() => {
    if (!hint) return
    const a = setTimeout(() => setShowHint(true), 4200)
    const b = setTimeout(() => setShowHint(false), 11000)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [hint])

  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === 'hidden' && on && mode !== 'spotify') toggle(false)
    }
    document.addEventListener('visibilitychange', onHide)
    return () => document.removeEventListener('visibilitychange', onHide)
  })

  const toggle = async (next = !on) => {
    setShowHint(false)
    if (mode === 'spotify') {
      if (spotify.playing) {
        spotify.pause()
        setPanel(false)
      } else {
        setPanel(true)
        spotify.play()
      }
      return
    }
    setOn(next)
    if (mode === 'file') {
      if (!audio.current) {
        audio.current = new Audio(wedding.musicUrl!)
        audio.current.loop = true
        audio.current.volume = 0.35
      }
      if (next) audio.current.play().catch(() => setOn(false))
      else audio.current.pause()
    } else {
      if (!synth.current) synth.current = new VeenaEngine()
      if (next) synth.current.start().catch(() => setOn(false))
      else synth.current.stop()
    }
  }

  // fetch the song while the envelope is still closed, so it starts without a wait
  useEffect(() => {
    if (mode !== 'file' || audio.current) return
    const el = new Audio(wedding.musicUrl!)
    el.preload = 'auto'
    el.loop = true
    el.volume = 0.6
    audio.current = el
    return () => {
      el.pause()
      audio.current = null
    }
  }, [mode])

  // start the song the moment the envelope is slid or tapped open
  const startRef = useRef(() => {})
  startRef.current = () => {
    if (on) return
    if (audio.current) audio.current.currentTime = wedding.musicStartAt
    if (mode === 'spotify') spotify.start()
    else toggle(true)
  }
  useEffect(() => {
    const start = () => startRef.current()
    window.addEventListener(START_MUSIC, start)
    return () => window.removeEventListener(START_MUSIC, start)
  }, [])

  const active = on || panel

  return (
    <div className="relative">
      {/* The player stays mounted so the song keeps playing while the panel is hidden */}
      {mode === 'spotify' && (
        <motion.div
          className="absolute bottom-0 right-[60px] w-[min(78vw,340px)] overflow-hidden rounded-2xl border border-gold/60 bg-wine/95 p-2 shadow-[0_20px_40px_-12px_rgba(0,0,0,.8)] backdrop-blur"
          initial={false}
          animate={panel ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 16, scale: 0.96 }}
          transition={{ duration: 0.35 }}
          style={{ pointerEvents: panel ? 'auto' : 'none' }}
          inert={!panel}
          aria-hidden={!panel}
        >
          <div className="flex items-center justify-between px-2 pb-2 pt-1">
            <span className="label !text-[0.58rem] text-gold">Our song</span>
            <button type="button" onClick={() => setPanel(false)} aria-label="Hide music player" className="rounded-full p-1 text-gold/80 hover:text-gold">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div ref={spotify.host} className="h-[152px] overflow-hidden rounded-xl" />
        </motion.div>
      )}
      <AnimatePresence>
        {showHint && !active && (
          <motion.button
            type="button"
            onClick={() => toggle(true)}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="label absolute right-[60px] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-gold/50 bg-wine/90 px-4 py-2 !text-[0.58rem] text-gold shadow-lg backdrop-blur"
          >
            {mode === 'spotify' ? 'Play our song' : 'Play music'}
          </motion.button>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => toggle()}
        aria-pressed={active}
        aria-label={on ? 'Pause music' : 'Play music'}
        className="relative flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border border-gold/60 bg-wine/85 text-gold shadow-[0_10px_24px_-8px_rgba(0,0,0,.7)] backdrop-blur transition hover:bg-maroon"
      >
        {on && <span className="absolute inset-0 animate-ping rounded-full border border-gold/40" style={{ animationDuration: '2.4s' }} />}
        {on ? (
          <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="w-[3px] rounded-full bg-gold"
                animate={{ height: ['30%', '100%', '45%', '80%', '30%'] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15 }}
              />
            ))}
          </span>
        ) : (
          <Music className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}
