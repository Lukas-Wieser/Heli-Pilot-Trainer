import { expect, test } from 'vitest'
import { chapters, questions, subjects, trainerRules } from './data'
import { cardFor, coverage, licences, licencesOf, percent, questionFor, type Topic } from './coverage'

const chapterCards = chapters.flatMap(c => c.steps.flatMap(s => 'card' in s ? [s.card.nr] : []))
const known = new Set([...chapterCards, ...Object.values(trainerRules).flatMap(r => r.cards.map(c => c.nr))])
const topics: Topic[] = coverage.flatMap(s => [...s.ppl, ...s.topics])
const listed = new Set(topics.flatMap(t => t.k))

test('die Abdeckungsliste kennt jedes Fach', () => expect(coverage.map(s => s.s)).toEqual(subjects.map(s => s.id)))
test('genannte Karten gibt es', () => expect([...listed].filter(nr => !known.has(nr))).toEqual([]))
test('jede Lernkarte steht in src/content/abdeckung.json', () => expect(chapterCards.filter(nr => !listed.has(nr))).toEqual([]))
test('Bewertung und Karten passen zusammen', () => expect(topics.filter(t => !/^[012]+$/.test(t.r) || /[12]/.test(t.r + (t.rc ?? '')) !== (t.k.length > 0)).map(t => t.c ?? t.t)).toEqual([]))
test('je Lernziel genau eine Bewertung', () => expect(coverage.flatMap(s => s.topics as Topic[]).filter(t => t.r.length !== t.atpl || (t.rc ?? t.r).length !== t.cpl).map(t => t.c)).toEqual([]))
test('jede Lizenz hat Karten, Fragen und eine Abdeckung', () => {
  for (const l of licences) {
    expect(chapterCards.some(nr => cardFor(nr, l))).toBe(true)
    expect(questions.some(q => questionFor(q, l))).toBe(true)
    expect(percent(coverage, l)).toBeGreaterThan(0)
  }
})

test('CPL ohne PPL zeigt nur Karten, die CPL(H), aber nicht PPL(H) braucht', () => {
  const own = chapterCards.filter(nr => cardFor(nr, 'CPL-PPL'))
  expect(own.length).toBeGreaterThan(0)
  expect(own.filter(nr => !licencesOf(nr).includes('CPL') || licencesOf(nr).includes('PPL'))).toEqual([])
  expect(questions.some(q => questionFor(q, 'CPL-PPL'))).toBe(true)
})
