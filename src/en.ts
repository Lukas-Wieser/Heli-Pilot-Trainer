/**
 * Flugfunk-Begriffe mit englischer Bezeichnung. Wird nur bei der Anzeige ergänzt: die Inhalte,
 * ihre Belege im Faktencheck und der Lernstand bleiben unverändert.
 * Mehrdeutige Wörter (Start, Kurs, Höhe) fehlen absichtlich.
 */
const terms: [de: string, en: string][] = [
  ['Gegenanflug', 'downwind'], ['Querabflug', 'crosswind'], ['Queranflug', 'base'], ['Endanflug', 'final'], ['Abflug', 'departure'],
  ['Fehlanflug', 'missed approach'], ['Anflugkontrolle', 'approach control'], ['Anflug', 'approach'],
  ['Durchstarten', 'go-around'], ['Landung', 'landing'], ['Notlandung', 'emergency landing'], ['Schwebeflug', 'hover'], ['Schweben', 'hover'],
  ['Platzrundenhöhe', 'circuit altitude'], ['Platzrunde', 'traffic circuit'],
  // Piste bleibt im Text unübersetzt, nur Bilder zeigen "runway" (Wunsch von Lukas)
  ['Rollweg', 'taxiway'], ['Rollhalt', 'holding point'], ['Vorfeld', 'apron'],
  ['Flugplatzhöhe', 'aerodrome elevation'], ['Flugplatz', 'aerodrome'], ['Flugfläche', 'flight level'], ['Übergangshöhe', 'transition altitude'],
  ['Kontrollzone', 'control zone'], ['Kontrollturm', 'tower'], ['Flugverkehrskontrolle', 'air traffic control'], ['Freigabe', 'clearance'],
  ['Luftraum', 'airspace'], ['Gefahrengebiet', 'danger area'], ['Flugbeschränkungsgebiet', 'restricted area'], ['Sperrgebiet', 'prohibited area'],
  ['Meldepunkt', 'reporting point'], ['Warteschleife', 'holding pattern'], ['Steuerkurs', 'heading'], ['Flugplan', 'flight plan'],
  ['Rufzeichen', 'call sign'], ['Funkausfall', 'radio failure'], ['Notfall', 'emergency'], ['Notmeldung', 'distress message'], ['Dringlichkeitsmeldung', 'urgency message'],
  ['Gegenwind', 'headwind'], ['Rückenwind', 'tailwind'], ['Seitenwind', 'crosswind'], ['Windscherung', 'wind shear'],
  ['Wirbelschleppe', 'wake turbulence'], ['Vereisung', 'icing'], ['Gewitter', 'thunderstorm'], ['Nebel', 'fog'], ['Sichtweite', 'visibility'],
  ['Wolkenuntergrenze', 'cloud base'], ['Treibstoff', 'fuel'], ['Kraftstoff', 'fuel'], ['Hubschrauber', 'helicopter'],
]
const lookup = new Map(terms)
// Ganzes Wort samt Beugungsendung
const pattern = new RegExp(`(?<![\\p{L}-])(${terms.map(t => t[0]).join('|')})(?:es|en|n|e|s)?(?![\\p{L}-])`, 'gu')

/** Ergänzt je Text jeden Begriff einmal; nichts, wenn das englische Wort schon dasteht. */
export function en(text: string): string {
  const used = new Set<string>()
  const lower = text.toLowerCase()
  return text.replace(pattern, (match, de: string, at: number) => {
    // In der Reihe der Platzrundenteile ist der Abflug der "upwind"
    const word = de === 'Abflug' && (text.includes('Querabflug') || lower.includes('upwind')) ? 'upwind' : lookup.get(de)!
    if (used.has(word) || lower.includes(word)) return match
    used.add(word)
    const before = text.slice(0, at)
    // Steht die Stelle schon in Klammern, keine zweiten aufmachen
    return before.lastIndexOf('(') > before.lastIndexOf(')') ? `${match} / ${word}` : `${match} (${word})`
  })
}
