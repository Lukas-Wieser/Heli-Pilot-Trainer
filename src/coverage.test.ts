import { expect, test } from 'vitest'
import { chapters, questions, subjects, trainerRules } from './data'
import { cardFor, coverage, levels, licences, percent, questionFor } from './coverage'

const chapterCards = chapters.flatMap(c => c.steps.flatMap(s => 'card' in s ? [s.card.nr] : []))
const known = new Set([...chapterCards, ...Object.values(trainerRules).flatMap(r => r.cards.map(c => c.nr))])
const topics = coverage.flatMap(s => [...s.ppl, ...s.topics])
const listed = new Set(topics.flatMap(t => t.k))

test('die Abdeckungsliste kennt jedes Fach', () => expect(coverage.map(s => s.s)).toEqual(subjects.map(s => s.id)))
test('genannte Karten gibt es', () => expect([...listed].filter(nr => !known.has(nr))).toEqual([]))
test('jede Lernkarte steht in src/content/abdeckung.json', () => expect(chapterCards.filter(nr => !listed.has(nr))).toEqual([]))
test('Stufe und Karten passen zusammen', () => expect(topics.filter(t => !levels[t.level] || (t.level > 0) !== (t.k.length > 0)).map(t => t.t)).toEqual([]))
test('jede Lizenz hat Karten, Fragen und eine Abdeckung', () => {
  for (const l of licences) {
    expect(chapterCards.some(nr => cardFor(nr, l))).toBe(true)
    expect(questions.some(q => questionFor(q, l))).toBe(true)
    expect(percent(coverage, l)).toBeGreaterThan(0)
  }
})
