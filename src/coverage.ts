// Abdeckung des Prüfungsstoffs je Lizenz. Daten: content/abdeckung.json (siehe docs/abdeckung.md).
import data from './content/abdeckung.json'
import { chapters } from './data'
import type { Question, Step } from './types'

export const coverage = data.subjects
export const licences = ['PPL', 'CPL', 'ATPL'] as const
export type Licence = typeof licences[number]
export type Filter = Licence | 'all'
export interface Topic { t: string; level: number; k: number[]; atpl?: number; cpl?: number; c?: string; g?: string }

/** Gewicht je Stufe: offen, angerissen, teilweise, gut. */
export const levels = [['○', 'offen', 0], ['◔', 'angerissen', 0.25], ['◑', 'teilweise', 0.5], ['●', 'gut', 1]] as const

export type Subject = typeof coverage[number]
/** Themen eines Fachs, die zur Lizenz gehören. */
export const topicsOf = (s: Subject, l: Licence): Topic[] => l === 'PPL' ? s.ppl : s.topics.filter(t => t[l === 'CPL' ? 'cpl' : 'atpl'] > 0)
/** CPL und ATPL zählen je Lernziel, PPL je Thema (dort gibt es keine Lernzielliste). */
const weight = (t: Topic, l: Licence) => l === 'PPL' ? 1 : (l === 'CPL' ? t.cpl : t.atpl) ?? 0
export function percent(subjects: Subject[], l: Licence) {
  let sum = 0, all = 0
  for (const s of subjects) for (const t of topicsOf(s, l)) { all += weight(t, l); sum += weight(t, l) * levels[t.level][2] }
  return all ? Math.round(100 * sum / all) : 0
}

const byCard = new Map<number, Set<Licence>>()
for (const s of coverage) for (const l of licences) for (const t of topicsOf(s, l)) for (const nr of t.k) byCard.set(nr, (byCard.get(nr) ?? new Set()).add(l))
/** Für welche Prüfungen die Karte Stoff liefert. */
export const licencesOf = (nr: number) => licences.filter(l => byCard.get(nr)?.has(l))
export const cardFor = (nr: number, f: Filter) => f === 'all' || !byCard.has(nr) || byCard.get(nr)!.has(f)

// Eine Frage gehört zu der Karte, nach der sie im Kapitel steht.
const questionCard = new Map<string, number>()
for (const c of chapters) {
  let card = 0
  for (const s of c.steps) if ('card' in s) card = s.card.nr; else if (card) questionCard.set(s.quiz, card)
}
export const questionFor = (q: Question, f: Filter) => cardFor(questionCard.get(q.id) ?? 0, f)
export const stepFor = (s: Step, f: Filter) => 'card' in s ? cardFor(s.card.nr, f) : cardFor(questionCard.get(s.quiz) ?? 0, f)
