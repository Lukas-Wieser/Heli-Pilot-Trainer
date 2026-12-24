import { describe, expect, it } from 'vitest'
import { answer, State } from '../store'
import { known, next, sentences, texts, whole } from './translate'

const empty: State = { progress: {}, exams: [], done: {}, calc: {} }

describe.skipIf(!texts.length)('Übersetzungstexte', () => {
  it('alle Texte vollständig, Satz für Satz gegenübergestellt', () => {
    expect(texts.filter(t => t.level === 'EFZ').map(t => t.n)).toEqual(Array.from({ length: 32 }, (_, i) => i + 1))
    expect(texts.filter(t => t.level === 'AFZ').map(t => t.n)).toEqual(Array.from({ length: 33 }, (_, i) => i + 1))
    for (const p of texts.flatMap(t => t.pairs)) expect(p.en.length && p.de.length).toBeTruthy()
  })
  it('ein gewählter Text läuft der Reihe nach, Gelerntes fällt weg', () => {
    const [first, second, third] = sentences(texts[0])
    expect(next('EFZ 1', false, empty).id).toBe(first.id)
    expect(next('EFZ 1', false, empty, first).id).toBe(second.id)
    const s = answer(empty, second.id, true)
    expect(next('EFZ 1', false, s, first).id).toBe(third.id)
  })
  it('der ganze Text gilt als gelernt, wenn alle Sätze sitzen', () => {
    const u = whole(texts[0])
    const s = u.ids.reduce((state, id) => answer(state, id, true), empty)
    expect(known(u, s)).toBe(true)
    for (let i = 0; i < 20; i++) expect(next('EFZ', true, s).id).not.toBe(u.id)
  })
})
