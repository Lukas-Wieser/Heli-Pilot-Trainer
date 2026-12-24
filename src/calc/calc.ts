/** Umrechnungs- und Flugzeittrainer: Aufgaben, Faustformeln, Bewertung und Eingaben verstehen. */
export const kinds = {
  ftm: 'Fuß in Meter', mft: 'Meter in Fuß', fpmms: 'ft/min in m/s', msfpm: 'm/s in ft/min',
  nmkm: 'NM in km', kmnm: 'km in NM', time: 'Flugzeit',
} as const
export type Kind = keyof typeof kinds

export const modes: { name: string; kinds: Kind[] }[] = [
  { name: 'Gemischt', kinds: Object.keys(kinds) as Kind[] },
  { name: 'Höhe', kinds: ['ftm', 'mft'] },
  { name: 'Steigrate', kinds: ['fpmms', 'msfpm'] },
  { name: 'Strecke', kinds: ['nmkm', 'kmnm'] },
  { name: 'Flugzeit', kinds: ['time'] },
]

export interface Task { kind: Kind; question: string; value: number; unit: string; exact: number; rule: string; tolerance: number }

export const num = (x: number, digits = 0) => x.toLocaleString('de-AT', { maximumFractionDigits: digits })

/** Sekunden als "2 Minuten 34 Sekunden". */
export function duration(sec: number): string {
  const s = Math.round(sec)
  const part = (n: number, one: string, many: string) => n ? `${n} ${n === 1 ? one : many}` : ''
  if (s >= 3600) {
    const min = Math.round(s / 60)
    return [part(Math.floor(min / 60), 'Stunde', 'Stunden'), part(min % 60, 'Minute', 'Minuten')].filter(Boolean).join(' ')
  }
  return [part(Math.floor(s / 60), 'Minute', 'Minuten'), part(s % 60, 'Sekunde', 'Sekunden')].filter(Boolean).join(' ')
}

const int = (from: number, to: number, step: number, rnd: () => number) =>
  from + step * Math.floor(rnd() * (Math.round((to - from) / step) + 1))

/** Umrechnungen dürfen 5 % danebenliegen, Flugzeiten 10 % (mindestens 10 Sekunden). */
const conv = (kind: Kind, value: number, question: string, exact: number, unit: string, rule: string): Task =>
  ({ kind, value, question, exact, unit, rule, tolerance: exact * 0.05 })

export function flightTime(nm: number, kt: number): Task {
  const sec = nm / kt * 3600
  return {
    kind: 'time', value: nm, exact: sec, unit: 'Zeit', tolerance: Math.max(10, sec * 0.1),
    question: `Noch ${num(nm, 1)} ${nm === 1 ? 'nautische Meile' : 'nautische Meilen'} bis zum Ziel, ${kt} Knoten über Grund. Wie lange brauchst du?`,
    rule: `Minuten = Meilen mal 60 durch Knoten: ${num(nm, 1)} × 60 ÷ ${kt} = ${num(sec / 60, 1)} Minuten. ` +
      `Im Kopf: ${kt} Knoten sind ${num(kt / 60, 2)} nautische Meilen pro Minute.`,
  }
}

export function makeTask(kind: Kind, rnd: () => number = Math.random): Task {
  switch (kind) {
    case 'ftm': {
      const v = rnd() < 0.5 ? int(100, 2000, 100, rnd) : int(2000, 12000, 500, rnd)
      return conv(kind, v, `Wie viele Meter sind ${v} Fuß?`, v * 0.3048, 'm',
        `Fuß mal 3, dann durch 10: ${num(v * 0.3)} Meter.`)
    }
    case 'mft': {
      const v = rnd() < 0.5 ? int(50, 600, 50, rnd) : int(600, 3500, 100, rnd)
      return conv(kind, v, `Wie viele Fuß sind ${v} Meter?`, v / 0.3048, 'ft',
        `Meter mal 3, plus 10 Prozent: ${num(v * 3.3)} Fuß.`)
    }
    case 'fpmms': {
      const v = int(200, 2000, 100, rnd)
      return conv(kind, v, `Wie viele Meter pro Sekunde sind ${v} Fuß pro Minute?`, v * 0.00508, 'm/s',
        `Fuß pro Minute durch 200: ${num(v / 200, 1)} Meter pro Sekunde.`)
    }
    case 'msfpm': {
      const v = int(1, 10, 0.5, rnd)
      return conv(kind, v, `Wie viele Fuß pro Minute sind ${num(v, 1)} Meter pro Sekunde?`, v / 0.00508, 'ft/min',
        `Meter pro Sekunde mal 200: ${num(v * 200)} Fuß pro Minute.`)
    }
    case 'nmkm': {
      const v = rnd() < 0.6 ? int(2, 30, 1, rnd) : int(30, 250, 5, rnd)
      return conv(kind, v, `Wie viele Kilometer sind ${v} nautische Meilen?`, v * 1.852, 'km',
        `Meilen verdoppeln, minus 10 Prozent: ${num(v * 1.8, 1)} Kilometer.`)
    }
    case 'kmnm': {
      const v = rnd() < 0.6 ? int(5, 60, 5, rnd) : int(60, 450, 10, rnd)
      return conv(kind, v, `Wie viele nautische Meilen sind ${v} Kilometer?`, v / 1.852, 'NM',
        `Kilometer halbieren, plus 10 Prozent: ${num(v * 0.55, 1)} nautische Meilen.`)
    }
    case 'time':
      return rnd() < 0.7
        ? flightTime(int(1, 12, 0.5, rnd), int(60, 130, 5, rnd))
        : flightTime(int(15, 150, 5, rnd), int(60, 140, 10, rnd))
  }
}

export const isRight = (task: Task, value: number) => Math.abs(value - task.exact) <= task.tolerance + 1e-9

/** Letzte Ergebnisse je Aufgabenart. */
export type Log<K extends string> = Partial<Record<K, boolean[]>>
export type CalcLog = Log<Kind>
export const record = <K extends string>(log: Log<K>, kind: K, ok: boolean): Log<K> =>
  ({ ...log, [kind]: [...(log[kind] ?? []), ok].slice(-10) })

/** Aufgabenarten mit vielen Fehlern kommen öfter dran (bis zu vierfach). */
export function pickKind<K extends string>(from: K[], log: Log<K>, rnd: () => number = Math.random): K {
  const weight = from.map(k => { const r = log[k]; return r?.length ? 1 + 3 * r.filter(ok => !ok).length / r.length : 2 })
  let x = rnd() * weight.reduce((a, b) => a + b, 0)
  return from.find((_, i) => (x -= weight[i]) < 0) ?? from[from.length - 1]
}
