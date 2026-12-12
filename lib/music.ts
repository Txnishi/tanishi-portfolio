// A tiny generative piano: soft chords with a wandering melody, made with Web Audio.
const CHORDS = [
  [53, 57, 60, 64],
  [52, 55, 59, 62],
  [50, 53, 57, 60],
  [48, 52, 55, 59],
]
const MELODY = [72, 74, 76, 79, 81, 84]
const BEAT = 0.72

let ctx: AudioContext | null = null
let timer: ReturnType<typeof setTimeout> | undefined
let playing = false
const listeners = new Set<() => void>()

function note(midi: number, at: number, length: number, volume: number) {
  const osc = ctx!.createOscillator()
  const gain = ctx!.createGain()
  osc.type = "triangle"
  osc.frequency.value = 440 * 2 ** ((midi - 69) / 12)
  gain.gain.setValueAtTime(0, at)
  gain.gain.linearRampToValueAtTime(volume, at + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  osc.connect(gain).connect(ctx!.destination)
  osc.start(at)
  osc.stop(at + length)
}

function playBar(bar: number, at: number) {
  CHORDS[bar % CHORDS.length].forEach((m, i) =>
    note(m, at + i * 0.06, BEAT * 4, 0.05)
  )
  for (let beat = 0; beat < 4; beat += 0.5) {
    if (Math.random() < 0.45) {
      const m = MELODY[Math.floor(Math.random() * MELODY.length)]
      note(m, at + beat * BEAT, BEAT * 2, 0.045)
    }
  }
  const next = at + BEAT * 4
  timer = setTimeout(
    () => playBar(bar + 1, Math.max(next, ctx!.currentTime + 0.05)),
    Math.max(0, (next - ctx!.currentTime - 0.2) * 1000)
  )
}

export const music = {
  toggle() {
    playing = !playing
    if (playing) {
      ctx ??= new AudioContext()
      void ctx.resume()
      playBar(0, ctx.currentTime + 0.1)
    } else {
      clearTimeout(timer)
      void ctx?.close()
      ctx = null
    }
    listeners.forEach((l) => l())
  },
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  isPlaying: () => playing,
}
