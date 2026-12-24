import { describe, expect, it } from 'vitest'
import { fields } from './fields'
import { entries, EntryCase } from './entry'
import { angleDiff, approachRound, entryFrom, headwindRunway, isCorrect, lowiSteps, round } from './tasks'

let seed = 1
const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647

describe('Platzrundentrainer', () => {
  it('Platzrundenrichtungen sind zur angegebenen Seite stimmig', () => {
    // Himmelsrichtung, in die man von der Piste zum Gegenanflug abbiegt
    const side: Record<string, number> = { LOAN: 0, LOLH: 180, LOKF: 270, LOIJ: 45, LOIH: 315 }
    for (const f of fields) for (const r of f.runways) {
      const turn = r * 10 + (f.dir[r] === 'Links' ? -90 : 90)
      expect(angleDiff(turn, side[f.icao]), `${f.icao} ${r}`).toBeLessThanOrEqual(45)
    }
  })
  it('jede Runde hat eindeutige, lösbare Aufgaben', () => {
    for (let i = 0; i < 300; i++) for (const s of [...round(fields[i % fields.length], random), ...approachRound(random), ...lowiSteps()]) {
      expect(isCorrect(s, s.answer)).toBe(true)
      if (s.options) {
        expect(s.options).toContain(s.answer)
        expect(new Set(s.options).size).toBe(s.options.length)
      }
    }
  })
  it('Einflug: die Himmelsrichtung passt zur Lage der Platzrunde', () => {
    const at = (icao: string, runway: number, c: EntryCase) => entryFrom(fields.find(f => f.icao === icao)!, runway, c)
    expect(at('LOLH', 26, 'side')).toBe(170) // Platzrunde südlich
    expect(at('LOKF', 2, 'opposite')).toBe(110) // Platzrunde westlich, also von Osten
    expect(at('LOIJ', 31, 'begin')).toBe(310)
    expect(at('LOIJ', 31, 'final')).toBe(130)
    for (const e of Object.values(entries)) for (const w of e.ways) expect(e.wrong).not.toContain(w.answer)
  })
  it('wählt die Piste gegen den Wind', () => {
    expect(headwindRunway(fields[0], 100)).toBe(9)
    expect(headwindRunway(fields[0], 300)).toBe(27)
  })
  it('Kurs über 360 Grad hinweg', () => {
    const s = { kind: 'heading', info: '', question: '', answer: 360, tol: 10, unit: 'Grad', explain: '' }
    expect(isCorrect(s, 5)).toBe(true)
    expect(isCorrect(s, 340)).toBe(false)
  })
})
