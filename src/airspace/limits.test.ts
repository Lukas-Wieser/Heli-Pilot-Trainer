import { describe, expect, it } from 'vitest'
import luftraum from '../content/luftraum.json'
import { Airspace, inPolygon, msl, parseLimit } from './limits'

const spaces = luftraum.spaces as unknown as Airspace[]
const at = (lon: number, lat: number) => spaces.filter(s => inPolygon([lon, lat], s.poly))

describe('Lufträume', () => {
  it('liest Höhen', () => {
    expect(parseLimit('GND')).toEqual({ ft: 0, ref: 'agl' })
    expect(parseLimit('1000 FT AGL')).toEqual({ ft: 1000, ref: 'agl' })
    expect(parseLimit('FL 245')).toEqual({ ft: 24500, ref: 'fl' })
    expect(parseLimit('4500 FT')).toEqual({ ft: 4500, ref: 'msl' })
    expect(parseLimit('7500 FT AMSL but at least 1000 FT AGL')).toEqual({ ft: 7500, ref: 'msl', min: 1000 })
  })
  it('rechnet Grenzen über Grund auf das Gelände', () => {
    expect(msl({ ft: 1000, ref: 'agl' }, 1500)).toBe(2500)
    expect(msl({ ft: 7500, ref: 'msl', min: 1000 }, 7000)).toBe(8000)
  })
  it('hat am Flughafen Wien die Kontrollzone vom Boden bis 2500 ft', () => {
    const ctr = at(16.57, 48.11).find(s => s.group === 'ctr')!
    expect(ctr.name).toBe('CTR LOWW')
    expect(ctr.ceil).toEqual({ ft: 2500, ref: 'msl' })
  })
})
