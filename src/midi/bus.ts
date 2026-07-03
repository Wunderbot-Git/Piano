// Zentraler Noten-Bus: MIDI-Keyboard und Bildschirm-Tasten speisen hier ein,
// Bildschirme (Lernen, Freies Spiel) hören zu.

export interface NoteEvent {
  midi: number
  on: boolean
  velocity: number
  source: 'midi' | 'touch'
}

type Handler = (e: NoteEvent) => void

const handlers = new Set<Handler>()

export function onNote(h: Handler): () => void {
  handlers.add(h)
  return () => handlers.delete(h)
}

export function emitNote(e: NoteEvent): void {
  handlers.forEach((h) => h(e))
}
