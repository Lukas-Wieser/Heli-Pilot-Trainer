import { shuffle } from '../store'
import { entries, EntryCase, EntryPath } from './entry'
import { Field, fields, lowi } from './fields'

export const legs = ['Abflug', 'Querabflug', 'Gegenanflug', 'Queranflug', 'Endanflug'] as const
export type Leg = typeof legs[number]
export const legEn: Record<Leg, string> = { Abflug: 'Upwind', Querabflug: 'Crosswind', Gegenanflug: 'Downwind', Queranflug: 'Base', Endanflug: 'Final' }
const dirs = { Links: 'Links (left-hand)', Rechts: 'Rechts (right-hand)' }

export type Figure =
  | { type: 'field'; field: Field; wind: { from: number; kt: number }; runway?: number; leg?: Leg; fly?: boolean; hide?: boolean; entry?: EntryPath | 'join' | 'opposite'; from?: number }
  | { type: 'approach'; distance: number; height?: number; angle?: number }

export interface Step {
  kind: string
  info: string
  question: string
  options?: string[]
  /** Richtige Auswahl oder Sollwert einer Eingabe */
  answer: string | number
  /** Erlaubte Abweichung bei Eingaben */
  tol?: number
  unit?: string
  explain: string
  figure?: Figure
  /** Bild nach der Antwort, falls es mehr verrät als vorher */
  after?: Figure
  source?: { label: string; url: string }
}

export const kinds: Record<string, string> = {
  runway: 'Pistenwahl', direction: 'Links- oder Rechtsplatzrunde (left/right-hand circuit)', heading: 'Steuerkurs (heading)', altitude: 'Platzrundenhöhe (circuit altitude)',
  entry: 'Einflug in die Platzrunde (joining the circuit)', call: 'Positionsmeldung (position report)', angle: 'Anflugwinkel beurteilen (approach angle)', height: 'Höhe im Anflug (approach height)', arrival: 'Anflug Innsbruck (arrival)',
}

export const rwy = (n: number) => String(n).padStart(2, '0')
const course = (n: number) => (n * 10) % 360 || 360
const pick = <T,>(xs: readonly T[], random: () => number) => xs[Math.floor(random() * xs.length)]
export const angleDiff = (a: number, b: number) => Math.abs(((a - b) % 360 + 540) % 360 - 180)

export const headwindRunway = (f: Field, from: number) => f.runways.find(r => angleDiff(course(r), from) < 90)!

/** Eine Runde an einem Platz: Piste, Richtung, Kurs, Höhe, Meldung. */
export function round(field: Field, random = Math.random): Step[] {
  const runway = pick(field.runways, random)
  const from = ((course(runway) + pick([-50, -30, -20, 20, 30, 50], random) + 359) % 360) + 1
  const wind = { from, kt: 6 + Math.floor(random() * 10) }
  const dir = field.dir[runway]
  const base = { type: 'field' as const, field, wind }
  const place = `${field.icao} ${field.name}`
  const windText = `Wind ${String(from).padStart(3, '0')} Grad, ${wind.kt} Knoten`
  const down = course(field.runways.find(r => r !== runway)!)
  const leg = pick(legs, random)
  const prefix = dir === 'Rechts' ? { Abflug: '', Querabflug: 'rechter ', Gegenanflug: 'rechter ', Queranflug: 'rechter ', Endanflug: '' }[leg] : ''
  const call = (l: Leg, r: number) => `${l === leg ? prefix : ''}${l} (${l === leg && prefix ? 'right ' : ''}${legEn[l].toLowerCase()}), Piste ${rwy(r)}`
  const others = shuffle(legs.filter(l => l !== leg))
  const source = field.source
  const steps: Step[] = [
    {
      kind: 'runway', info: `${place}. ${windText}.`, question: 'Welche Piste nimmst du?',
      options: field.runways.map(r => `Piste ${rwy(r)}`), answer: `Piste ${rwy(runway)}`,
      explain: `Gelandet und gestartet wird gegen den Wind: Piste ${rwy(runway)} zeigt rund ${course(runway)} Grad.`,
      figure: base, after: { ...base, runway, hide: true }, source,
    },
    {
      kind: 'direction', info: `${place}, Piste ${rwy(runway)}. ${field.side}`, question: 'In welche Richtung drehst du in der Platzrunde (traffic circuit)?',
      options: [dirs.Links, dirs.Rechts], answer: dirs[dir],
      explain: `${dir}platzrunde: Mit Kurs ${course(runway)} Grad liegt die Platzrunde ${dir.toLowerCase()} von dir.`,
      figure: { ...base, runway, hide: true }, after: { ...base, runway, fly: true }, source,
    },
    {
      kind: 'heading', info: `${place}, ${dir}platzrunde Piste ${rwy(runway)}.`, question: 'Welchen Kurs steuerst du ungefähr im Gegenanflug (downwind, ohne Windkorrektur)?',
      answer: down, tol: 10, unit: 'Grad',
      explain: `Gegenkurs zur Piste: ${course(runway)} ${course(runway) > 180 ? 'minus' : 'plus'} 180 = ${down} Grad.`,
      figure: { ...base, runway }, after: { ...base, runway, leg: 'Gegenanflug' }, source,
    },
  ]
  if (field.altitude) steps.push({
    kind: 'altitude', info: `${place}, ${field.altitude.circuit ?? 'Platzrunde'} Piste ${rwy(runway)}. Flugplatzhöhe (aerodrome elevation) ${field.altitude.elevation} ft MSL, die Platzrunde liegt rund ${field.altitude.agl} ft über Grund.`, question: 'Welche Platzrundenhöhe (ft MSL) fliegst du?',
    answer: field.altitude.msl, tol: 50, unit: 'ft', explain: `${field.altitude.how} ${field.note}`, figure: { ...base, runway }, source,
  })
  steps.push(entryStep(field, runway, base, random))
  steps.push({
    kind: 'call', info: `${place}, ${dir}platzrunde Piste ${rwy(runway)}. Dein Standort ist im Bild markiert.`, question: 'Welche Positionsmeldung passt?',
    options: shuffle([call(leg, runway), call(others[0], runway), call(others[1], runway), call(leg, field.runways.find(r => r !== runway)!)]),
    answer: call(leg, runway),
    explain: `Du bist im ${leg} (${legEn[leg]}) der Piste ${rwy(runway)}.${field.altitude ? '' : ` ${field.note}`}`,
    figure: { ...base, runway, leg }, after: { ...base, runway, leg, fly: true }, source,
  })
  return steps
}

const compass = ['Norden', 'Nordosten', 'Osten', 'Südosten', 'Süden', 'Südwesten', 'Westen', 'Nordwesten']
/** Himmelsrichtung, aus der man bei diesem Einflugfall kommt */
export const entryFrom = (field: Field, runway: number, c: EntryCase) =>
  (course(runway) + (field.dir[runway] === 'Rechts' ? 1 : -1) * entries[c].bearing + 720) % 360

function entryStep(field: Field, runway: number, base: Extract<Figure, { type: 'field' }>, random: () => number): Step {
  const place = `${field.icao} ${field.name}, ${field.dir[runway]}platzrunde Piste ${rwy(runway)}`
  if (field.arrivals) {
    const { options, routes, how } = field.arrivals
    const route = pick(routes.filter(r => r.runway === runway), random)
    const figure = { ...base, runway, hide: true, from: route.from === 'Norden' ? 0 : 180 }
    return {
      kind: 'entry', info: `${place}. Du kommst aus ${route.from}.`, question: 'Welchen Einflug schreibt der Platz vor?',
      options: shuffle(options), answer: options[route.answer], explain: how, figure, source: field.source,
    }
  }
  const c = pick(Object.keys(entries) as EntryCase[], random)
  const e = entries[c], way = pick(e.ways, random), from = entryFrom(field, runway, c)
  const height = !field.altitude ? '' : way.path === 'over' ? ` Hier überfliegst du den Platz mit mindestens ${field.altitude.msl + 500} ft MSL.`
    : way.path === 'middle' ? ` Hier kreuzt du auf ${field.altitude.msl} ft MSL.` : ''
  return {
    kind: 'entry', info: `${place}. Du kommst aus ${compass[Math.round(from / 45) % 8]} und hast keinen Direktanflug abgesprochen.`,
    question: 'Wie fliegst du in die Platzrunde ein?', options: shuffle([way.answer, ...e.wrong]), answer: way.answer,
    explain: `${way.why}${height} Allgemeines Verfahren: Die Anflugkarte des Platzes geht vor.`,
    figure: { ...base, runway, from }, after: { ...base, runway, entry: way.path }, source: way.source,
  }
}

const FT = 3.28084
const sourceHfh = { label: 'FAA Helicopter Flying Handbook, Kap. 9', url: 'https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/helicopter_flying_handbook/hfh_ch09.pdf' }
export const classes = ['Flacher als ein Normalanflug (shallow)', 'Normalanflug (normal approach)', 'Steiler als ein Normalanflug (steep)']

export function approachRound(random = Math.random): Step[] {
  return Array.from({ length: 5 }, (_, i): Step => {
    const distance = pick([150, 200, 250, 300, 400, 500], random)
    if (i % 2) {
      const height = distance * Math.tan(10 * Math.PI / 180) * FT
      return {
        kind: 'height', info: `Endanflug (final) mit 10 Grad, noch ${distance} Meter bis zum Aufsetzpunkt.`, question: 'Wie hoch solltest du über Grund sein (in ft)?',
        answer: Math.round(height), tol: Math.round(height / 10), unit: 'ft',
        explain: `Faustformel für 10 Grad: Höhe in Fuß = Entfernung in Metern × 0,58. Hier rund ${Math.round(height)} ft.`,
        figure: { type: 'approach', distance }, after: { type: 'approach', distance, height, angle: 10 }, source: sourceHfh,
      }
    }
    const kind = pick([0, 1, 2], random)
    const angle = pick([[3, 4, 5], [8, 9, 10, 11], [14, 15, 17]][kind], random)
    const height = Math.round(distance * Math.tan(angle * Math.PI / 180) * FT / 10) * 10
    return {
      kind: 'angle', info: `Endanflug (final): ${distance} Meter vor dem Aufsetzpunkt (touchdown point), ${height} ft über Grund.`, question: 'Wie ist dein Anflugwinkel?',
      options: classes, answer: classes[kind],
      explain: `Das sind rund ${angle} Grad. Ein Normalanflug liegt zwischen 7 und 12 Grad.`,
      figure: { type: 'approach', distance, height }, after: { type: 'approach', distance, height, angle }, source: sourceHfh,
    }
  })
}

/** Sichtanflug auf den Verkehrsflughafen Innsbruck. */
export function lowiSteps(): Step[] {
  const q = (info: string, question: string, options: string[], explain: string): Step =>
    ({ kind: 'arrival', info, question, options: shuffle(options), answer: options[0], explain, source: lowi })
  return [
    q('LOWI Innsbruck, VFR-Anflug (VFR arrival).', 'Welchen Funkdienst rufst du für die Platzkontrollzone, auf welcher Frequenz?',
      ['Innsbruck Tower 120,100', 'Innsbruck Radar 128,975', 'ATIS 126,030', 'Notfrequenz 121,500'],
      'Tower 120,100. ATIS 126,030 hörst du vorher ab, Innsbruck Radar (128,975) ist die Anflugkontrolle.'),
    q('Du bist für den Einflug über FOXTROT freigegeben.', 'Wohin fliegst du weiter?',
      ['Über MIKE 3 zur Warteschleife südlich des Platzes', 'Über INDIA zur Warteschleife südlich des Platzes', 'Direkt in den Endanflug', 'Entlang der Nordseite des Tals'],
      'FOXTROT: über MIKE 3. KILO: über INDIA. Beide führen zur Warteschleife südlich des Platzes.'),
    q('Warteschleife südlich des Flugplatzes Innsbruck.', 'Auf welcher Höhe?', ['3500 ft MSL', '2500 ft MSL', '4500 ft MSL', '5500 ft MSL'],
      '3500 ft MSL, rund 1600 ft über der Platzhöhe von 1907 ft.'),
    q('Funkausfall (radio failure) im VFR-Anflug.', 'Welchen Transpondercode schaltest du?', ['7600', '7700', '7500', '7000'], '7600 bedeutet Funkausfall. Danach der erhaltenen Einflugfreigabe folgen.'),
    q('Funkausfall, freigegeben warst du nur bis zu einem Wartepunkt.', 'Was tust du?',
      ['Auf 3000 ft MSL sinken und südlich des Towers auf Lichtsignale warten', 'Auf 5000 ft MSL steigen und ausfliegen', 'Ohne Weiteres landen', 'Am Wartepunkt bleiben, bis der Funk geht'],
      'So steht es im Funkausfallverfahren der AIP.'),
  ]
}

export const modes = ['Platzrunde', 'Anflugwinkel', 'Innsbruck'] as const

export type Log = Record<string, boolean[]>
/** Plätze mit vielen Fehlern kommen öfter dran; der letzte nicht gleich wieder. */
export function nextField(log: Log, previous?: string, random = Math.random) {
  const pool = fields.filter(f => f.icao !== previous)
  const weight = (f: Field) => { const l = log[f.icao] ?? []; return l.length ? 1 + 3 * l.filter(x => !x).length / l.length : 2 }
  let x = random() * pool.reduce((s, f) => s + weight(f), 0)
  return pool.find(f => (x -= weight(f)) < 0) ?? pool[pool.length - 1]
}
export const isCorrect = (s: Step, said: string | number) =>
  s.options ? said === s.answer : (s.unit === 'Grad' ? angleDiff(said as number, s.answer as number) : Math.abs((said as number) - (s.answer as number))) <= s.tol!
