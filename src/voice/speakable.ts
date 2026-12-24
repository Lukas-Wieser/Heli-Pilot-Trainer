import { spellNumbers } from './zahlen'

/** Schreibt Einheiten und Abkürzungen aus, damit die Sprachausgabe sie richtig liest. */
const RULES: [RegExp, string][] = [
  [/\bQ([DFGNTU])([A-Z])\b/g, 'Q $1 $2'], // Q-Gruppen buchstabieren
  [/z\. ?B\./g, 'zum Beispiel'], [/bzw\./g, 'beziehungsweise'], [/\bca\./g, 'circa'], [/\bv\. a\./g, 'vor allem'], [/§ ?/g, 'Paragraf '], [/\bFL ?(?=\d)/g, 'Flugfläche '],
  [/°C/g, ' Grad Celsius'], [/°\/s/g, ' Grad pro Sekunde'], [/°/g, ' Grad'], [/CO₂/g, 'CO2'],
  [/kg\/m³/g, 'Kilogramm pro Kubikmeter'], [/g\/m³/g, 'Gramm pro Kubikmeter'], [/kg\/l\b/g, 'Kilogramm pro Liter'], [/kg ?[·⋅] ?m\b/g, 'Kilogrammmeter'],
  [/\bkm\/h\b/g, 'Kilometer pro Stunde'], [/\bm\/s\b/g, 'Meter pro Sekunde'], [/\bl\/h\b/g, 'Liter pro Stunde'],
  [/\bft\/min\b/g, 'Fuß pro Minute'], [/(\d) ?ft\b/g, '$1 Fuß'], [/(\d) ?ktM?\b/g, '$1 Knoten'], [/(?<![\d.,])1 ?NM\b/g, '1 nautische Meile'], [/(\d) ?NM\b/g, '$1 nautische Meilen'], [/\bNM\b/g, 'nautische Meile'],
  [/\bhPa\b/g, 'Hektopascal'], [/(\d) ?MHz\b/g, '$1 Megahertz'], [/(\d) ?kHz\b/g, '$1 Kilohertz'],
  [/(\d) ?km\b/g, '$1 Kilometer'], [/(\d) ?kg\b/g, '$1 Kilogramm'], [/(\d) ?mm\b/g, '$1 Millimeter'], [/(\d) ?m\b/g, '$1 Meter'], [/(\d) ?%/g, '$1 Prozent'],
  [/(?<![\d.,])1 ?h\b/g, '1 Stunde'], [/(\d) ?h\b/g, '$1 Stunden'], [/(\d) ?min\b\.?(?=\s+[a-zäöü(]|[,;)]|$)/g, '$1 Minuten'], [/(\d) ?min\b/g, '$1 Minuten'], [/(\d) ?l\b/g, '$1 Liter'],
  [/≥/g, 'mindestens '], [/≤/g, 'höchstens '], [/≈/g, 'ungefähr '], [/→/g, ', '], [/±/g, 'plus minus '], [/×/g, ' mal '], [/ = /g, ' gleich '], [/ − /g, ' minus '], [/(\d)\s?–\s?(?=[\d−+-])/g, '$1 bis '],
]
export const expand = (text: string) => RULES.reduce((t, [re, to]) => t.replace(re, to), text)
/** Flugflächen werden Ziffer für Ziffer gesprochen. */
const spell = (text: string) => spellNumbers(text.replace(/Flugfläche (\d+)/g, (_, n: string) => `Flugfläche ${[...n].join(' ')}`))
export const speakable = (text: string) => spell(expand(text))

/** Vorangestellt: dieser Abschnitt ist Englisch und wird mit englischer Stimme gelesen. */
export const ENGLISH = '\u2063'
/** Kürzel der Übersetzungstexte, die eine Stimme sonst buchstabiert oder verschluckt. */
const EN: [RegExp, string][] = Object.entries({
  RWY: 'runway', RWYs: 'runways', TWY: 'taxiway', TWYs: 'taxiways', TWYS: 'taxiways', THR: 'threshold', ACFT: 'aircraft', UFN: 'until further notice',
  WEF: 'with effect from', FT: 'feet', GND: 'ground', NM: 'nautical miles', nm: 'nautical miles', CTR: 'control zone', FL: 'flight level',
}).map(([short, long]) => [new RegExp(`\\b${short}\\b`, 'g'), long])
const english = (text: string) => EN.reduce((t, [re, to]) => t.replace(re, to), text)

/** Satzweise vorlesen: kürzere Wartezeit, und Chrome bricht lange Äußerungen nicht ab. */
export const sentences = (parts: string[]) => parts.flatMap(p => p.startsWith(ENGLISH)
  ? english(p.slice(1)).split(/(?<=[.!?])\s+(?=[A-Z])/).map(s => ENGLISH + s)
  : expand(p).split(/(?<=[.!?])(?<!\b\d\.)\s+(?=[A-ZÄÖÜ0-9„⚠])/).map(spell))
