import { SONGS } from '../songs'
import { starsFor } from '../progress'
import type { MidiState } from '../midi/useMidi'

interface Props {
  midi: MidiState
  onLearn: (songId: string) => void
  onFreePlay: () => void
}

function Stars({ count }: { count: number }) {
  return (
    <span className="stars" aria-label={`${count} von 3 Sternen`}>
      {[1, 2, 3].map((i) => (
        <span key={i} className={i <= count ? 'star on' : 'star'}>★</span>
      ))}
    </span>
  )
}

export default function Home({ midi, onLearn, onFreePlay }: Props) {
  return (
    <div className="screen home">
      <header className="home-header">
        <h1>🎹 Klavierheldin</h1>
        {midi.devices.length > 0 ? (
          <span className="chip ok">🎹 Verbunden: {midi.devices.join(', ')}</span>
        ) : midi.status === 'unsupported' ? (
          <span className="chip warn">Dieser Browser kann kein MIDI – Chrome benutzen</span>
        ) : (
          <span className="chip warn">Kein Keyboard gefunden – USB-Kabel prüfen oder Bildschirm-Tasten nutzen</span>
        )}
      </header>

      <div className="card-grid">
        {SONGS.map((song) => (
          <button key={song.id} className="card song-card" onClick={() => onLearn(song.id)}>
            <span className="card-emoji">{song.emoji}</span>
            <span className="card-title">{song.title}</span>
            <span className="card-level">{'●'.repeat(song.level)}{'○'.repeat(3 - song.level)}</span>
            <Stars count={starsFor(song.id)} />
          </button>
        ))}
        <button className="card free-card" onClick={onFreePlay}>
          <span className="card-emoji">🎨</span>
          <span className="card-title">Freies Spiel</span>
          <span className="card-sub">Einfach losspielen!</span>
        </button>
      </div>
    </div>
  )
}
