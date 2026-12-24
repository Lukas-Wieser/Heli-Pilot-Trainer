/** Versteht getippte und gesprochene Zahlen und Zeiten ("1.500", "eins komma fünf", "2 Minuten 30"). */
const ONES = 'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split(' ')
const TENS: Record<string, number> = { zwanzig: 20, dreißig: 30, vierzig: 40, fünfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90 }

/** Ein zusammengesetztes Zahlwort, z. B. "zweitausendfünfhundert". */
export function word(w: string): number | null {
  if (w === '') return null
  if (w === 'ein' || w === 'eine' || w === 'einer') return 1
  if (w === 'zwo') return 2
  if (ONES.includes(w)) return ONES.indexOf(w)
  if (w in TENS) return TENS[w]
  for (const [name, factor] of [['tausend', 1000], ['hundert', 100]] as const) {
    const i = w.indexOf(name)
    if (i >= 0) {
      const head = i ? word(w.slice(0, i)) : 1
      const rest = w.slice(i + name.length).replace(/^und/, '')
      const tail = rest ? word(rest) : 0
      return head === null || tail === null ? null : head * factor + tail
    }
  }
  const m = w.match(/^(.+?)und(.+)$/)
  if (m && m[2] in TENS) { const one = word(m[1]); return one !== null && one < 10 ? one + TENS[m[2]] : null }
  return null
}

const FILLER = /^(etwa|ungefähr|circa|ca|rund|sind|ist|es|das|sage|ich|glaube|äh|und)$/

/** Wandelt Zahlwörter, Brüche und Schreibweisen in Ziffern mit Dezimalpunkt um. */
function digits(text: string): string[] {
  const s = text.toLowerCase()
    .replace(/(\d)\.(?=\d{3}(\D|$))/g, '$1').replace(/(\d) (?=\d{3}(\D|$))/g, '$1') // Tausender
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/[^a-zäöüß0-9.: ]+/g, ' ').replace(/\.(?!\d)/g, ' ')
  const out: string[] = []
  for (const w of s.split(/\s+/).filter(x => x && !FILLER.test(x))) {
    const half = w.match(/^(.+)einhalb$/)
    const n = half ? word(half[1]) : word(w)
    if (half && n !== null) out.push(String(n + 0.5))
    else if (w === 'anderthalb' || w === 'eineinhalb') out.push('1.5')
    else if (w === 'einhalb' || w === 'halb' || w === 'halbe') {
      const last = Number(out[out.length - 1])
      if (w === 'einhalb' && Number.isFinite(last)) out[out.length - 1] = String(last + 0.5)
      else if (out[out.length - 1] === '1') out[out.length - 1] = '0.5' // "eine halbe Minute"
      else out.push('0.5')
    } else out.push(n !== null ? String(n) : w)
  }
  // "eins komma fünf" und "tausend fünfhundert"
  for (let i = 1; i < out.length - 1; i++)
    if (out[i] === 'komma' && /^\d+$/.test(out[i - 1]) && /^\d+$/.test(out[i + 1])) {
      let end = i + 1
      while (/^\d+$/.test(out[end + 1] ?? '')) end++
      out.splice(i - 1, end - i + 2, `${out[i - 1]}.${out.slice(i + 1, end + 1).join('')}`)
    }
  return out
}

const isNum = (w: string) => /^\d+(\.\d+)?$/.test(w)
const UNITS = /^(grad|m|meter|metern|fuß|fuss|feet|ft|km|kilometer|nm|nautische|meilen|meile|seemeilen|pro|per|je|sekunde|minute|min|s|sek)$/

/** Eine Zahl, optional mit Einheit. Sonst null. */
export function parseNumber(text: string): number | null {
  const [first, ...rest] = digits(text.replace(/\//g, ' pro '))
  return first && isNum(first) && rest.every(w => UNITS.test(w)) ? Number(first) : null
}

/**
 * Dauer in Sekunden. Eine nackte Zahl sind Minuten.
 * "a:b" ist Minuten:Sekunden, bei langen Flügen (hours) Stunden:Minuten.
 */
export function parseDuration(text: string, hours = false): number | null {
  const words = digits(text)
  let total = 0, i = 0, next = 60 // Einheit einer Zahl ohne Angabe
  if (!words.length) return null
  while (i < words.length) {
    const clock = words[i].match(/^(\d+):(\d{1,2})$/)
    if (clock) {
      total += (Number(clock[1]) * 60 + Number(clock[2])) * (hours ? 60 : 1)
      i++
      if (/^(minuten|minute|min|stunden|stunde|h)$/.test(words[i] ?? '')) i++
      continue
    }
    if (!isNum(words[i])) return null
    const n = Number(words[i]), unit = words[i + 1] ?? ''
    const factor = /^(stunden?|std|h)$/.test(unit) ? 3600 : /^(minuten?|min)$/.test(unit) ? 60 : /^(sekunden?|sek|s)$/.test(unit) ? 1 : 0
    total += n * (factor || next)
    next = factor === 3600 ? 60 : 1
    i += factor ? 2 : 1
  }
  return total
}

/** Kurs oder Peilung in Grad: "270", "zweihundertsiebzig" oder ziffernweise "zwo sieben null". */
export function parseBearing(text: string): number | null {
  const words = digits(text.replace(/°/g, ' ')).filter(w => w !== 'grad')
  if (!words.length) return null
  const single = words.length > 1 && words.every(w => /^\d$/.test(w))
  if (!single && (words.length > 1 || !/^\d{1,3}$/.test(words[0]))) return null
  const n = Number(words.join(''))
  return n <= 360 ? n : null
}
