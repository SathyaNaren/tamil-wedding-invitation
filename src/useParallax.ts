import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, type RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger)

/**
 * Moves every descendant carrying `data-speed` at its own rate while the
 * container scrolls past. Positive = slower than scroll (feels further away).
 * mode 'hero' starts at the top of the page; 'section' runs across the viewport.
 */
export function useParallax(ref: RefObject<HTMLElement | null>, mode: 'hero' | 'section' = 'section', deps: unknown[] = []) {
  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      root.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
        const s = parseFloat(el.dataset.speed || '0')
        const dist = () => s * (mode === 'hero' ? root.offsetHeight * 0.55 : 220)
        if (mode === 'hero') {
          gsap.fromTo(
            el,
            { y: 0 },
            {
              y: dist,
              ease: 'none',
              scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
            },
          )
        } else {
          gsap.fromTo(
            el,
            { y: () => -dist() },
            {
              y: dist,
              ease: 'none',
              scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
            },
          )
        }
      })
      root.querySelectorAll<HTMLElement>('[data-rotate]').forEach((el) => {
        gsap.fromTo(
          el,
          { rotate: 0 },
          {
            rotate: parseFloat(el.dataset.rotate || '0'),
            ease: 'none',
            scrollTrigger: { trigger: root, start: mode === 'hero' ? 'top top' : 'top bottom', end: 'bottom top', scrub: 0.8 },
          },
        )
      })
      root.querySelectorAll<HTMLElement>('[data-fade]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 1 },
          { opacity: 0, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: '70% top', scrub: true } },
        )
      })
    })
    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

export { ScrollTrigger }
