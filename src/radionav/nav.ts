/**
 * VOR/NDB-Simulator: Geometrie und Anzeigen. Alle Richtungen sind missweisend (Variation 0),
 * Position in NM relativ zur Station (x nach Osten, y nach Norden).
 */
export type Station = 'VOR' | 'NDB'
export interface Pos { x: number; y: number }
export interface Flight extends Pos { hdg: number }
export interface Wind { from: number; kt: number }

export const TAS = 90
/** Standardkurve in °/s. */
export const TURN_RATE = 3
/** Vollausschlag des CDI je Seite; fünf Punkte zu je 2°. */
export const FULL = 10

export const wrap = (a: number) => ((a % 360) + 360) % 360
/** Kleinster Winkel von b nach a, −180 bis 180; positiv = im Uhrzeigersinn. */
export const diff = (a: number, b: number) => wrap(a - b + 180) - 180
export const three = (a: number) => String(Math.round(wrap(a)) % 360 || 360).padStart(3, '0')

const rad = (a: number) => a * Math.PI / 180
export const dist = (p: Pos) => Math.hypot(p.x, p.y)
/** Richtung von der Station zum Luftfahrzeug (Radial bzw. QDR). */
export const radial = (p: Pos) => wrap(Math.atan2(p.x, p.y) * 180 / Math.PI)
export const qdm = (p: Pos) => wrap(radial(p) + 180)
export const relative = (f: Flight) => wrap(qdm(f) - f.hdg)
export const at = (r: number, d: number): Pos => ({ x: d * Math.sin(rad(r)), y: d * Math.cos(rad(r)) })

export interface Cdi { flag: 'TO' | 'FROM' | 'OFF'; /** Nadel in Grad, positiv = nach rechts */ needle: number }
export function cdi(p: Pos, obs: number): Cdi {
  const a = diff(radial(p), obs)
  const clamp = (x: number) => Math.max(-FULL, Math.min(FULL, x))
  // Verwirrungskegel über der Station
  if (dist(p) < 0.25) return { flag: 'OFF', needle: 0 }
  if (Math.abs(a) < 82) return { flag: 'FROM', needle: clamp(-a) }
  if (Math.abs(a) > 98) return { flag: 'TO', needle: clamp(diff(radial(p), obs + 180)) }
  return { flag: 'OFF', needle: a > 0 ? -FULL : FULL }
}

/** Geschwindigkeit über Grund in kt (Ost- und Nordanteil). */
export function ground(hdg: number, wind: Wind): Pos {
  const air = at(hdg, TAS), w = at(wind.from, wind.kt)
  return { x: air.x - w.x, y: air.y - w.y }
}
export const track = (hdg: number, wind: Wind) => radial(ground(hdg, wind))

/** Fliegt `sec` Sekunden und dreht dabei auf den gewählten Kurs. */
export function step(f: Flight, bug: number, wind: Wind, sec: number): Flight {
  const turn = Math.max(-TURN_RATE * sec, Math.min(TURN_RATE * sec, diff(bug, f.hdg)))
  const hdg = wrap(f.hdg + turn)
  const v = ground(hdg, wind)
  return { x: f.x + v.x * sec / 3600, y: f.y + v.y * sec / 3600, hdg }
}

// ---- Aufgaben ----

export interface Intercept { radial: number; inbound: boolean }
export const course = (t: Intercept) => wrap(t.radial + (t.inbound ? 180 : 0))
/** Auf dem Radial, mit passendem Kurs über Grund und nicht direkt über der Station. */
export const established = (f: Flight, wind: Wind, t: Intercept) =>
  dist(f) > 0.5 && Math.abs(diff(radial(f), t.radial)) <= 2.5 && Math.abs(diff(track(f.hdg, wind), course(t))) <= 10

const int = (n: number, rnd: () => number) => Math.floor(rnd() * n)

export function interceptTask(rnd: () => number = Math.random): { task: Intercept; start: Flight } {
  const target = int(36, rnd) * 10
  const inbound = rnd() < 0.6
  // So nah am Radial, dass man es mit 30 bis 45° noch vor der Station erreicht
  const off = (15 + int(21, rnd)) * (rnd() < 0.5 ? -1 : 1)
  const start = { ...at(target + off, inbound ? 8 + 3 * rnd() : 4 + 2 * rnd()), hdg: int(36, rnd) * 10 }
  return { task: { radial: target, inbound }, start }
}

export interface Fix { station: Station; flight: Flight; obs: number; answer: string; options: string[]; explain: string }

/** Standortaufgabe: VOR-Radial mit dem OBS bestimmen bzw. QDM aus Steuerkurs und Seitenpeilung rechnen. */
export function fixTask(station: Station, rnd: () => number = Math.random): Fix {
  const r = int(36, rnd) * 10
  const hdg = int(36, rnd) * 10
  const flight = { ...at(r, 4 + 6 * rnd()), hdg }
  const rb = wrap(r + 180 - hdg)
  const right = station === 'VOR' ? r : wrap(r + 180)
  const wrong = station === 'VOR' ? [r + 180, r + 90, r - 90] : [right + 180, hdg - rb, rb, right + 90, right - 90]
  const options = [three(right)]
  for (const w of wrong) if (options.length < 4 && !options.includes(three(w))) options.push(three(w))
  options.sort()
  const explain = station === 'VOR'
    ? `Drehe den OBS, bis die Nadel in der Mitte steht und FROM erscheint: Dann zeigt der OBS dein Radial, hier ${three(r)}. Der Steuerkurs spielt beim VOR keine Rolle.`
    : `QDM = Steuerkurs + Seitenpeilung: ${three(hdg)} + ${Math.round(rb)} = ${Math.round(hdg + rb)}${hdg + rb >= 360 ? `, minus 360 = ${three(right)}` : ''}.`
  return { station, flight, obs: int(36, rnd) * 10, answer: three(right), options, explain }
}
