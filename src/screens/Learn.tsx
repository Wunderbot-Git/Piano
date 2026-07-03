import { useEffect, useRef, useState } from 'react'
import Keyboard from '../components/Keyboard'
import Staff, { NOTE_SPACING } from '../components/Staff'
import { onNote } from '../midi/bus'
import { playNote } from '../audio/piano'
import { saveStars } from '../progress'
import type { Song } from '../songs'

interface Props {
  song: Song
  onBack: () => void
}

// Warte-Modus: Die Noten laufen erst weiter, wenn die richtige Taste kommt.
export default function Learn({ song, onBack }: Props) {
  const [current, setCurrent] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [active, setActive] = useState<ReadonlySet<number>>(new Set())
  const [wrong, setWrong] = useState<number | undefined>()
  const [done, setDone] = useState(false)
  const [midiSound, setMidiSound] = useState(false)

  const currentRef = useRef(0)
  const doneRef = useRef(false)
  const midiSoundRef = useRef(midiSound)
  midiSoundRef.current = midiSound
  const wrongTimer = useRef<ReturnType<typeof setTimeout>>()

  const total = song.notes.length
  const stars = mistakes === 0 ? 3 : mistakes <= 3 ? 2 : 1

  useEffect(
    () =>
      onNote((e) => {
        setActive((prev) => {
          const next = new Set(prev)
          if (e.on) next.add(e.midi)
          else next.delete(e.midi)
          return next
        })
        if (!e.on || doneRef.current) return

        const expected = song.notes[currentRef.current]
        if (e.midi === expected.midi) {
          if (e.source === 'midi' && midiSoundRef.current) playNote(e.midi)
          currentRef.current += 1
          setCurrent(currentRef.current)
          if (currentRef.current >= total) {
            doneRef.current = true
            setDone(true)
          }
        } else {
          setMistakes((m) => m + 1)
          setWrong(e.midi)
          clearTimeout(wrongTimer.current)
          wrongTimer.current = setTimeout(() => setWrong(undefined), 450)
        }
      }),
    [song, total],
  )

  useEffect(() => {
    if (done) saveStars(song.id, stars)
  }, [done, song.id, stars])

  const restart = () => {
    currentRef.current = 0
    doneRef.current = false
    setCurrent(0)
    setMistakes(0)
    setDone(false)
    setWrong(undefined)
  }

  const expected = song.notes[Math.min(current, total - 1)]
  // 40 = LEFT_PAD im Staff; die aktuelle Note steht fest bei x=180 im Fenster
  const offset = 180 - 40 - Math.min(current, total - 1) * NOTE_SPACING

  return (
    <div className="screen play">
      <header className="play-header">
        <button className="btn back" onClick={onBack}>← Zurück</button>
        <h2>{song.emoji} {song.title}</h2>
        <div className="play-status">
          <span className="stars big" aria-label={`${stars} Sterne möglich`}>
            {[1, 2, 3].map((i) => (
              <span key={i} className={i <= stars ? 'star on' : 'star'}>★</span>
            ))}
          </span>
          <button
            className={'btn toggle' + (midiSound ? ' on' : '')}
            onClick={() => setMidiSound((v) => !v)}
            title="Tablet-Klang bei Keyboard-Tasten"
          >
            {midiSound ? '🔊' : '🔇'}
          </button>
        </div>
      </header>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${(current / total) * 100}%` }} />
      </div>

      <div className="staff-window">
        <div className="staff-slider" style={{ transform: `translateX(${offset}px)` }}>
          <Staff notes={song.notes} current={current} />
        </div>
      </div>

      <Keyboard low={60} high={84} active={active} hint={done ? undefined : expected.midi} wrong={wrong} />

      {done && (
        <div className="overlay">
          <div className="overlay-card">
            <div className="overlay-stars">
              {[1, 2, 3].map((i) => (
                <span key={i} className={i <= stars ? 'star on huge' : 'star huge'}>★</span>
              ))}
            </div>
            <h3>
              {stars === 3 ? 'Perfekt! Du bist eine Klavierheldin! 🎉' : stars === 2 ? 'Super gespielt! 🥳' : 'Geschafft! Weiter üben! 💪'}
            </h3>
            <div className="overlay-buttons">
              <button className="btn primary" onClick={restart}>🔁 Nochmal</button>
              <button className="btn" onClick={onBack}>🎵 Andere Lieder</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
