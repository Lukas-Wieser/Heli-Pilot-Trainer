import { expect, test } from 'vitest'
import { pathChapters } from '../data'
import { episode } from './script'

test('Zusammenfassung nach je drei Karten, am Ende ein Rückblick', () => {
  const card = (n: number) => ({ card: { nr: n, title: `T${n}`, points: [`P${n}`], text: `Text ${n}` } })
  const e = episode({ id: 'x', s: '010', title: 'Thema', intro: 'Intro', steps: [1, 2, 3, 4].map(card) })
  expect(e.map(s => s.kind)).toEqual(['intro', 'card', 'card', 'card', 'summary', 'card', 'recap'])
  expect(e[4].lines).toEqual(['T1: P1', 'T2: P2', 'T3: P3'])
  expect(e.at(-1)!.lines).toHaveLength(4)
})

test('jede Karte im Lernpfad kommt in ihrer Folge vor', () => {
  for (const c of pathChapters)
    expect(episode(c).filter(s => s.kind === 'card')).toHaveLength(c.steps.filter(s => 'card' in s).length)
})
