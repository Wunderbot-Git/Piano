// Noten-Grundlagen: MIDI-Nummer -> Name, Farbe, Position im Notensystem

export const NOTE_STEP: Record<number, { step: number; sharp: boolean }> = {
  0: { step: 0, sharp: false }, // C
  1: { step: 0, sharp: true },
  2: { step: 1, sharp: false }, // D
  3: { step: 1, sharp: true },
  4: { step: 2, sharp: false }, // E
  5: { step: 3, sharp: false }, // F
  6: { step: 3, sharp: true },
  7: { step: 4, sharp: false }, // G
  8: { step: 4, sharp: true },
  9: { step: 5, sharp: false }, // A
  10: { step: 5, sharp: true },
  11: { step: 6, sharp: false }, // H (deutsch)
}

// Deutsche Notennamen (H statt B)
export const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'H'] as const

// Eine Farbe pro Stammton – hilft Kindern beim Wiedererkennen
export const NOTE_COLORS: Record<string, string> = {
  C: '#ef476f',
  D: '#f78c2a',
  E: '#e8b910',
  F: '#4cae4f',
  G: '#18a999',
  A: '#4a7de8',
  H: '#a55fd6',
}

export function letterOf(midi: number): string {
  return LETTERS[NOTE_STEP[midi % 12].step]
}

export function isSharp(midi: number): boolean {
  return NOTE_STEP[midi % 12].sharp
}

export function colorOf(midi: number): string {
  return NOTE_COLORS[letterOf(midi)]
}

export function nameOf(midi: number): string {
  const oct = Math.floor(midi / 12) - 1
  return `${letterOf(midi)}${isSharp(midi) ? 'is' : ''}${oct}`
}

// Diatonische Stufe (C0=0, D0=1, ...) für die Höhe im Notensystem
export function diatonic(midi: number): number {
  const oct = Math.floor(midi / 12) - 1
  return oct * 7 + NOTE_STEP[midi % 12].step
}

export function isWhite(midi: number): boolean {
  return !isSharp(midi)
}

export function freqOf(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12)
}
