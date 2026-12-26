import { useState } from 'react'

const PREFIX = 'pilot-trainer:auswahl:'

/** Auswahl eines Trainers (Modus, Thema, Fach), bleibt auf diesem Gerät gespeichert.
 *  Ein gespeicherter Wert, den es nicht mehr gibt, wird verworfen. */
export function useStored<T extends string | number>(key: string, initial: T, allowed: readonly T[]): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(() => {
    try {
      const v = JSON.parse(localStorage.getItem(PREFIX + key) ?? 'null')
      return allowed.includes(v) ? v : initial
    } catch { return initial }
  })
  const store = (v: T) => {
    setValue(v)
    try { localStorage.setItem(PREFIX + key, JSON.stringify(v)) } catch { /* ohne Speicher gilt die Wahl bis zum Neuladen */ }
  }
  return [value, store]
}
