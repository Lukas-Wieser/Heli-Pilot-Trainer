import { en } from '../en'
import type { Chapter, InfoCard } from '../types'

/** Ein Abschnitt einer Folge: wird angezeigt und am Stück vorgelesen. */
export interface Segment { kind: 'intro' | 'card' | 'summary' | 'recap'; title: string; lines: string[]; fig?: string; /** nur gesprochen: Überleitung statt Überschrift */ lead?: string }

/** So viele Karten, dann eine Zwischenzusammenfassung. */
const BLOCK = 3

/** Das Wichtigste einer Karte: der Merksatz, sonst der erste Stichpunkt. */
const essence = (c: InfoCard) => `${c.title}: ${(c.tip ?? c.points[0] ?? '').replace(/^Merke:\s*/, '')}`

const wrap = (kind: Segment['kind'], title: string, lines: string[]): Segment => ({ kind, title: en(title), lines: lines.map(en) })

/** Überleitungen, damit es wie erzählt klingt. Sie enthalten keine Fakten. */
const BRIDGES = ['Weiter geht es mit', 'Als Nächstes', 'Schauen wir uns an', 'Nun zum Punkt']

/** Ein Kapitel als Hörbuch, fachlich nur aus dem Inhalt der Lernkarten. */
export function episode(chapter: Chapter): Segment[] {
  const cards = chapter.steps.flatMap(s => 'card' in s ? [s.card] : [])
  if (!cards.length) return []
  const out = [wrap('intro', chapter.title, [chapter.intro, `Beginnen wir mit: ${cards[0].title}.`])]
  cards.forEach((c, i) => {
    out.push({ ...wrap('card', c.title, c.text ? [c.text] : [...c.points, ...(c.tip ? [c.tip] : [])]), fig: c.fig, lead: i ? `${BRIDGES[i % BRIDGES.length]}: ${c.title}.` : '' })
    // Nach dem letzten Block kommt stattdessen der Rückblick auf das ganze Thema
    if ((i + 1) % BLOCK === 0 && i + 1 < cards.length)
      out.push(wrap('summary', 'Kurz zusammengefasst', cards.slice(i + 1 - BLOCK, i + 1).map(essence)))
  })
  out.push(wrap('recap', 'Rückblick auf das Thema', cards.map(essence)))
  return out
}

/** Text für die Sprachausgabe. */
export const spoken = (s: Segment) => {
  const lead = s.kind === 'card' ? en(s.lead ?? '') : s.kind === 'summary' ? 'Fassen wir kurz zusammen.' : s.kind === 'recap' ? 'Zum Abschluss der Rückblick auf das Thema.' : `${s.title}.`
  return [...(lead ? [lead] : []), ...s.lines]
}
