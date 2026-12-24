import { describe, expect, it } from 'vitest'
import { duration, flightTime, isRight, kinds, makeTask, pickKind, Kind } from './calc'
import { parseDuration, parseNumber } from './parse'

describe('Aufgaben', () => {
  it('Faustformeln liegen immer innerhalb der Toleranz', () => {
    const factor = { ftm: 0.3, mft: 3.3, fpmms: 1 / 200, msfpm: 200, nmkm: 1.8, kmnm: 0.55 }
    for (const kind of Object.keys(kinds) as Kind[]) for (let i = 0; i < 200; i++) {
      const t = makeTask(kind)
      if (kind !== 'time') expect(isRight(t, t.value * factor[kind])).toBe(true)
    }
  })
  it('3 NM bei 70 kt', () => {
    const t = flightTime(3, 70)
    expect(duration(t.exact)).toBe('2 Minuten 34 Sekunden')
    expect(isRight(t, 150)).toBe(true)
    expect(isRight(t, 180)).toBe(false)
    expect(duration(flightTime(100, 100).exact)).toBe('1 Stunde')
  })
  it('schwache Arten kommen öfter', () => {
    const log = { ftm: [true, true], mft: [false, false] }
    expect(pickKind(['ftm', 'mft'], log, () => 0.3)).toBe('mft')
  })
})

describe('Eingaben', () => {
  it('Zahlen', () => {
    expect(parseNumber('1.500')).toBe(1500)
    expect(parseNumber('1,5')).toBe(1.5)
    expect(parseNumber('etwa 760 Meter')).toBe(760)
    expect(parseNumber('zweitausendfünfhundert Fuß')).toBe(2500)
    expect(parseNumber('eins komma fünf Meter pro Sekunde')).toBe(1.5)
    expect(parseNumber('zweieinhalb')).toBe(2.5)
    expect(parseNumber('5 m/s')).toBe(5)
    expect(parseNumber('weiter')).toBeNull()
    expect(parseNumber('Höhe')).toBeNull()
  })
  it('Zeiten', () => {
    expect(parseDuration('2:30')).toBe(150)
    expect(parseDuration('2,5')).toBe(150)
    expect(parseDuration('zwei Minuten dreißig')).toBe(150)
    expect(parseDuration('zweieinhalb Minuten')).toBe(150)
    expect(parseDuration('150 Sekunden')).toBe(150)
    expect(parseDuration('eine halbe Stunde')).toBe(1800)
    expect(parseDuration('eine Stunde zwanzig')).toBe(4800)
    expect(parseDuration('1:20', true)).toBe(4800)
    expect(parseDuration('Flugzeit')).toBeNull()
  })
})
