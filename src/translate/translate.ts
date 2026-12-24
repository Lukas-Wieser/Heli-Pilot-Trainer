/** Übersetzungstexte der Flugfunkprüfung (Englisch → Deutsch). */
import { learned, pick, State, unlearned } from '../store'

export interface Pair { en: string; de: string; /** Abweichung vom Skript */ note?: string }
export interface Source { level: 'EFZ' | 'AFZ'; n: number; title?: { en: string; de: string }; pairs: Pair[] }
export interface Unit { id: string; text: Source; pairs: Pair[]; ids: string[]; /** Satznummer ab 1; fehlt beim ganzen Text */ sentence?: number }

// Die Texte stammen aus einem fremden Skript. Fehlt die Datei (etwa in einer veröffentlichten Fassung),
// entfällt der Trainer, alles andere baut weiter.
const files = import.meta.glob('../content/uebersetzungen.json', { eager: true, import: 'default' }) as Record<string, { texts: Source[] }>
export const texts: Source[] = Object.values(files)[0]?.texts ?? []

export const name = (t: Source) => `${t.level} ${t.n}`
const sentenceId = (t: Source, i: number) => `ue-${t.level.toLowerCase()}${t.n}-${i + 1}`

export const sentences = (t: Source): Unit[] => t.pairs.map((p, i) =>
  ({ id: sentenceId(t, i), text: t, pairs: [p], ids: [sentenceId(t, i)], sentence: i + 1 }))
export const whole = (t: Source): Unit => ({ id: `ue-${t.level.toLowerCase()}${t.n}`, text: t, pairs: t.pairs, ids: t.pairs.map((_, i) => sentenceId(t, i)) })

/** Auswahl: 'all', 'EFZ', 'AFZ' oder ein einzelner Text wie 'EFZ 3'. */
export const scoped = (scope: string) => texts.filter(t => scope === 'all' || t.level === scope || name(t) === scope)

export const known = (u: Unit, s: State) => u.ids.every(id => learned(s, id))

/** Nächste Aufgabe. Ein einzelner Text läuft satzweise der Reihe nach, sonst wird gewählt (Fälliges zuerst). Gelerntes bleibt weg. */
export function next(scope: string, full: boolean, state: State, previous?: Unit): Unit {
  const pool = scoped(scope)
  const units = full ? pool.map(whole) : pool.flatMap(sentences)
  const open = units.filter(u => !known(u, state))
  const rest = open.length ? open : units
  if (!full && pool.length === 1) {
    const at = previous ? units.findIndex(u => u.id === previous.id) : -1
    return rest.find(u => units.indexOf(u) > at) ?? rest[0]
  }
  const others = rest.length > 1 ? rest.filter(u => u.id !== previous?.id) : rest
  // ein Text gilt als so weit wie sein schwächster Satz
  const weakest = (u: Unit) => u.ids.reduce((a, b) => (state.progress[b]?.box ?? -1) < (state.progress[a]?.box ?? -1) ? b : a)
  const [chosen] = pick(unlearned(others.map(u => ({ id: weakest(u), u })), state), state, 1)
  return chosen.u
}
