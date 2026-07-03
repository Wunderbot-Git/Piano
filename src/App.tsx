import { useState } from 'react'
import Home from './screens/Home'
import FreePlay from './screens/FreePlay'
import Learn from './screens/Learn'
import { useMidi } from './midi/useMidi'
import { songById } from './songs'

type Screen = { name: 'home' } | { name: 'free' } | { name: 'learn'; songId: string }

export default function App() {
  const midi = useMidi()
  const [screen, setScreen] = useState<Screen>({ name: 'home' })

  if (screen.name === 'free') {
    return <FreePlay onBack={() => setScreen({ name: 'home' })} />
  }
  if (screen.name === 'learn') {
    const song = songById(screen.songId)
    if (song) {
      return <Learn key={song.id} song={song} onBack={() => setScreen({ name: 'home' })} />
    }
  }
  return (
    <Home
      midi={midi}
      onLearn={(songId) => setScreen({ name: 'learn', songId })}
      onFreePlay={() => setScreen({ name: 'free' })}
    />
  )
}
