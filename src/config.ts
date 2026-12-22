/**
 * ─────────────────────────────────────────────────────────────
 *  WEDDING CONFIGURATION — edit everything about the invitation here.
 * ─────────────────────────────────────────────────────────────
 *  Times are always written with the +05:30 offset so every guest,
 *  in any country, sees the correct Indian Standard Time moment.
 */

export interface WeddingEvent {
  id: 'reception' | 'marriage'
  title: string
  tamilTitle: string
  /** ISO 8601 date-time with the IST offset */
  start: string
  /** Used only for "Add to calendar" — not shown on the page */
  calendarDurationHours: number
}

/**
 * Drop one licensed audio file (mp3 / m4a) into src/assets/music/ and it is
 * picked up automatically: it then plays from 0:00, looped, in place of Spotify.
 */
const localSongs = import.meta.glob('./assets/music/*.{mp3,m4a,MP3,M4A}', { eager: true, query: '?url', import: 'default' })
const localSong = (Object.values(localSongs)[0] as string | undefined) ?? null

export const wedding = {
  groom: 'Davabalan',
  bride: 'Sowmiya',
  year: 2027,

  timeZone: 'Asia/Kolkata',

  reception: {
    id: 'reception',
    title: 'Reception',
    tamilTitle: 'வரவேற்பு',
    start: '2027-02-09T19:00:00+05:30',
    calendarDurationHours: 3,
  } satisfies WeddingEvent,

  marriage: {
    id: 'marriage',
    title: 'Marriage Muhurtham',
    tamilTitle: 'சுப முகூர்த்தம்',
    start: '2027-02-10T09:00:00+05:30',
    calendarDurationHours: 3,
  } satisfies WeddingEvent,

  /** The countdown counts down to this moment (Muhurtham). */
  countdownTarget: '2027-02-10T09:00:00+05:30',

  venue: {
    name: 'Kongu Vellalar Thirumana Mandabam',
    addressLines: [
      'M662+RGX, Kamarajar Nagar Colony,',
      'Ammapet, Salem,',
      'Tamil Nadu 636014, India',
    ],
    /** The exact link supplied by the family — used for "Get Directions". */
    mapsUrl: 'https://maps.app.goo.gl/Ap16YuP1SQTy6upy7',
    /** Coordinates of that same Google Maps place, used for the embedded map. */
    lat: 11.6621168,
    lng: 78.2013639,
  },

  /**
   * Optional couple photographs. Leave as null to use the illustrated
   * monogram frames. Put image files in /public (e.g. /public/photos/groom.jpg)
   * and set the value to 'photos/groom.jpg'.
   */
  photos: {
    groom: null as string | null,
    bride: null as string | null,
    together: null as string | null,
  },

  /**
   * Background music file (see src/assets/music/ above). When there is none,
   * the Spotify track below is used.
   */
  musicUrl: localSong,
  /** Seconds of silence to skip at the start of the file. Set 0 if you swap the song. */
  musicStartAt: 2.4,

  /**
   * Spotify track shown in the music panel (used when musicUrl is null).
   * Spotify only plays inside its own embedded player; guests who are not
   * logged in to Spotify hear a 30-second preview. Set to null to fall back to
   * the built-in veena melody.
   */
  spotifyTrackId: '4XlAwjHZUbQrgUJcfrCuMQ' as string | null,
} as const

export const coupleNames = `${wedding.groom} & ${wedding.bride}`
