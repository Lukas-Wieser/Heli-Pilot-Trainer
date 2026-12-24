import { describe, expect, it } from 'vitest'
import { shuffle } from '../store'
import { parseBearing } from '../calc/parse'
import { bearingTask, codes, codeTask, convert, deg, pairs, position } from './qcodes'

describe('Peilungen', () => {
  it('Beispiel: QDR 090, Variation 5° East', () => {
    expect(convert(90, 'QDR', 'QDM', 5)).toBe(270)
    expect(convert(90, 'QDR', 'QTE', 5)).toBe(95)
    expect(convert(90, 'QDR', 'QUJ', 5)).toBe(275)
  })
  it('West wird umgekehrt gerechnet und läuft über Nord', () => {
    expect(convert(3, 'QTE', 'QDR', -5)).toBe(8)
    expect(convert(3, 'QDR', 'QTE', -5)).toBe(358)
    expect(deg(0)).toBe('360°')
  })
  it('jede Aufgabe lässt sich zurückrechnen', () => {
    for (const p of pairs) for (let i = 0; i < 50; i++) {
      const t = bearingTask(p)
      expect(convert(t.exact, t.to, t.from, t.variation)).toBe(t.value % 360)
      expect(convert(position(t).qdr, 'QDR', t.to, t.variation)).toBe(t.exact)
    }
  })
  it('versteht gesprochene Kurse', () => {
    expect(parseBearing('zwo sieben null')).toBe(270)
    expect(parseBearing('null neun null Grad')).toBe(90)
    expect(parseBearing('zweihundertsiebzig')).toBe(270)
    expect(parseBearing('095°')).toBe(95)
    expect(parseBearing('2 7 0')).toBe(270)
    expect(parseBearing('dreihundertsechzig')).toBe(360)
    expect(parseBearing('400')).toBeNull()
    expect(parseBearing('weiter')).toBeNull()
  })
})

describe('Codes', () => {
  it('vier verschiedene Antworten, eine richtig', () => {
    for (const item of codes) for (const reverse of [false, true]) {
      const t = codeTask(item, reverse, shuffle)
      expect(new Set(t.options).size).toBe(4)
      expect(t.options).toContain(t.right)
    }
  })
})
