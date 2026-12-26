import { describe, expect, it } from 'vitest'
import { answer, empty, State } from '../store'
import { merge, replaced, same, stamp } from './merge'

const calc = (s: State, ok: boolean, now: number) => stamp(s, { ...s, calc: { ...s.calc, ftm: [...(s.calc.ftm ?? []), ok] } }, now)

describe('Zusammenführen', () => {
  it('behält Antworten beider Geräte, je Karte gewinnt die neuere', () => {
    const phone = answer(answer(empty(), 'a', true, 10), 'b', true, 40)
    const pc = answer(answer(empty(), 'b', false, 20), 'c', true, 30)
    const m = merge(phone, pc)
    expect(Object.keys(m.progress).sort()).toEqual(['a', 'b', 'c'])
    expect(m.progress.b.box).toBe(1)
    expect(same(m, merge(pc, phone))).toBe(true)
    expect(same(m, merge(m, pc))).toBe(true)
  })
  it('Trainer-Verlauf: der zuletzt geänderte gewinnt', () => {
    const a = calc(calc(empty(), true, 10), true, 20), b = calc(empty(), false, 30)
    expect(merge(a, b).calc.ftm).toEqual([false])
    expect(merge(b, a).calc.ftm).toEqual([false])
  })
  it('Zurücksetzen gilt auch für das andere Gerät, Neueres danach bleibt', () => {
    const old = calc(answer(empty(), 'a', true, 10), true, 10)
    const later = answer(old, 'b', true, 60)
    const m = merge({ ...empty(), reset: 50 }, later)
    expect(Object.keys(m.progress)).toEqual(['b'])
    expect(m.calc.ftm).toBeUndefined()
  })
  it('Import ersetzt den Stand in der Cloud', () => {
    const cloud = answer(answer(empty(), 'a', true, 10), 'b', true, 20)
    const m = merge(replaced(answer(empty(), 'a', false, 5), 100), cloud)
    expect(Object.keys(m.progress)).toEqual(['a'])
    expect(m.progress.a.box).toBe(0)
  })
  it('alte Stände ohne Zeitstempel: öfter beantwortet gewinnt', () => {
    const p = (right: number) => ({ ...empty(), progress: { a: { box: right, due: 0, right, wrong: 0 } } })
    expect(merge(p(1), p(3)).progress.a.right).toBe(3)
  })
  it('leere Felder zählen beim Vergleich nicht', () => {
    expect(same(empty(), merge(empty(), empty()))).toBe(true)
  })
})
