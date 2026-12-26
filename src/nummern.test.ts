import { expect, test } from 'vitest'
import { cards, chapters, questions, trainerRules } from './data'
import last from './content/nummern.json'

const infoCards = [...new Set([...chapters.flatMap(c => c.steps.flatMap(s => 'card' in s ? [s.card] : [])),
  ...Object.values(trainerRules).flatMap(r => r.cards)])]

test.each([['K', infoCards], ['F', questions]] as const)('jeder Eintrag hat eine eigene Nummer (%s), sonst `npm run nummern`', (kind, items) => {
  const nrs = items.map(i => i.nr)
  expect(nrs.every(n => Number.isInteger(n) && n > 0 && n <= last[kind])).toBe(true)
  expect(new Set(nrs).size).toBe(nrs.length)
})

test('Flugfunk-Nummern sind eindeutig', () => {
  expect(cards.every(c => /^ff-\d+$/.test(c.id))).toBe(true)
  expect(new Set(cards.map(c => c.id)).size).toBe(cards.length)
})
