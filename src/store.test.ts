import { describe, expect, it } from 'vitest'
import { answer, cardLearned, mastery, pick, weakest } from './store'
import questions from './content/questions.json'
import cards from './content/flugfunk.json'
import more from './content/chapter-questions.json'
import chapters from './content/chapters.json'
import { illustrations } from './illustrations'
import { subjects } from './content/subjects'

const s0 = { progress: {}, exams: [], done: {}, calc: {} }

describe('store', () => {
  it('Box steigt bei richtig und fällt bei falsch', () => {
    let s = answer(s0, 'x', true, 0)
    s = answer(s, 'x', true, 0)
    expect(s.progress.x.box).toBe(2)
    expect(answer(s, 'x', false, 0).progress.x.box).toBe(0)
  })
  it('fällige Fragen kommen zuerst', () => {
    const s = answer(s0, 'a', false, 0)
    expect(pick([{ id: 'b' }, { id: 'a' }], s, 1, 1000)[0].id).toBe('a')
  })
  it('mastery zählt ab Box 3', () => {
    let s = s0 as ReturnType<typeof answer>
    for (let i = 0; i < 3; i++) s = answer(s, 'a', true, 0)
    expect(mastery([{ id: 'a' }, { id: 'b' }], s)).toBe(50)
  })
})

describe('Flugfunk', () => {
  it('keine englische Zeile wiederholt nur die Antwort', () => {
    const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, '')
    expect(cards.filter(c => 'en' in c && norm(c.en!) === norm(c.a)).map(c => c.id)).toEqual([])
  })
})

describe('Schwächen', () => {
  it('nur falsch beantwortete, bis sie wieder sitzen; häufigste zuerst', () => {
    let s = answer(answer(answer(s0, 'a', false, 0), 'b', false, 0), 'b', false, 0)
    s = answer(s, 'c', true, 0)
    expect(weakest([{ id: 'a' }, { id: 'b' }, { id: 'c' }], s).map(x => x.id)).toEqual(['b', 'a'])
    for (let i = 0; i < 3; i++) s = answer(s, 'a', true, 0)
    expect(weakest([{ id: 'a' }], s)).toEqual([])
  })
})

describe('Inhalte', () => {
  it('IDs eindeutig, 4 verschiedene Antworten, Fach und Lernstoff vorhanden', () => {
    const ids = [...questions, ...more, ...cards].map(x => x.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const q of [...questions, ...more]) {
      expect(new Set(q.a).size).toBe(4)
      expect(subjects.some(x => x.id === q.s)).toBe(true)
    }
    for (const sub of subjects) expect(questions.some(q => q.s === sub.id)).toBe(true)
  })
  it('Kapitel verweisen auf vorhandene Fragen, Bilder und Grafiken', () => {
    const ids = new Set([...questions, ...more].map(q => q.id))
    for (const c of chapters) for (const step of c.steps as { quiz?: string; card?: { fig?: string } }[]) {
      if (step.quiz) expect(ids.has(step.quiz)).toBe(true)
      if (step.card?.fig) expect(illustrations).toHaveProperty(step.card.fig)
      if (step.card) expect(step.card.fig).toBeTruthy()
    }
  })
})

describe('Lernkarten', () => {
  const card = (title: string) => ({ card: { nr: 1, title, points: [] } })
  const steps = [card('a'), { quiz: 'q1' }, card('b'), card('c'), { quiz: 'q2' }, { quiz: 'q3' }, card('d')]
  it('ist erst gelernt, wenn ihre Fragen richtig beantwortet sind', () => {
    expect(cardLearned(s0, steps, 'a')).toBe(false)
    expect(cardLearned(answer(s0, 'q1', false), steps, 'a')).toBe(false)
    expect(cardLearned(answer(s0, 'q1', true), steps, 'a')).toBe(true)
    expect(cardLearned(answer(answer(s0, 'q1', true), 'q1', false), steps, 'a')).toBe(false)
    const half = answer(s0, 'q2', true)
    expect(cardLearned(half, steps, 'b')).toBe(false)
    const both = answer(half, 'q3', true)
    expect(cardLearned(both, steps, 'b')).toBe(true)
    expect(cardLearned(both, steps, 'c')).toBe(true)
    expect(cardLearned(both, steps, 'd')).toBe(false)
  })
})
