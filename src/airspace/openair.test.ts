import { describe, expect, it } from 'vitest'
import { inPolygon, msl, parseLimit, parseOpenAir, parsePoint } from './openair'

describe('OpenAir', () => {
  it('liest Höhen', () => {
    expect(parseLimit('GND')).toEqual({ ft: 0, ref: 'agl' })
    expect(parseLimit('1000ft AGL')).toEqual({ ft: 1000, ref: 'agl' })
    expect(parseLimit('1000 GND')).toEqual({ ft: 1000, ref: 'agl' })
    expect(parseLimit('FL195')).toEqual({ ft: 19500, ref: 'fl' })
    expect(parseLimit('9500 ft MSL')).toEqual({ ft: 9500, ref: 'msl' })
    expect(parseLimit('4500')).toEqual({ ft: 4500, ref: 'msl' })
    expect(parseLimit('300 m AGL')).toEqual({ ft: 984, ref: 'agl' })
  })
  it('liest Koordinaten in beiden Schreibweisen', () => {
    expect(parsePoint('48:30:00 N 016:15:00 E')).toEqual([16.25, 48.5])
    expect(parsePoint('48:30.000N 16:15.000E')).toEqual([16.25, 48.5])
  })
  it('liest Vieleck, Kreis und Bogen', () => {
    const [a, b, c] = parseOpenAir(`* Kommentar
AC D
AN CTR TEST
AL GND
AH 4500ft MSL
DP 48:00:00 N 016:00:00 E
DP 48:00:00 N 017:00:00 E
DP 49:00:00 N 017:00:00 E

AC R
AN Kreis
AL 1000 AGL
AH FL95
V X=48:00:00 N 016:00:00 E
DC 5

AC C
AN Bogen
AL FL125
AH FL195
V X=48:00:00 N 016:00:00 E
V D=-
DB 48:05:00 N 016:00:00 E, 47:55:00 N 016:00:00 E
`)
    expect(a).toMatchObject({ cls: 'D', name: 'CTR TEST', ceil: { ft: 4500, ref: 'msl' } })
    expect(inPolygon([16.8, 48.2], a.poly)).toBe(true)
    expect(inPolygon([16.1, 48.8], a.poly)).toBe(false)
    expect(inPolygon([16, 48.08], b.poly)).toBe(true)   // 5 NM = 9,3 km
    expect(inPolygon([16, 48.09], b.poly)).toBe(false)
    expect(Math.max(...c.poly.map(p => p[0]))).toBeLessThan(16.001) // gegen den Uhrzeigersinn: Westseite
  })
  it('rechnet AGL auf das Gelände', () => {
    expect(msl({ ft: 1000, ref: 'agl' }, 1500)).toBe(2500)
    expect(msl({ ft: 4500, ref: 'msl' }, 1500)).toBe(4500)
  })
})
