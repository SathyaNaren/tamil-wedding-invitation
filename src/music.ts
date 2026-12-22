/**
 * A gentle, original instrumental synthesised in the browser:
 * a tanpura drone (Pa–Sa–Sa–Sa) with a plucked veena-like melody in raga Mohanam.
 * Nothing is downloaded, so there are no licensing concerns.
 */

const SA = 146.83 // D3
const ratio = (semi: number) => Math.pow(2, semi / 12)
// Mohanam: S R2 G3 P D2
const SCALE: Record<string, number> = {
  'P.': -5, 'D.': -3, S: 0, R: 2, G: 4, P: 7, D: 9, "S'": 12, "R'": 14, "G'": 16,
}
// phrases as [swara, beats]
const PHRASES: [string, number][][] = [
  [['S', 1], ['R', 1], ['G', 2], ['P', 1], ['G', 1], ['R', 2], ['S', 4]],
  [['G', 1], ['P', 1], ['D', 2], ["S'", 2], ['D', 1], ['P', 1], ['G', 4]],
  [['P', 1], ['D', 1], ["S'", 1], ["R'", 1], ["S'", 2], ['D', 2], ['P', 4]],
  [["G'", 1], ["R'", 1], ["S'", 2], ['D', 1], ['P', 1], ['G', 2], ['R', 2], ['S', 4]],
  [['D.', 1], ['S', 1], ['R', 2], ['G', 1], ['R', 1], ['S', 1], ['D.', 1], ['S', 4]],
  [['G', 2], ['G', 1], ['P', 1], ['D', 2], ['P', 1], ['G', 1], ['R', 1], ['G', 1], ['P', 4]],
]

function pluckBuffer(ctx: BaseAudioContext, freq: number, seconds = 3.2, bright = 0.5) {
  const sr = ctx.sampleRate
  const len = Math.floor(sr * seconds)
  const buf = ctx.createBuffer(1, len, sr)
  const out = buf.getChannelData(0)
  const N = Math.max(2, Math.round(sr / freq))
  const ring = new Float32Array(N)
  for (let i = 0; i < N; i++) ring[i] = (Math.random() * 2 - 1) * (0.6 + bright * 0.4)
  let idx = 0
  const decay = 0.9965
  for (let i = 0; i < len; i++) {
    const a = ring[idx]
    const b = ring[(idx + 1) % N]
    const v = decay * (a * 0.5 + b * 0.5)
    ring[idx] = v
    out[i] = a
    idx = (idx + 1) % N
  }
  // soft attack to remove click
  for (let i = 0; i < 64; i++) out[i] *= i / 64
  return buf
}

function impulse(ctx: BaseAudioContext, seconds = 3.5) {
  const sr = ctx.sampleRate
  const len = Math.floor(sr * seconds)
  const buf = ctx.createBuffer(2, len, sr)
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c)
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3)
  }
  return buf
}

/** Fired inside the guest's opening tap/slide, so browsers allow sound to start. */
export const START_MUSIC = 'wedding:start-music'

export class VeenaEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private buffers = new Map<string, AudioBuffer>()
  private drone: AudioBuffer[] = []
  private timer = 0
  private nextTime = 0
  private beat = 0.62
  private queue: [string, number][] = []
  private droneIdx = 0
  private nextDrone = 0
  playing = false

  private init() {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new AC()
    this.ctx = ctx
    const master = ctx.createGain()
    master.gain.value = 0
    const comp = ctx.createDynamicsCompressor()
    const verb = ctx.createConvolver()
    verb.buffer = impulse(ctx)
    const wet = ctx.createGain()
    wet.gain.value = 0.38
    master.connect(comp)
    master.connect(verb)
    verb.connect(wet)
    wet.connect(comp)
    comp.connect(ctx.destination)
    this.master = master
    for (const [k, s] of Object.entries(SCALE)) this.buffers.set(k, pluckBuffer(ctx, SA * ratio(s), 3.4, 0.7))
    // tanpura strings: Pa (low), Sa, Sa, Sa (low)
    this.drone = [-5, 0, 0, -12].map((s) => pluckBuffer(ctx, SA * ratio(s), 5.5, 0.25))
  }

  private play(buf: AudioBuffer, when: number, gain: number, pan = 0, rate = 1) {
    const ctx = this.ctx!
    const src = ctx.createBufferSource()
    src.buffer = buf
    src.playbackRate.value = rate
    const g = ctx.createGain()
    g.gain.value = gain
    const p = ctx.createStereoPanner()
    p.pan.value = pan
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 3200
    src.connect(lp).connect(g).connect(p).connect(this.master!)
    src.start(when)
  }

  private schedule = () => {
    const ctx = this.ctx!
    const ahead = ctx.currentTime + 0.4
    while (this.nextDrone < ahead) {
      this.play(this.drone[this.droneIdx % 4], this.nextDrone, 0.22, -0.3, 1)
      this.droneIdx++
      this.nextDrone += this.droneIdx % 4 === 0 ? 1.4 : 1.05
    }
    while (this.nextTime < ahead) {
      if (!this.queue.length) {
        const phrase = PHRASES[Math.floor(Math.random() * PHRASES.length)]
        this.queue.push(...phrase, ['-', 2])
      }
      const [sw, beats] = this.queue.shift()!
      if (sw !== '-') {
        const buf = this.buffers.get(sw)
        if (buf) {
          this.play(buf, this.nextTime, 0.42, 0.25)
          // a soft grace note (gamaka hint) on long notes
          if (beats >= 2 && Math.random() < 0.5) this.play(buf, this.nextTime + this.beat * 0.5, 0.16, 0.25, 1.0595)
        }
      }
      this.nextTime += beats * this.beat
    }
  }

  async start(volume = 0.6) {
    if (!this.ctx) this.init()
    const ctx = this.ctx!
    await ctx.resume()
    this.nextTime = ctx.currentTime + 0.5
    this.nextDrone = ctx.currentTime + 0.1
    this.master!.gain.cancelScheduledValues(ctx.currentTime)
    this.master!.gain.setTargetAtTime(volume, ctx.currentTime, 0.8)
    clearInterval(this.timer)
    this.timer = window.setInterval(this.schedule, 120)
    this.playing = true
  }

  stop() {
    if (!this.ctx) return
    const ctx = this.ctx
    this.master!.gain.setTargetAtTime(0, ctx.currentTime, 0.4)
    clearInterval(this.timer)
    this.queue = []
    this.playing = false
    window.setTimeout(() => !this.playing && ctx.suspend(), 1800)
  }
}
