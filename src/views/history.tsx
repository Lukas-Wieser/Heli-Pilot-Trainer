import { useEffect, useState } from 'react'

// Beantwortete Aufgaben je Trainer, solange die App offen ist
const cache = new Map<string, unknown[]>()

/** Was beim letzten Besuch beantwortet wurde; beim Verlassen merkt sich der Trainer den neuen Stand. */
export function usePast<E>(key: string, entries: E[], answered: (e: E, n: number) => boolean): void {
  useEffect(() => { cache.set(key, entries.filter(answered)) })
}
export const past = <E,>(key: string) => (cache.get(key) ?? []) as E[]

/** Verlauf eines Trainers: zurück zu früheren Aufgaben, samt gegebener Antwort.
 *  Beim erneuten Öffnen steht eine neue Aufgabe vorn, die früheren liegen hinter „Zurück“. */
export function useHistory<E>(key: string, first: () => E, answered: (e: E) => boolean) {
  const [h, setH] = useState(() => {
    const old = past<E>(key)
    return { list: [...old, first()], i: old.length }
  })
  usePast(key, h.list, answered)
  const patched = (p?: Partial<E>) => p ? h.list.map((e, n) => n === h.i ? { ...e, ...p } : e) : h.list
  return {
    entry: h.list[h.i],
    i: h.i,
    patch: (p: Partial<E>) => setH({ ...h, list: patched(p) }),
    back: () => setH({ ...h, i: Math.max(0, h.i - 1) }),
    /** Zur nächsten Aufgabe im Verlauf; am Ende wird eine neue erzeugt. */
    forward: (make: () => E, p?: Partial<E>) => {
      const list = patched(p)
      setH({ list: h.i < list.length - 1 ? list : [...list, make()], i: h.i + 1 })
    },
    reset: (e: E) => setH({ list: [e], i: 0 }),
  }
}

export function Nav({ first, done, focus, label = 'Weiter', back, forward }: {
  first: boolean; done: boolean; focus?: boolean; label?: string; back: () => void; forward: () => void
}) {
  return (
    <div className="row spread">
      <button disabled={first} onClick={back}>Zurück</button>
      <button key={String(done)} className={done ? 'primary' : ''} autoFocus={focus && done} onClick={forward}>{label}</button>
    </div>
  )
}
