import { useCallback, useEffect, useRef, useState } from 'react'

/** The parts of Spotify's official iFrame API that we use. */
interface SpotifyController {
  play(): void
  pause(): void
  resume(): void
  restart(): void
  seek(seconds: number): void
  destroy(): void
  addListener(event: 'ready', cb: () => void): void
  addListener(event: 'playback_update', cb: (e: { data: { isPaused: boolean; position: number; duration: number } }) => void): void
}
interface SpotifyIframeApi {
  createController(
    el: HTMLElement,
    options: { uri: string; width: string; height: number; theme?: string },
    cb: (controller: SpotifyController) => void,
  ): void
}
declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIframeApi) => void
  }
}

let apiPromise: Promise<SpotifyIframeApi> | null = null
function loadApi() {
  apiPromise ??= new Promise<SpotifyIframeApi>((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve
    const s = document.createElement('script')
    s.src = 'https://open.spotify.com/embed/iframe-api/v1'
    s.async = true
    s.onerror = () => {
      apiPromise = null
      reject(new Error('Spotify unavailable'))
    }
    document.body.appendChild(s)
  })
  return apiPromise
}

/**
 * Prepares a Spotify player ahead of time so that a single tap can start the song.
 * `enabled` should turn on before the guest is able to tap the music button.
 */
export function useSpotify(trackId: string | null, enabled: boolean) {
  const host = useRef<HTMLDivElement>(null)
  const controller = useRef<SpotifyController | null>(null)
  const wantsPlay = useRef(false)
  const rewind = useRef(false)
  const started = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!trackId || !enabled || controller.current || !host.current) return
    let cancelled = false
    const el = host.current
    loadApi()
      .then((api) => {
        if (cancelled || controller.current || el.childElementCount) return
        const slot = document.createElement('div')
        el.appendChild(slot) // Spotify replaces this node with its iframe
        api.createController(slot, { uri: `spotify:track:${trackId}`, width: '100%', height: 152, theme: 'dark' }, (c) => {
          controller.current = c
          c.addListener('ready', () => {
            if (!wantsPlay.current) return
            started.current = true
            c.play()
          })
          c.addListener('playback_update', ({ data }) => {
            setPlaying(!data.isPaused)
            // Spotify can resume where the guest last listened — rewind to the beginning
            if (rewind.current && !data.isPaused) {
              rewind.current = false
              if (data.position > 800) c.seek(0)
            }
            // keep the song going as background music
            if (wantsPlay.current && data.duration > 0 && data.position >= data.duration - 400) c.restart()
          })
        })
      })
      .catch(() => {
        /* offline or blocked: the invitation works without music */
      })
    return () => {
      cancelled = true
    }
  }, [trackId, enabled])

  /** Play from 0:00 — used by the opening tap or slide. */
  const start = useCallback(() => {
    wantsPlay.current = true
    rewind.current = true
    started.current = !!controller.current
    controller.current?.play()
  }, [])
  /** Carry on from where the guest paused (Spotify's play() would start over). */
  const play = useCallback(() => {
    wantsPlay.current = true
    if (started.current) controller.current?.resume()
    else {
      started.current = !!controller.current
      controller.current?.play()
    }
  }, [])
  const pause = useCallback(() => {
    wantsPlay.current = false
    controller.current?.pause()
  }, [])

  return { host, playing, start, play, pause }
}
