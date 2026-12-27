import type { CalcLog, Log } from './calc/calc'
import type { Kind as SemiKind } from './calc/semi'
import type { Question, Step } from './types'

export interface Progress { box: number; due: number; right: number; wrong: number; at?: number }
export interface ExamResult { date: number; subject: string; score: number; total: number }
export interface State { progress: Record<string, Progress>; exams: ExamResult[]; done: Record<string, number>; calc: CalcLog; semi?: Log<SemiKind>; pattern?: Record<string, boolean[]>; qlog?: Log<string>; radionav?: Log<string>; reset?: number; logAt?: Record<string, number> }

const KEY = 'pilot-trainer:v1'
export const empty = (): State => ({ progress: {}, exams: [], done: {}, calc: {} })

export function load(): State {
  try { return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) ?? '{}') } }
  catch { return empty() }
}
export function save(s: State) { localStorage.setItem(KEY, JSON.stringify(s)) }

/** Leitner: Wartezeit in Tagen je Box (0 = sofort wieder). */
const DAYS = [0, 1, 3, 7, 16, 35]

export function answer(s: State, id: string, ok: boolean, now = Date.now()): State {
  const p = s.progress[id] ?? { box: 0, due: 0, right: 0, wrong: 0 }
  const box = ok ? Math.min(p.box + 1, DAYS.length - 1) : 0
  return {
    ...s,
    progress: { ...s.progress, [id]: {
      box, due: now + DAYS[box] * 86_400_000, at: now,
      right: p.right + (ok ? 1 : 0), wrong: p.wrong + (ok ? 0 : 1),
    } },
  }
}

export function shuffle<T>(xs: T[]): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Fällige Fragen zuerst, dann neue, dann der Rest (niedrige Box zuerst). */
export function pick<T extends { id: string }>(items: T[], s: State, n: number, now = Date.now()): T[] {
  const rank = (x: T) => {
    const p = s.progress[x.id]
    if (!p) return 1
    return p.due <= now ? 0 : 2 + p.box
  }
  return shuffle(items).sort((a, b) => rank(a) - rank(b)).slice(0, n)
}

/** Gelernt = zuletzt richtig beantwortet bzw. gewusst. */
export const learned = (s: State, id: string) => (s.progress[id]?.box ?? 0) > 0

/** Eine Lernkarte ist erst gelernt, wenn ihre Fragen (zuletzt) richtig beantwortet sind. Zugehörig sind die Fragen,
 *  die ihr im Kapitel folgen; stehen mehrere Karten davor, teilen sie sich diese. */
export function cardLearned(s: State, steps: Step[], title: string): boolean {
  let i = steps.findIndex(x => 'card' in x && x.card.title === title)
  if (i < 0) return false
  while (i < steps.length && 'card' in steps[i]) i++
  let n = 0
  for (; i < steps.length; i++, n++) {
    const x = steps[i]
    if (!('quiz' in x)) break
    if (!learned(s, x.quiz)) return false
  }
  return n > 0
}

/** Für neue Aufgaben: Gelerntes weglassen; ist alles gelernt, kommt wieder alles dran. */
export function unlearned<T extends { id: string }>(items: T[], s: State): T[] {
  const rest = items.filter(x => !learned(s, x.id))
  return rest.length ? rest : items
}

/** Anteil "sitzt" (ab Box 3) in Prozent. */
export function mastery(items: { id: string }[], s: State): number {
  if (!items.length) return 0
  return Math.round(100 * items.filter(q => (s.progress[q.id]?.box ?? 0) >= 3).length / items.length)
}

export type Shuffled = Question & { options: string[] }
export const withOptions = (q: Question): Shuffled => ({ ...q, options: shuffle(q.a) })

/** Schwäche = schon falsch beantwortet und noch nicht wieder sicher (Box < 3). Höher = schwächer. */
export function weakness(p?: Progress): number {
  if (!p || p.wrong === 0 || p.box >= 3) return 0
  return (p.wrong / (p.right + p.wrong)) * (1 + Math.min(p.wrong, 5)) / (1 + p.box)
}

export function weakest<T extends { id: string }>(items: T[], s: State): T[] {
  return items.filter(x => weakness(s.progress[x.id]) > 0)
    .sort((a, b) => weakness(s.progress[b.id]) - weakness(s.progress[a.id]))
}
