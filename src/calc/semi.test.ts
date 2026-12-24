import { describe, expect, it } from 'vitest'
import { fits, isEast, kinds, Kind, levelName, lowest, makeTask } from './semi'
import { matchAnswer } from '../voice/commands'

describe('Halbkreisflugregel', () => {
  it('Grenzen und Stufen nach SERA Anlage 3', () => {
    expect([0, 179, 180, 359, 360].map(isEast)).toEqual([true, true, false, false, true])
    expect(fits(90, 3500) && fits(90, 11500) && fits(270, 4500) && fits(270, 10500)).toBe(true)
    expect(fits(90, 4500) || fits(270, 5500) || fits(90, 5000) || fits(270, 2500)).toBe(false)
    expect([9500, 10500, 12500].map(levelName)).toEqual(['9500 ft', 'FL 105', 'FL 125'])
    expect(lowest(90, 400)).toBe(3500)
    expect(lowest(270, 3800)).toBe(8500)
  })
  it('jede Aufgabe hat genau eine richtige Antwort', () => {
    const ft = (s: string) => s.startsWith('FL') ? Number(s.slice(3)) * 100 : Number(s.replace(/\D/g, ''))
    for (const kind of Object.keys(kinds) as Kind[]) for (let i = 0; i < 500; i++) {
      const t = makeTask(kind), c = t.solved.course!
      expect(new Set(t.options).size).toBe(t.options.length)
      if (['level', 'variation', 'wind'].includes(kind)) expect(t.options.map(o => fits(c, ft(o)))).toEqual([true, false, false, false])
      if (kind === 'half') expect(t.options.map(o => fits(parseInt(o), t.solved.level!))).toEqual([true, false, false, false])
      if (kind === 'lowest') {
        const ok = t.options.map(ft).filter(x => fits(c, x) && x > t.given.terrain! + 3000)
        expect(Math.min(...ok)).toBe(ft(t.options[0]))
      }
      if (kind === 'ifr') expect(t.options.map(o => ft(o) % 1000 === 0 && (ft(o) / 1000 % 2 === 1) === isEast(c))).toEqual([true, false, false, false])
      if (kind === 'wind') expect(isEast(t.given.heading!)).not.toBe(isEast(c))
    }
  })
  it('gesprochene Antworten', () => {
    const o = ['FL 115', 'FL 125', 'FL 110', 'FL 120']
    expect(matchAnswer('Flugfläche 115', o)).toBe(0)
    expect(matchAnswer('Flugfläche eins zwei fünf', o)).toBe(1)
    expect(matchAnswer('6500 Fuß', ['5500 ft', '6500 ft', '5000 ft', '6000 ft'])).toBe(1)
    expect(matchAnswer('sechstausendfünfhundert', ['5500 ft', '6500 ft', '5000 ft', '6000 ft'])).toBe(1)
    expect(matchAnswer('null vier fünf', ['200°', '045°', '270°', '359°'])).toBe(1)
    expect(matchAnswer('nein', ['Ja, sie gilt', 'Nein, noch nicht'])).toBe(1)
  })
})
