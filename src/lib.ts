import { wedding, type WeddingEvent } from './config'

const tz = wedding.timeZone

export function fmt(iso: string, opts: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat('en-IN', { timeZone: tz, ...opts }).format(new Date(iso))
}

export function eventParts(ev: WeddingEvent) {
  const d = new Date(ev.start)
  return {
    weekday: fmt(ev.start, { weekday: 'long' }),
    day: fmt(ev.start, { day: '2-digit' }),
    month: fmt(ev.start, { month: 'long' }),
    year: fmt(ev.start, { year: 'numeric' }),
    time: fmt(ev.start, { hour: 'numeric', minute: '2-digit', hour12: true }).toUpperCase(),
    date: d,
  }
}

function gcalStamp(d: Date) {
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

export function googleCalendarUrl(ev: WeddingEvent) {
  const start = new Date(ev.start)
  const end = new Date(start.getTime() + ev.calendarDurationHours * 3600_000)
  const v = wedding.venue
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${ev.title} — ${wedding.groom} & ${wedding.bride}`,
    dates: `${gcalStamp(start)}/${gcalStamp(end)}`,
    ctz: tz,
    details: `You are cordially invited to the wedding celebrations of ${wedding.groom} & ${wedding.bride}.\nDirections: ${v.mapsUrl}`,
    location: `${v.name}, ${v.addressLines.join(' ')}`,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** deterministic pseudo random, so SVG art is identical on every render */
export function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}
