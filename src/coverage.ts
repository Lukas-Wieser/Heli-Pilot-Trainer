// Abdeckung des Prüfungsstoffs je Lizenz. Daten: content/abdeckung.json (siehe docs/abdeckung.md).
import data from './content/abdeckung.json'
import { chapters } from './data'
import type { Question, Step } from './types'

export const coverage = data.subjects
export const licences = ['PPL', 'CPL', 'ATPL'] as const
export type Licence = typeof licences[number]
/** 'CPL-PPL': nur Stoff, den CPL(H) zusätzlich zu PPL(H) bringt. */
export const filters = ['all', 'PPL', 'CPL', 'CPL-PPL', 'ATPL'] as const
export type Filter = typeof filters[number]
export const filterName = (f: Filter) => f === 'all' ? 'Alle' : f === 'CPL-PPL' ? 'CPL ohne PPL' : `${f}(H)`
/** r: eine Ziffer je Prüfpunkt (0 offen, 1 teilweise, 2 abgedeckt), rc: dasselbe für CPL, wenn abweichend. */
export interface Topic { t: string; k: number[]; r: string; rc?: string; atpl?: number; cpl?: number; c?: string; g?: string }

/** Anzeige je Thema: offen, angerissen, teilweise, gut. */
export const levels = [['○', 'offen'], ['◔', 'angerissen'], ['◑', 'teilweise'], ['●', 'gut']] as const

export type Subject = typeof coverage[number]
/** Themen eines Fachs, die zur Lizenz gehören. */
export const topicsOf = (s: Subject, l: Licence): Topic[] => l === 'PPL' ? s.ppl : s.topics.filter(t => t[l === 'CPL' ? 'cpl' : 'atpl'] > 0)
/** Bewertungen der Prüfpunkte, die zur Lizenz gehören: Lernziele (CPL, ATPL) bzw. Syllabuszeilen (PPL). */
const ratings = (t: Topic, l: Licence) => l === 'CPL' ? t.rc ?? t.r : t.r
const points = (r: string) => [...r].reduce((sum, x) => sum + Number(x), 0)
/** Stufe eines Themas: 0 offen, 1 unter 40 %, 2 unter 80 %, sonst 3. */
export function level(t: Topic, l: Licence) {
  const r = ratings(t, l), share = points(r) / (2 * r.length)
  return share === 0 ? 0 : share < 0.4 ? 1 : share < 0.8 ? 2 : 3
}
/** Jeder Prüfpunkt zählt gleich viel, für alle drei Lizenzen. */
export function percent(subjects: Subject[], l: Licence) {
  const r = subjects.flatMap(s => topicsOf(s, l)).map(t => ratings(t, l)).join('')
  return r ? Math.round(50 * points(r) / r.length) : 0
}

const byCard = new Map<number, Set<Licence>>()
for (const s of coverage) for (const l of licences) for (const t of topicsOf(s, l)) for (const nr of t.k) byCard.set(nr, (byCard.get(nr) ?? new Set()).add(l))
/** Für welche Prüfungen die Karte Stoff liefert. */
export const licencesOf = (nr: number) => licences.filter(l => byCard.get(nr)?.has(l))
export function cardFor(nr: number, f: Filter) {
  const own = byCard.get(nr)
  if (f === 'CPL-PPL') return !!own && own.has('CPL') && !own.has('PPL')
  return f === 'all' || !own || own.has(f)
}

// Eine Frage gehört zu der Karte, nach der sie im Kapitel steht.
const questionCard = new Map<string, number>()
for (const c of chapters) {
  let card = 0
  for (const s of c.steps) if ('card' in s) card = s.card.nr; else if (card) questionCard.set(s.quiz, card)
}
export const questionFor = (q: Question, f: Filter) => cardFor(questionCard.get(q.id) ?? 0, f)
export const stepFor = (s: Step, f: Filter) => 'card' in s ? cardFor(s.card.nr, f) : cardFor(questionCard.get(s.quiz) ?? 0, f)
