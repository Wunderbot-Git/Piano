import { useEffect, useState } from 'react'
import Keyboard from '../components/Keyboard'
import { onNote } from '../midi/bus'
import { colorOf, nameOf } from '../notes'

interface Props {
  onBack: () => void
}

export default function FreePlay({ onBack }: Props) {
  const [active, setActive] = useState<ReadonlySet<number>>(new Set())
  const [last, setLast] = useState<number | null>(null)

  useEffect(
    () =>
      onNote((e) => {
        setActive((prev) => {
          const next = new Set(prev)
          if (e.on) next.add(e.midi)
          else next.delete(e.midi)
          return next
        })
        if (e.on) setLast(e.midi)
      }),
    [],
  )

  return (
    <div className="screen play">
      <header className="play-header">
        <button className="btn back" onClick={onBack}>← Zurück</button>
        <h2>Freies Spiel</h2>
        <div className="last-note">
          {last !== null && (
            <span className="chip" style={{ background: colorOf(last), color: '#fff' }}>
              {nameOf(last)}
            </span>
          )}
        </div>
      </header>
      <p className="hint-text">Drücke Tasten am Keyboard oder auf dem Bildschirm – sie leuchten auf! 💡</p>
      <Keyboard low={48} high={84} active={active} />
    </div>
  )
}
