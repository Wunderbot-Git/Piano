import { colorOf, diatonic, isSharp, letterOf } from '../notes'
import type { SongNote } from '../songs'

// Notensystem als SVG: unterste Linie = E4 (Violinschlüssel-Lage),
// große farbige Notenköpfe mit Buchstaben – kindgerecht statt streng.

export const NOTE_SPACING = 88
const TOP = 46
const GAP = 19
const BOTTOM = TOP + 4 * GAP // Linie E4
const DIA_E4 = diatonic(64)
const LEFT_PAD = 40
const HEIGHT = 230

function yOf(midi: number): number {
  return BOTTOM - (diatonic(midi) - DIA_E4) * (GAP / 2)
}

interface Props {
  notes: SongNote[]
  current: number // Index der erwarteten Note; alles davor gilt als gespielt
}

export default function Staff({ notes, current }: Props) {
  const width = LEFT_PAD + notes.length * NOTE_SPACING + 80

  return (
    <svg
      className="staff"
      width={width}
      height={HEIGHT}
      viewBox={`0 0 ${width} ${HEIGHT}`}
      aria-hidden
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={0} y1={TOP + i * GAP} x2={width} y2={TOP + i * GAP} className="staff-line" />
      ))}
      {notes.map((note, i) => {
        const x = LEFT_PAD + i * NOTE_SPACING
        const y = yOf(note.midi)
        const color = colorOf(note.midi)
        const played = i < current
        const isCurrent = i === current
        const open = note.beats >= 2
        const stemUp = y >= TOP + 2 * GAP

        // Hilfslinien unter/über dem System
        const ledgers: number[] = []
        for (let ly = BOTTOM + GAP; ly <= y + GAP / 4; ly += GAP) ledgers.push(ly)
        for (let ly = TOP - GAP; ly >= y - GAP / 4; ly -= GAP) ledgers.push(ly)
        const r = 16

        return (
          <g key={i} className={'note' + (played ? ' played' : '') + (isCurrent ? ' current' : '')}>
            {ledgers.map((ly) => (
              <line key={ly} x1={x - 24} y1={ly} x2={x + 24} y2={ly} className="staff-line" />
            ))}
            {isCurrent && <circle cx={x} cy={y} r={r + 8} className="current-ring" />}
            {note.beats < 4 && (
              <line
                x1={stemUp ? x + r : x - r}
                y1={y}
                x2={stemUp ? x + r : x - r}
                y2={stemUp ? y - 46 : y + 46}
                stroke={color}
                strokeWidth={3.5}
                strokeLinecap="round"
              />
            )}
            {note.beats < 1 && (
              <path
                d={
                  stemUp
                    ? `M ${x + r} ${y - 46} q 16 7 12 26`
                    : `M ${x - r} ${y + 46} q -16 -7 -12 -26`
                }
                stroke={color}
                strokeWidth={3.5}
                fill="none"
                strokeLinecap="round"
              />
            )}
            <circle
              cx={x}
              cy={y}
              r={r}
              fill={open ? 'var(--staff-bg, #fff)' : color}
              stroke={color}
              strokeWidth={3.5}
            />
            {isSharp(note.midi) && (
              <text x={x - 30} y={y + 6} className="accidental">♯</text>
            )}
            <text x={x} y={y + 6} className="note-letter" fill={open ? color : '#fff'}>
              {letterOf(note.midi)}
            </text>
            {note.lyric && (
              <text x={x} y={HEIGHT - 12} className="lyric">
                {note.lyric}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
