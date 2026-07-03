// Lieder als einfache Notenlisten (einstimmig, C-Dur).
// beats: 1 = Viertel, 2 = Halbe, 4 = Ganze, 0.5 = Achtel
// Alle Melodien sind gemeinfreie Kinderlieder bzw. Klassik.

export interface SongNote {
  midi: number
  beats: number
  lyric?: string
}

export interface Song {
  id: string
  title: string
  emoji: string
  level: 1 | 2 | 3
  notes: SongNote[]
}

const C4 = 60, D4 = 62, E4 = 64, F4 = 65, G4 = 67, A4 = 69

function n(midi: number, beats: number, lyric?: string): SongNote {
  return { midi, beats, lyric }
}

export const SONGS: Song[] = [
  {
    id: 'entchen',
    title: 'Alle meine Entchen',
    emoji: '🦆',
    level: 1,
    notes: [
      n(C4, 1, 'Al-'), n(D4, 1, 'le'), n(E4, 1, 'mei-'), n(F4, 1, 'ne'),
      n(G4, 2, 'Ent-'), n(G4, 2, 'chen'),
      n(A4, 1, 'schwim-'), n(A4, 1, 'men'), n(A4, 1, 'auf'), n(A4, 1, 'dem'),
      n(G4, 4, 'See,'),
      n(A4, 1, 'schwim-'), n(A4, 1, 'men'), n(A4, 1, 'auf'), n(A4, 1, 'dem'),
      n(G4, 4, 'See.'),
      n(F4, 1, 'Köpf-'), n(F4, 1, 'chen'), n(F4, 1, 'in'), n(F4, 1, 'das'),
      n(E4, 2, 'Was-'), n(E4, 2, 'ser,'),
      n(D4, 1, 'Schwänz-'), n(D4, 1, 'chen'), n(D4, 1, 'in'), n(D4, 1, 'die'),
      n(C4, 4, 'Höh’.'),
    ],
  },
  {
    id: 'haenschen',
    title: 'Hänschen klein',
    emoji: '🎒',
    level: 1,
    notes: [
      n(G4, 1, 'Häns-'), n(E4, 1, 'chen'), n(E4, 2, 'klein'),
      n(F4, 1, 'ging'), n(D4, 1, 'al-'), n(D4, 2, 'lein'),
      n(C4, 1, 'in'), n(D4, 1, 'die'), n(E4, 1, 'wei-'), n(F4, 1, 'te'),
      n(G4, 1, 'Welt'), n(G4, 1, 'hin-'), n(G4, 2, 'ein.'),
      n(G4, 1, 'Stock'), n(E4, 1, 'und'), n(E4, 2, 'Hut'),
      n(F4, 1, 'steht'), n(D4, 1, 'ihm'), n(D4, 2, 'gut,'),
      n(C4, 1, 'ist'), n(E4, 1, 'gar'), n(G4, 1, 'wohl-'), n(G4, 1, 'ge-'),
      n(C4, 4, 'mut.'),
    ],
  },
  {
    id: 'jakob',
    title: 'Bruder Jakob',
    emoji: '🔔',
    level: 2,
    notes: [
      n(C4, 1, 'Bru-'), n(D4, 1, 'der'), n(E4, 1, 'Ja-'), n(C4, 1, 'kob,'),
      n(C4, 1, 'Bru-'), n(D4, 1, 'der'), n(E4, 1, 'Ja-'), n(C4, 1, 'kob,'),
      n(E4, 1, 'schläfst'), n(F4, 1, 'du'), n(G4, 2, 'noch?'),
      n(E4, 1, 'Schläfst'), n(F4, 1, 'du'), n(G4, 2, 'noch?'),
      n(G4, 0.5, 'Hörst'), n(A4, 0.5, 'du'), n(G4, 0.5, 'nicht'), n(F4, 0.5, 'die'),
      n(E4, 1, 'Glo-'), n(C4, 1, 'cken?'),
      n(G4, 0.5, 'Hörst'), n(A4, 0.5, 'du'), n(G4, 0.5, 'nicht'), n(F4, 0.5, 'die'),
      n(E4, 1, 'Glo-'), n(C4, 1, 'cken?'),
      n(C4, 1, 'Ding'), n(G4, 1, 'dang'), n(C4, 2, 'dong,'),
      n(C4, 1, 'ding'), n(G4, 1, 'dang'), n(C4, 2, 'dong.'),
    ],
  },
  {
    id: 'freude',
    title: 'Ode an die Freude',
    emoji: '🎼',
    level: 2,
    notes: [
      n(E4, 1, 'Freu-'), n(E4, 1, 'de,'), n(F4, 1, 'schö-'), n(G4, 1, 'ner'),
      n(G4, 1, 'Göt-'), n(F4, 1, 'ter-'), n(E4, 1, 'fun-'), n(D4, 1, 'ken,'),
      n(C4, 1, 'Toch-'), n(C4, 1, 'ter'), n(D4, 1, 'aus'), n(E4, 1, 'E-'),
      n(E4, 1.5, 'ly-'), n(D4, 0.5, 'si-'), n(D4, 2, 'um!'),
      n(E4, 1, 'Wir'), n(E4, 1, 'be-'), n(F4, 1, 'tre-'), n(G4, 1, 'ten'),
      n(G4, 1, 'feu-'), n(F4, 1, 'er-'), n(E4, 1, 'trun-'), n(D4, 1, 'ken,'),
      n(C4, 1, 'Himm-'), n(C4, 1, 'li-'), n(D4, 1, 'sche,'), n(E4, 1, 'dein'),
      n(D4, 1.5, 'Hei-'), n(C4, 0.5, 'lig-'), n(C4, 2, 'tum!'),
    ],
  },
]

export function songById(id: string): Song | undefined {
  return SONGS.find((s) => s.id === id)
}
