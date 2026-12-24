/** Zahlen als deutsche Wörter, damit keine Stimme sie verschluckt oder falsch liest. */
const ONES = 'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split(' ')
const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig']

function cardinal(n: number): string {
  if (n < 20) return ONES[n]
  const join = (count: number, unit: string, rest: number) =>
    (count === 1 ? 'ein' : cardinal(count).replace(/eins$/, 'ein')) + unit + (rest ? cardinal(rest) : '')
  if (n < 100) return n % 10 ? `${n % 10 === 1 ? 'ein' : ONES[n % 10]}und${TENS[Math.floor(n / 10)]}` : TENS[n / 10]
  if (n < 1000) return join(Math.floor(n / 100), 'hundert', n % 100)
  if (n < 1_000_000) return join(Math.floor(n / 1000), 'tausend', n % 1000)
  const millions = Math.floor(n / 1_000_000), rest = n % 1_000_000
  return (millions === 1 ? 'eine Million' : `${cardinal(millions)} Millionen`) + (rest ? ' ' + cardinal(rest) : '')
}

const digits = (s: string) => [...s].map(d => ONES[Number(d)]).join(' ')

const MASCULINE_NEUTER = /^\s(Grad|Kilometer|Meter|Fuß|Knoten|Hektopascal|Prozent|Kilogramm|Liter|Millimeter|Megahertz|Kilohertz)(?![a-zäöü])/
const FEMININE = /^\s(Stunde|Minute|Sekunde|nautische Meile|Bogenminute)(?![a-zäöü])/

function word(int: string, frac: string | undefined, rest: string): string {
  if (frac !== undefined) return `${word(int, undefined, '')} Komma ${digits(frac)}`
  // Führende Null (Kurs 070, Uhrzeit 0930), Notfallcodes und überlange Ziffernfolgen einzeln
  if (/^0\d/.test(int) || int.length > 9) return digits(int)
  if (/^7[567]00$|^7000$/.test(int) && !/^\s(Fuß|Meter|Kilo)/.test(rest)) return digits(int)
  const n = Number(int)
  if (n === 1 && MASCULINE_NEUTER.test(rest)) return 'ein'
  if (n === 1 && FEMININE.test(rest)) return 'eine'
  // Jahreszahlen
  if (n >= 1900 && n < 2000 && !/^\s(Fuß|Meter|Kilo|Hektopascal|Liter|Knoten|nautische)/.test(rest))
    return `neunzehnhundert${n % 100 ? cardinal(n % 100) : ''}`
  return cardinal(n)
}

export function spellNumbers(text: string): string {
  return text
    // Tausendertrennung: "36 000", "135.000"
    .replace(/(?<![\d,.])\d{1,3}(?:[ .\u00a0\u202f]\d{3})+(?!\d)/g, m => m.replace(/\D/g, ''))
    .replace(/(^|[\s(„"/:])[−-](?=\d)/g, '$1minus ').replace(/(^|[\s(„"])\+(?=\d)/g, '$1plus ')
    .replace(/(\d)\s?-(?:in|zu)-(?=\d)/g, '$1 zu ').replace(/(\d)\s?:\s?(?=\d)/g, '$1 zu ')
    .replace(/(?<!\d)4\/3(?!\d)/g, 'vier Drittel').replace(/(\d)\/(?=\d)/g, '$1 Schrägstrich ')
    // Buchstaben-Ziffern-Kürzel (A3E, CO2, 3D, N0120) bleiben stehen
    .replace(/(?<![A-Za-zÄÖÜäöü\d])(\d+)(?:,(\d+))?(?![\dA-Za-zÄÖÜäöü])/g,
      (m: string, int: string, frac: string | undefined, at: number, all: string) => word(int, frac, all.slice(at + m.length)))
}
