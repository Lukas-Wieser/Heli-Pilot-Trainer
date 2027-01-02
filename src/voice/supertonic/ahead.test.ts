import { describe, expect, it } from 'vitest'
import { enough } from './ahead'

const open = (...s: number[]) => s.map(seconds => ({ seconds, cached: false }))

describe('Vorlauf', () => {
  it('startet auf schnellen Geräten sofort, wenn nichts Langes folgt', () =>
    expect(enough({ ready: 3, factor: 0.4, rest: open(4, 4) })).toBe(true))
  it('wartet vor einem langen Satz nach einem kurzen', () =>
    expect(enough({ ready: 1, factor: 0.5, rest: open(8) })).toBe(false))
  it('braucht auf langsamen Geräten mehr Vorlauf, je länger der Rest ist', () => {
    expect(enough({ ready: 10, factor: 1.5, rest: open(5) })).toBe(true)
    expect(enough({ ready: 10, factor: 1.5, rest: open(5, 5, 5, 5, 5, 5) })).toBe(false)
  })
  it('rechnet fertige Sätze nicht mit', () =>
    expect(enough({ ready: 1, factor: 2.5, rest: [{ seconds: 9, cached: true }, ...open(3)] })).toBe(true))
})
