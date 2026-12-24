/** Q-Gruppen-Trainer: Peilungen umrechnen und Codes zuordnen. Variation: Ost positiv, West negativ. */
export const bearings = {
  QDM: 'missweisend zur Station', QDR: 'missweisend von der Station',
  QUJ: 'rechtweisend zur Station', QTE: 'rechtweisend von der Station',
} as const
export type Bearing = keyof typeof bearings

export const norm360 = (x: number) => ((Math.round(x) % 360) + 360) % 360
/** Dreistellig wie im Sprechfunk; Nord ist 360. */
export const deg = (x: number) => `${String(norm360(x) || 360).padStart(3, '0')}°`
export const varText = (v: number) => v === 0 ? '0°' : `${Math.abs(v)}° ${v > 0 ? 'East' : 'West'}`

const magnetic = (b: Bearing) => b === 'QDM' || b === 'QDR'
const toStation = (b: Bearing) => b === 'QDM' || b === 'QUJ'

export function convert(value: number, from: Bearing, to: Bearing, variation: number): number {
  const north = magnetic(from) === magnetic(to) ? 0 : magnetic(from) ? variation : -variation
  return norm360(value + north + (toStation(from) === toStation(to) ? 0 : 180))
}

export interface BearingTask { kind: string; from: Bearing; to: Bearing; value: number; variation: number; exact: number; question: string; rule: string }

const names = Object.keys(bearings) as Bearing[]
/** Alle Paare aus gegebener und gesuchter Peilung. */
export const pairs = names.flatMap(from => names.filter(to => to !== from).map(to => `${from}-${to}`))

export function bearingTask(kind: string, rnd: () => number = Math.random): BearingTask {
  const [from, to] = kind.split('-') as Bearing[]
  const int = (n: number) => Math.floor(rnd() * n)
  const value = norm360(int(72) * 5) || 360
  const north = magnetic(from) !== magnetic(to)
  const variation = north ? (1 + int(15)) * (rnd() < 0.5 ? 1 : -1) : 0
  const exact = convert(value, from, to, variation)

  const steps: string[] = []
  let x = value
  if (north) {
    const next = norm360(x + (magnetic(from) ? variation : -variation))
    const plus = magnetic(from) === variation > 0
    steps.push(`${magnetic(from) ? 'missweisend → rechtweisend' : 'rechtweisend → missweisend'}: ${deg(x)} ${plus ? '+' : '−'} ${Math.abs(variation)}° = ${deg(next)}`)
    x = next
  }
  if (toStation(from) !== toStation(to)) steps.push(`Gegenrichtung: ${deg(x)} ${x < 180 ? '+' : '−'} 180° = ${deg(exact)}`)

  return {
    kind, from, to, value, variation, exact,
    question: `${from} ${deg(value)}${north ? `, Variation ${varText(variation)}` : ''}. Wie groß ist ${to}?`,
    rule: `${to} ist ${bearings[to]}. ${steps.join('. ')}.`,
  }
}

/** Die QDR (Position von der Station) und Variation zu einer Aufgabe, für die Grafik. */
export const position = (t: BearingTask) => ({ qdr: convert(t.value, t.from, 'QDR', t.variation), variation: t.variation })

export interface CodeItem { id: string; code: string; meaning: string; group: 'bearing' | 'altimeter' | 'other'; note: string }
export const codes: CodeItem[] = [
  { id: 'qg-QDM', code: 'QDM', group: 'bearing', meaning: 'Missweisender Kurs zur Station (bei Windstille)', note: 'Den Kurs fliegst du, um zur Station zu kommen.' },
  { id: 'qg-QDR', code: 'QDR', group: 'bearing', meaning: 'Missweisende Peilung von der Station', note: 'Entspricht dem VOR-Radial, auf dem du bist.' },
  { id: 'qg-QUJ', code: 'QUJ', group: 'bearing', meaning: 'Rechtweisender Kurs zur Station', note: 'Das rechtweisende Gegenstück zum QDM.' },
  { id: 'qg-QTE', code: 'QTE', group: 'bearing', meaning: 'Rechtweisende Peilung von der Station', note: 'Passt direkt zur Karte, denn die ist rechtweisend.' },
  { id: 'qg-QTF', code: 'QTF', group: 'other', meaning: 'Standort aus der Kreuzpeilung mehrerer Peilstationen', note: 'Du bekommst deine Position statt nur einer Richtung.' },
  { id: 'qg-QGH', code: 'QGH', group: 'other', meaning: 'Anflugverfahren durch die Wolken mit Hilfe von Peilungen', note: 'Die Bodenstelle führt dich anhand der Peilungen im Sinkflug.' },
  { id: 'qg-QNH', code: 'QNH', group: 'altimeter', meaning: 'Höhenmessereinstellung: Anzeige ist die Höhe über MSL', note: 'Am Boden liest du die Platzhöhe ab.' },
  { id: 'qg-QFE', code: 'QFE', group: 'altimeter', meaning: 'Luftdruck am Platz: Anzeige ist die Höhe über dem Platz', note: 'Am Boden zeigt der Höhenmesser null.' },
  { id: 'qg-QNE', code: 'QNE', group: 'altimeter', meaning: 'Standardeinstellung 1013,25 hPa: Anzeige für Flugflächen', note: 'Die Anzeige ist die Druckhöhe.' },
  { id: 'qg-QFF', code: 'QFF', group: 'altimeter', meaning: 'Mit der tatsächlichen Temperatur auf MSL reduzierter Druck (Wetterkarte)', note: 'Nicht für den Höhenmesser.' },
]

export interface CodeTask { item: CodeItem; reverse: boolean; question: string; options: string[]; right: string }

/** Vier Antworten, möglichst aus derselben Gruppe. reverse: Bedeutung gegeben, Code gesucht. */
export function codeTask(item: CodeItem, reverse: boolean, mix: <T>(xs: T[]) => T[]): CodeTask {
  const others = mix(codes.filter(c => c !== item))
  const wrong = [...others.filter(c => c.group === item.group), ...others.filter(c => c.group !== item.group)].slice(0, 3)
  const show = (c: CodeItem) => reverse ? c.code : c.meaning
  return {
    item, reverse, right: show(item), options: mix([item, ...wrong]).map(show),
    question: reverse ? `Welche Q-Gruppe ist das: ${item.meaning}?` : `Was bedeutet ${item.code}?`,
  }
}
