import { useCallback, useRef } from 'react'
import { colorOf, isWhite, letterOf } from '../notes'
import { emitNote } from '../midi/bus'
import { playNote, unlockAudio } from '../audio/piano'

interface Props {
  low: number // MIDI, sollte eine weiße Taste sein
  high: number
  active: ReadonlySet<number>
  hint?: number // Taste, die als Nächstes dran ist (leuchtet)
  wrong?: number // zuletzt falsch gedrückte Taste (blinkt rot)
}

export default function Keyboard({ low, high, active, hint, wrong }: Props) {
  const pressed = useRef(new Set<number>())

  const down = useCallback((midi: number) => {
    if (pressed.current.has(midi)) return
    pressed.current.add(midi)
    unlockAudio()
    playNote(midi)
    emitNote({ midi, on: true, velocity: 0.8, source: 'touch' })
  }, [])

  const up = useCallback((midi: number) => {
    if (!pressed.current.delete(midi)) return
    emitNote({ midi, on: false, velocity: 0, source: 'touch' })
  }, [])

  const whites: number[] = []
  for (let m = low; m <= high; m++) if (isWhite(m)) whites.push(m)
  const w = 100 / whites.length

  return (
    <div className="keyboard" role="group" aria-label="Klaviatur">
      {whites.map((m, i) => (
        <button
          key={m}
          className={
            'key white' +
            (active.has(m) ? ' active' : '') +
            (hint === m ? ' hint' : '') +
            (wrong === m ? ' wrong' : '')
          }
          style={{ left: `${i * w}%`, width: `${w}%`, ['--note-color' as string]: colorOf(m) }}
          onPointerDown={(e) => { e.preventDefault(); down(m) }}
          onPointerUp={() => up(m)}
          onPointerLeave={() => up(m)}
          onPointerCancel={() => up(m)}
        >
          <span className="key-label" style={{ background: colorOf(m) }}>
            {letterOf(m)}
          </span>
        </button>
      ))}
      {whites.map((m, i) => {
        const black = m + 1
        if (black > high || isWhite(black)) return null
        return (
          <button
            key={black}
            className={
              'key black' +
              (active.has(black) ? ' active' : '') +
              (hint === black ? ' hint' : '') +
              (wrong === black ? ' wrong' : '')
            }
            style={{ left: `${(i + 1) * w - w * 0.3}%`, width: `${w * 0.6}%` }}
            onPointerDown={(e) => { e.preventDefault(); down(black) }}
            onPointerUp={() => up(black)}
            onPointerLeave={() => up(black)}
            onPointerCancel={() => up(black)}
            aria-label={`Taste ${black}`}
          />
        )
      })}
    </div>
  )
}
