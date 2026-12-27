import { expect, test } from 'vitest'
import { chapters, subjects, trainerRules } from './data'
import { coverage, levels } from './coverage'

const chapterCards = chapters.flatMap(c => c.steps.flatMap(s => 'card' in s ? [s.card.nr] : []))
const known = new Set([...chapterCards, ...Object.values(trainerRules).flatMap(r => r.cards.map(c => c.nr))])
const listed = coverage.flatMap(s => s.topics.flatMap(t => t.k))

test('die Abdeckungsliste kennt jedes Fach', () => expect(coverage.map(s => s.s)).toEqual(subjects.map(s => s.id)))
test('genannte Karten gibt es', () => expect(listed.filter(nr => !known.has(nr))).toEqual([]))
test('jede Lernkarte steht in src/content/abdeckung.json', () => expect(chapterCards.filter(nr => !listed.includes(nr))).toEqual([]))
test('Stufe und Karten passen zusammen', () => {
  const topics = coverage.flatMap(s => s.topics)
  expect(topics.filter(t => !levels[t.level] || (t.level > 0) !== (t.k.length > 0)).map(t => t.t)).toEqual([])
})
