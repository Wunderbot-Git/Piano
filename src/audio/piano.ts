// Einfacher Klavier-ähnlicher Synthesizer mit der Web Audio API.
// Kein Sample-Download nötig – gut genug fürs MVP, später durch Soundfont ersetzbar.
import { freqOf } from '../notes'

let ctx: AudioContext | undefined
let master: GainNode | undefined

function ensure(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext()
    master = ctx.createGain()
    master.gain.value = 0.5
    master.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

// Muss aus einer Nutzer-Geste heraus aufgerufen werden (Autoplay-Regel)
export function unlockAudio(): void {
  ensure()
}

export function playNote(midi: number, velocity = 0.8): void {
  const ac = ensure()
  const f = freqOf(midi)
  const now = ac.currentTime
  const dur = Math.max(0.6, 2.2 - midi / 60)

  const gain = ac.createGain()
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(0.35 * velocity, now + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur)

  const filter = ac.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(Math.min(9000, f * 6), now)
  filter.frequency.exponentialRampToValueAtTime(Math.max(600, f * 1.5), now + dur)

  const partials: Array<[number, number, OscillatorType]> = [
    [1, 1, 'triangle'],
    [2, 0.35, 'sine'],
    [3, 0.12, 'sine'],
  ]
  for (const [mult, amp, type] of partials) {
    const osc = ac.createOscillator()
    osc.type = type
    osc.frequency.value = f * mult
    const g = ac.createGain()
    g.gain.value = amp
    osc.connect(g)
    g.connect(filter)
    osc.start(now)
    osc.stop(now + dur + 0.05)
  }
  filter.connect(gain)
  gain.connect(master!)
}
