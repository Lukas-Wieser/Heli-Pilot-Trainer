/** Führt die Lernstände zweier Geräte zusammen, ohne dass eines das andere überschreibt. */
import type { ExamResult, Progress, State } from '../store'

const LOGS = ['calc', 'semi', 'qlog', 'pattern'] as const
type Entries<T> = Record<string, T>
type Logs = Entries<boolean[] | undefined>

/** Merkt sich, wann sich ein Trainer-Verlauf geändert hat (die Verläufe selbst haben keine Zeit). */
export function stamp(prev: State, next: State, now: number): State {
  let logAt = next.logAt
  for (const name of LOGS) {
    const before = (prev[name] ?? {}) as Logs
    for (const [key, log] of Object.entries((next[name] ?? {}) as Logs))
      if (log !== before[key]) logAt = { ...logAt, [`${name}:${key}`]: now }
  }
  return logAt === next.logAt ? next : { ...next, logAt }
}

/** Importierter Stand: ersetzt auch auf den anderen Geräten alles Bisherige. */
export function replaced(s: State, now: number): State {
  const at = now + 1
  const all = <T, U>(o: Entries<T> | undefined, f: (x: T) => U) => Object.fromEntries(Object.entries(o ?? {}).map(([k, v]) => [k, f(v)]))
  return {
    ...s, reset: now,
    progress: all(s.progress, p => ({ ...p, at })),
    exams: s.exams.map(e => ({ ...e, date: Math.max(e.date, at) })),
    done: all(s.done, () => at),
    seen: all(s.seen, () => at),
    logAt: Object.fromEntries(LOGS.flatMap(n => Object.keys(s[n] ?? {}).map(k => [`${n}:${k}`, at]))),
  }
}

/** Alles weglassen, was vor dem letzten Zurücksetzen entstanden ist. */
function since(s: State, reset: number): State {
  if ((s.reset ?? 0) >= reset) return s
  const keep = <T>(o: Entries<T> | undefined, at: (v: T, k: string) => number) =>
    Object.fromEntries(Object.entries(o ?? {}).filter(([k, v]) => at(v, k) > reset))
  const log = (name: string) => keep((s[name as keyof State] ?? {}) as Logs, (_, k) => s.logAt?.[`${name}:${k}`] ?? 0)
  return {
    reset,
    progress: keep(s.progress, p => p.at ?? 0),
    exams: s.exams.filter(e => e.date > reset),
    done: keep(s.done, t => t),
    seen: keep(s.seen, t => t),
    calc: log('calc'), semi: log('semi'), qlog: log('qlog'), pattern: log('pattern') as State['pattern'],
    logAt: keep(s.logAt, t => t),
  }
}

const latest = (x: number, y: number) => Math.max(x, y)

function union<T>(a: Entries<T> = {}, b: Entries<T> = {}, pick: (x: T, y: T, key: string) => T): Entries<T> {
  const out = { ...a }
  for (const [k, v] of Object.entries(b)) out[k] = k in out ? pick(out[k], v, k) : v
  return out
}

// Ältere Stände haben keine Zeit je Karte: dann gewinnt die öfter beantwortete.
function newer(x: Progress, y: Progress): Progress {
  const d = (x.at ?? 0) - (y.at ?? 0) || (x.right + x.wrong) - (y.right + y.wrong) || x.due - y.due
  return d >= 0 ? x : y
}

export function merge(local: State, remote: State): State {
  const reset = Math.max(local.reset ?? 0, remote.reset ?? 0)
  const a = since(local, reset), b = since(remote, reset)
  const logAt = union(a.logAt, b.logAt, latest)
  const log = (name: typeof LOGS[number]) => union((a[name] ?? {}) as Logs, (b[name] ?? {}) as Logs, (x, y, k) => {
    const d = (a.logAt?.[`${name}:${k}`] ?? 0) - (b.logAt?.[`${name}:${k}`] ?? 0) || (x?.length ?? 0) - (y?.length ?? 0)
    return d >= 0 ? x : y
  })
  const exams = new Map<string, ExamResult>([...a.exams, ...b.exams].map(e => [`${e.date}:${e.subject}`, e]))
  return {
    ...(reset ? { reset } : {}),
    progress: union(a.progress, b.progress, newer),
    exams: [...exams.values()].sort((x, y) => x.date - y.date),
    done: union(a.done, b.done, latest),
    seen: union(a.seen, b.seen, latest),
    calc: log('calc'), semi: log('semi'), qlog: log('qlog'), pattern: log('pattern') as State['pattern'],
    logAt,
  }
}

/** Vergleich unabhängig von Schlüsselreihenfolge und fehlenden leeren Feldern. */
export function same(a: State, b: State): boolean {
  const norm = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(norm)
    if (!v || typeof v !== 'object') return v
    const entries = Object.entries(v).sort(([x], [y]) => x < y ? -1 : 1).map(([k, x]) => [k, norm(x)] as const)
      .filter(([, x]) => x !== undefined && !(x && typeof x === 'object' && !Array.isArray(x) && !Object.keys(x).length))
    return Object.fromEntries(entries)
  }
  return JSON.stringify(norm(a)) === JSON.stringify(norm(b))
}
