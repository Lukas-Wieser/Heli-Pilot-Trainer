// Vergibt feste Nummern an neue Lernkarten (K) und Fragen (F): `npm run nummern`.
// Vergebene Nummern ändern sich nie, auch nicht beim Umsortieren, und werden nicht neu vergeben
// (höchste je vergebene Nummer in src/content/nummern.json).
import { readFileSync, writeFileSync } from 'node:fs'

const dir = new URL('../src/content/', import.meta.url)
const read = f => JSON.parse(readFileSync(new URL(f, dir), 'utf8'))
const files = Object.fromEntries(['chapters', 'trainer-regeln', 'questions', 'chapter-questions'].map(n => [n, read(`${n}.json`)]))
const groups = {
  K: [...files.chapters.flatMap(c => c.steps.flatMap(s => s.card ? [s.card] : [])), ...Object.values(files['trainer-regeln']).flat()],
  F: [...files.questions, ...files['chapter-questions']],
}
const last = read('nummern.json')
for (const [kind, items] of Object.entries(groups)) {
  let n = Math.max(last[kind], ...items.map(i => i.nr ?? 0))
  let added = 0
  for (const item of items) if (!item.nr) { item.nr = ++n; added++ }
  last[kind] = n
  console.log(`${kind}: ${added} neu, höchste Nummer ${n}`)
}
// nr steht vorne im Eintrag
const order = (_, v) => v && typeof v === 'object' && v.nr ? { nr: v.nr, ...v } : v
for (const [name, data] of Object.entries(files)) {
  const url = new URL(`${name}.json`, dir)
  const end = readFileSync(url, 'utf8').endsWith('\n') ? '\n' : ''
  writeFileSync(url, JSON.stringify(data, order, 1) + end)
}
writeFileSync(new URL('nummern.json', dir), JSON.stringify(last) + '\n')
