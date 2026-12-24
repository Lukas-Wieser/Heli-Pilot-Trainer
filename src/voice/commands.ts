import { word } from '../calc/parse'
import { expand } from './speakable'

export type Command =
  | { type: 'option'; n: number }
  | { type: 'repeat' | 'stop' | 'off' | 'help' | 'down' | 'up' }
  | { type: 'select'; index: number }
  | { type: 'button'; index: number }

export const norm = (s: string) =>
  s.toLowerCase().replace(/[^a-zäöüß0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim()

const NUMBERS: Record<string, number> = {
  '1': 1, eins: 1, ein: 1, a: 1, erste: 1, '2': 2, zwei: 2, zwo: 2, b: 2, be: 2, zweite: 2,
  '3': 3, drei: 3, c: 3, ce: 3, dritte: 3, '4': 4, vier: 4, d: 4, de: 4, vierte: 4,
}
const SIMPLE: [RegExp, 'repeat' | 'stop' | 'off' | 'help' | 'down' | 'up'][] = [
  [/^(nochmal|noch einmal|vorlesen|lies vor)$/, 'repeat'],
  [/^(stopp?|ruhe|still)$/, 'stop'],
  [/^(sprache|mikrofon|mikro) (aus|beenden|stopp?)$/, 'off'],
  [/^(hilfe|befehle)$/, 'help'],
  [/^(runter|nach unten)$/, 'down'],
  [/^(rauf|hoch|nach oben)$/, 'up'],
]
const ALIASES: Record<string, string> = { gelernt: 'weiter', 'ich habe es gelernt': 'weiter', nächste: 'weiter', vor: 'weiter', vorwärts: 'weiter', überspringen: 'weiter', 'nächste karte': 'weiter', start: 'lernen', startseite: 'lernen' }

const STOP = new Set('plus der die das den dem des ein eine einen einem einer ist sind es zu zum zur im in am an auf und oder mit von vom wird werden sich ich glaube antwort dass man etwa circa'.split(' '))
const WORDS = 'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn zwanzig'.split(' ')
const TENS: Record<string, string> = { dreißig: '30', vierzig: '40', fünfzig: '50', sechzig: '60', siebzig: '70', achtzig: '80', neunzig: '90', hundert: '100', tausend: '1000' }

function tokens(text: string): string[] {
  // "1013,25" und "1 852" als eine Zahl behandeln
  const joined = expand(text).replace(/\bq[\s.-]+([a-z])[\s.-]+([a-z])\b/gi, 'q$1$2').replace(/(^|\s)[−-](?=\d)/g, '$1minus ').replace(/(\d)[,.](\d)/g, '$1komma$2').replace(/(\d) (?=\d{3}\b)/g, '$1')
  return norm(joined).split(' ')
    .map(w => { const n = WORDS.indexOf(w); return n >= 0 ? String(n) : TENS[w] ?? (/hundert|tausend/.test(w) ? String(word(w) ?? w) : w) })
    // Einzeln gesprochene Ziffern: "eins eins fünf" ist 115
    .join(' ').replace(/(?<!\S)\d(?: \d){2,}(?!\S)/g, m => m.replace(/ /g, '')).split(' ')
    .filter(w => w && !STOP.has(w))
}
/** Gleiches Wort oder gleicher Wortstamm ("steigt" / "steigen"). */
const same = (a: string, b: string) =>
  a === b || (!/\d/.test(a + b) && a.length >= 5 && b.length >= 5 && a.slice(0, 5) === b.slice(0, 5))

/** Welche Antwort wurde dem Inhalt nach gesagt? -1, wenn keine oder nicht eindeutig. */
export function matchAnswer(phrase: string, options: string[]): number {
  const said = tokens(phrase)
  if (!said.length) return -1
  const opts = options.map(tokens)
  // Wörter, die in vielen Antworten stehen, zählen weniger
  const weight = (w: string) => 1 / Math.max(1, opts.filter(o => o.some(x => same(x, w))).length) ** 2
  const sum = (ws: string[]) => ws.reduce((n, w) => n + weight(w), 0)
  const scores = opts.map(o => {
    if (o.join(' ') === said.join(' ')) return 2
    const precision = sum(said.filter(w => o.some(x => same(x, w)))) / sum(said)
    const recall = sum(o.filter(x => said.some(w => same(x, w)))) / (sum(o) || 1)
    return (precision + recall) / 2
  })
  const [best, second = 0] = [...scores].sort((a, b) => b - a)
  return best >= 0.4 && best - second >= 0.15 ? scores.indexOf(best) : -1
}

/** Reine Zuordnung eines gesprochenen Satzes zu einem Befehl auf dem aktuellen Bildschirm. */
export function parse(phrase: string, buttons: string[], options: string[], selectOptions: string[] = [], exact = false): Command | null {
  let said = norm(phrase)
  if (!said) return null
  said = ALIASES[said] ?? said
  if (options.length) {
    const n = NUMBERS[said.replace(/^(antwort|nummer|die|der|das) /, '')]
    if (n && n <= options.length) return { type: 'option', n }
  }
  for (const [re, type] of SIMPLE) if (re.test(said)) return { type }

  const chosen = said.match(/^(?:fach|text) (.+)$/)
  if (chosen) {
    const wanted = chosen[1]
    const index = selectOptions.findIndex(o => norm(o).includes(wanted))
    if (index >= 0) return { type: 'select', index }
  }
  const labels = buttons.map(norm)
  let index = labels.indexOf(said)
  // Beim Diktieren zählt nur der genaue Name eines Knopfs, sonst löst ein Wort im Satz etwas aus
  if (exact) return index >= 0 ? { type: 'button', index } : null
  if (index < 0) {
    const answer = matchAnswer(phrase, options)
    if (answer >= 0) return { type: 'option', n: answer + 1 }
  }
  if (index < 0) {
    // Ganzes Label im Satz ("bitte weiter"), das längste gewinnt
    const inside = labels.map((l, i) => ({ l, i }))
      .filter(x => x.l.length >= 4 && ` ${said} `.includes(` ${x.l} `))
      .sort((a, b) => b.l.length - a.l.length)
    if (inside.length) index = inside[0].i
  }
  // Teil eines langen Labels ("atmosphäre", "training")
  if (index < 0 && said.length >= 5) index = labels.findIndex(l => l.includes(said))
  return index >= 0 ? { type: 'button', index } : null
}
