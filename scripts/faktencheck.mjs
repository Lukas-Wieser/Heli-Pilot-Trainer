// node scripts/faktencheck.mjs [status | offen [anzahl] | belegt <quelle[,quelle]> <id...>
//   | teil <quelle[,quelle]> <id> [gedeckte Stichpunkte, z. B. 1,3,4]]
import { readFileSync, writeFileSync } from 'node:fs'
import { factHash } from '../src/facts-hash.mjs'

const url = f => new URL(`../src/content/${f}.json`, import.meta.url)
const read = f => JSON.parse(readFileSync(url(f), 'utf8'))
const items = new Map()
for (const q of [...read('questions'), ...read('chapter-questions'), ...read('flugfunk')]) items.set(q.id, q)
for (const c of read('chapters')) for (const s of c.steps) if (s.card) {
  items.set(`kap:${c.id}:${s.card.title}`, s.card)
  // Der Erklärtext wird eigens belegt, damit er nicht vom Beleg der Stichpunkte mitläuft
  if (s.card.text) items.set(`txt:${c.id}:${s.card.title}`, { q: s.card.title, a: s.card.text })
}
for (const [t, list] of Object.entries(read('trainer-regeln'))) for (const card of list) items.set(`regeln:${t}:${card.title}`, card)
for (const m of ['rotorkopf', 'rotorkopf-vollgelenkig', 'rotorkopf-lagerlos']) for (const card of read(`modell-${m}`)) items.set(`modell:${m}:${card.title}`, card)

const ledger = read('faktencheck')
const ok = id => ledger.checked[id]?.h === factHash(items.get(id))
// Lerntipps zählen nicht als Fakt
const tip = id => ledger.tipp?.[id] === factHash(items.get(id))
const facts = [...items.keys()].filter(id => !tip(id))
const open = facts.filter(id => !ok(id))
const [cmd = 'status', ...args] = process.argv.slice(2)

if (cmd === 'belegt') {
  const [src, ...ids] = args
  if (!src.split(',').every(k => ledger.sources[k])) throw new Error(`Unbekannte Quelle "${src}", zuerst in faktencheck.json unter sources eintragen.`)
  const date = new Date().toISOString().slice(0, 10)
  for (const id of ids) {
    if (!items.has(id)) throw new Error(`Unbekannte ID: ${id}`)
    ledger.checked[id] = { h: factHash(items.get(id)), src, date }
    delete ledger.teil?.[id]
  }
  writeFileSync(url('faktencheck'), JSON.stringify(ledger, null, 1) + '\n')
} else if (cmd === 'teil') {
  // Nur ein Teil ist gedeckt: bei Stichpunkten die Nummern der gedeckten Punkte (ab 1), beim Erklärtext ohne Nummern
  const [src, id, nums] = args
  if (!src.split(',').every(k => ledger.sources[k])) throw new Error(`Unbekannte Quelle "${src}"`)
  const item = items.get(id)
  if (!item) throw new Error(`Unbekannte ID: ${id}`)
  if (ok(id)) throw new Error(`${id} ist schon vollständig belegt`)
  const punkte = (nums ?? '').split(',').filter(Boolean).map(Number)
  if (item.points ? !punkte.length || punkte.length >= item.points.length || punkte.some(n => !(n >= 1 && n <= item.points.length)) : punkte.length) throw new Error(`Punktnummern passen nicht zu ${id}`)
  ledger.teil = { ...ledger.teil, [id]: { h: factHash(item), src, date: new Date().toISOString().slice(0, 10), ...(punkte.length ? { punkte } : {}) } }
  writeFileSync(url('faktencheck'), JSON.stringify(ledger, null, 1) + '\n')
} else if (cmd === 'offen') {
  // geänderte Inhalte zuerst, Flugfunk-Karten zuletzt
  const rank = id => ledger.checked[id] ? 0 : id.startsWith('ff-') ? 2 : 1
  for (const id of open.sort((a, b) => rank(a) - rank(b)).slice(0, Number(args[0] ?? 40))) console.log(id, JSON.stringify(items.get(id)))
} else {
  const stale = open.filter(id => ledger.checked[id])
  const teil = open.filter(id => ledger.teil?.[id]?.h === factHash(items.get(id))).length
  const skript = open.filter(id => ledger.skript?.[id] === factHash(items.get(id))).length
  console.log(`${facts.length - open.length} von ${facts.length} Inhalten belegt, ${teil} teilweise, ${open.length - teil} offen (davon ${skript} laut Kursskript), ${stale.length} nach Änderung neu zu prüfen. ${items.size - facts.length} Lerntipps zählen nicht mit.`)
}
