/**
 * Halbkreisflugregel für VFR in Österreich: Aufgaben und Regelwerk.
 * SERA.5005 (g) mit Anlage 3, AIP Austria ENR 1.2 und ENR 1.7 (Übergangshöhe 10 000 ft MSL).
 */
export const kinds = {
  level: 'Kurs → Höhe', half: 'Höhe → Kurs', variation: 'Missweisung', wind: 'Wind und Steuerkurs',
  lowest: 'Tiefste Reiseflughöhe', applies: 'Gilt die Regel?', setting: 'QNH oder Flugfläche', ifr: 'IFR zum Vergleich',
} as const
export type Kind = keyof typeof kinds

export const modes: { name: string; kinds: Kind[] }[] = [
  { name: 'Alles gemischt', kinds: Object.keys(kinds) as Kind[] },
  { name: 'Grundregel', kinds: ['level', 'half', 'ifr'] },
  { name: 'Welcher Kurs zählt', kinds: ['variation', 'wind'] },
  { name: 'Höhe und Gelände', kinds: ['lowest', 'applies', 'setting'] },
]

export const TRANSITION = 10000
export const RULE_ABOVE_GROUND = 3000

/** Alle Angaben in Grad bzw. Fuß. Kurse sind missweisend, außer trueCourse. */
export interface Scene { course?: number; trueCourse?: number; heading?: number; terrain?: number; level?: number; flown?: number }
/** options[0] ist die richtige Antwort, die Ansicht mischt. given = vor der Antwort sichtbar, solved = danach. */
export interface Task { kind: Kind; question: string; options: string[]; rule: string; given: Scene; solved: Scene }

export const norm360 = (deg: number) => ((deg % 360) + 360) % 360
export const isEast = (course: number) => norm360(course) < 180
/** Passt eine VFR-Reiseflughöhe (Fuß) zum missweisenden Kurs über Grund? */
export const fits = (course: number, ft: number) => ft >= 3500 && ft % 1000 === 500 && (Math.floor(ft / 1000) % 2 === 1) === isEast(course)
/** Tiefste Halbkreishöhe, die mehr als 3000 ft über dem Gelände liegt. */
export function lowest(course: number, terrain: number): number {
  let ft = isEast(course) ? 3500 : 4500
  while (ft <= terrain + RULE_ABOVE_GROUND) ft += 2000
  return ft
}

export const deg = (x: number) => `${String(norm360(x)).padStart(3, '0')}°`
export const feet = (ft: number) => `${ft >= 10000 ? `${Math.floor(ft / 1000)} ${String(ft % 1000).padStart(3, '0')}` : ft} ft`
/** Bis zur Übergangshöhe als Höhe über MSL, darüber als Flugfläche. */
export const levelName = (ft: number) => ft > TRANSITION ? `FL ${ft / 100}` : feet(ft)

type Rnd = () => number
const int = (from: number, to: number, step: number, rnd: Rnd) => from + step * Math.floor(rnd() * (Math.round((to - from) / step) + 1))
const one = <T,>(xs: T[], rnd: Rnd) => xs[Math.floor(rnd() * xs.length)]
const BORDER = [0, 179, 180, 359]
const course = (rnd: Rnd) => rnd() < 0.25 ? one(BORDER, rnd) : int(5, 355, 5, rnd)
const levelFor = (c: number, rnd: Rnd) => isEast(c) ? int(3500, 11500, 2000, rnd) : int(4500, 12500, 2000, rnd)

const why = (c: number) => isEast(c)
  ? `${deg(c)} liegt zwischen 000° und 179°, also ungerade Tausender plus 500: 3500, 5500, 7500, 9500 ft, dann FL 115.`
  : `${deg(c)} liegt zwischen 180° und 359°, also gerade Tausender plus 500: 4500, 6500, 8500 ft, dann FL 105.`
/** Falsche Antworten: falsche Hälfte und die beiden IFR-Stufen daneben. */
const levels = (ft: number) => [ft, ft + (ft < 12000 ? 1000 : -1000), ft - 500, ft + 500].map(levelName)

export function makeTask(kind: Kind, rnd: Rnd = Math.random): Task {
  switch (kind) {
    case 'level': {
      const c = course(rnd), ft = levelFor(c, rnd)
      return { kind, question: `Missweisender Kurs über Grund ${deg(c)}. Welche VFR-Reiseflughöhe passt?`, options: levels(ft), rule: why(c), given: { course: c }, solved: { course: c, level: ft } }
    }
    case 'ifr': {
      const c = course(rnd), ft = isEast(c) ? int(5000, 11000, 2000, rnd) : int(4000, 12000, 2000, rnd)
      return {
        kind, question: `Ein IFR-Flug hat den missweisenden Kurs über Grund ${deg(c)}. Welche Reiseflughöhe passt für IFR?`,
        options: [ft, ft + 1000, ft + 500, ft - 500].map(levelName), given: { course: c }, solved: { course: c, flown: ft },
        rule: `IFR fliegt volle Tausender: nach Osten ungerade, nach Westen gerade. ${deg(c)} liegt in der ${isEast(c) ? 'östlichen' : 'westlichen'} Hälfte, also ${isEast(c) ? '5000, 7000, 9000 ft, dann FL 110' : '4000, 6000, 8000, 10 000 ft, dann FL 120'}. Zum Vergleich: VFR liegt 500 ft daneben.`,
      }
    }
    case 'half': {
      const c = course(rnd), ft = levelFor(c, rnd)
      const wrong = new Set<number>()
      while (wrong.size < 3) { const w = course(rnd); if (isEast(w) !== isEast(c)) wrong.add(w) }
      return {
        kind, question: `Du fliegst VFR im Reiseflug auf ${levelName(ft)}. Zu welchem missweisenden Kurs über Grund passt das?`,
        options: [c, ...wrong].map(deg), given: { flown: ft }, solved: { course: c, level: ft },
        rule: `${levelName(ft)} ist ein ${isEast(c) ? 'ungerader' : 'gerader'} Tausender plus 500, also Kurse von ${isEast(c) ? '000° bis 179°' : '180° bis 359°'}.`,
      }
    }
    case 'variation': {
      const v = int(4, 6, 1, rnd)
      // Meist knapp an der Grenze, wo die Missweisung die Hälfte wechselt
      const tc = rnd() < 0.7 ? norm360(one([0, 180], rnd) + int(-4, 7, 1, rnd)) : int(10, 350, 5, rnd)
      const c = norm360(tc - v), ft = levelFor(c, rnd)
      return {
        kind, question: `Rechtweisender Kurs über Grund ${deg(tc)}, Missweisung ${v}° Ost. Welche VFR-Reiseflughöhe passt?`, options: levels(ft),
        given: { trueCourse: tc }, solved: { trueCourse: tc, course: c, level: ft },
        rule: `Es zählt der missweisende Kurs. Östliche Missweisung abziehen: ${deg(tc)} minus ${v}° ist ${deg(c)}. ${why(c)}`,
      }
    }
    case 'wind': {
      const border = one([0, 180], rnd), side = one([-1, 1], rnd)
      const c = norm360(border + (side < 0 ? -int(2, 8, 1, rnd) : int(1, 8, 1, rnd)))
      const h = norm360(border - side * int(3, 9, 1, rnd)), ft = levelFor(c, rnd)
      return {
        kind, question: `Du steuerst wegen des Winds missweisend ${deg(h)}, dein missweisender Kurs über Grund ist ${deg(c)}. Welche VFR-Reiseflughöhe passt?`, options: levels(ft),
        given: { course: c, heading: h }, solved: { course: c, heading: h, level: ft },
        rule: `Der Kurs über Grund zählt, nicht der Steuerkurs. ${why(c)}`,
      }
    }
    case 'lowest': {
      const c = course(rnd)
      let terrain = int(700, 5400, 100, rnd)
      if (terrain % 1000 === 500) terrain -= 100 // genau 3000 ft über Grund wäre ein Grenzfall
      const ft = lowest(c, terrain)
      return {
        kind, question: `Höchstes Gelände auf der Strecke ${feet(terrain)} MSL, missweisender Kurs über Grund ${deg(c)}. Was ist die tiefste Halbkreishöhe mehr als 3000 ft über Grund?`,
        options: [ft, ft - 1000, ft + 1000, ft - 2000].map(levelName),
        given: { course: c, terrain }, solved: { course: c, terrain, level: ft },
        rule: `${feet(terrain)} plus 3000 ft sind ${feet(terrain + 3000)}. Die nächste passende Stufe darüber ist ${levelName(ft)}. ${why(c)}`,
      }
    }
    case 'applies': {
      const terrain = int(600, 4000, 100, rnd), over = one([1500, 2000, 2500, 2800, 3200, 3500, 4000], rnd)
      const yes = over > RULE_ABOVE_GROUND, ft = terrain + over
      const [ja, nein] = ['Ja, sie gilt', 'Nein, noch nicht']
      return {
        kind, question: `Du fliegst VFR im Reiseflug in ${feet(ft)} MSL, das Gelände unter dir liegt auf ${feet(terrain)}. Gilt die Halbkreisflugregel?`,
        options: yes ? [ja, nein] : [nein, ja], given: { terrain, flown: ft }, solved: { terrain, flown: ft },
        rule: `${feet(ft)} minus ${feet(terrain)} sind ${over} ft über Grund. Die Regel gilt ${yes ? '' : 'erst '}bei mehr als 3000 ft über Grund oder Wasser.`,
      }
    }
    case 'setting': {
      const ft = rnd() < 0.5 ? int(5500, 9500, 1000, rnd) : int(10500, 12500, 1000, rnd)
      const high = ft > TRANSITION
      const a = [`Als ${feet(ft)} mit QNH`, `Als FL ${ft / 100} mit 1013 hPa`]
      const b = [`Als ${feet(ft)} mit 1013 hPa`, `Als FL ${ft / 100} mit QNH`]
      return {
        kind, question: `Du wählst im Reiseflug die Halbkreisstufe ${feet(ft).replace(' ft', '')}. Wie fliegst du sie in Österreich?`,
        options: [...(high ? a.reverse() : a), ...b], given: { flown: ft }, solved: { level: ft },
        rule: `Die Übergangshöhe ist 10 000 ft MSL. ${high ? 'Darüber stellst du 1013 hPa ein und fliegst Flugflächen.' : 'Darunter fliegst du Höhen über dem Meer mit dem QNH.'}`,
      }
    }
  }
}
