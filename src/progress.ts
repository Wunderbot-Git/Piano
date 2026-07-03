const KEY = 'klavierheldin-progress-v1'

type Progress = Record<string, number> // songId -> beste Sterne (1-3)

function load(): Progress {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Progress
  } catch {
    return {}
  }
}

export function starsFor(songId: string): number {
  return load()[songId] ?? 0
}

export function saveStars(songId: string, stars: number): void {
  const p = load()
  if (stars > (p[songId] ?? 0)) {
    p[songId] = stars
    localStorage.setItem(KEY, JSON.stringify(p))
  }
}
