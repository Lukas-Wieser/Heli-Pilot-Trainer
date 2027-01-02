/** Wie viel vorberechnet sein muss, damit ohne Lücken gelesen werden kann. */

export interface Ahead {
  /** Sekunden, die schon fertig berechnet und noch nicht gespielt sind. */
  ready: number
  /** Rechenzeit je Sekunde Sprache auf diesem Gerät. */
  factor: number
  /** Die noch offenen Sätze: geschätzte Dauer, und ob sie schon fertig im Speicher liegen. */
  rest: { seconds: number; cached: boolean }[]
}

const MARGIN = 1.15 // Schätzfehler

/** Ist jeder offene Satz fertig, bevor er dran ist, wenn jetzt gestartet wird? */
export function enough({ ready, factor, rest }: Ahead): boolean {
  let computing = 0, playable = ready
  for (const { seconds, cached } of rest) {
    if (!cached) computing += seconds * factor * MARGIN
    if (computing > playable) return false
    playable += seconds
  }
  return true
}
