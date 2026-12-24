import { describe, expect, it } from 'vitest'
import { detect, inputs, Pad, read } from './joystick'

const pad = (id: string, axes: number[], buttons: number[] = []): Pad => ({ id, axes, buttons: buttons.map(value => ({ value })) })

describe('Joystick', () => {
  it('ordnet Achsen auf zwei Geräten getrennt zu, Bewegungsrichtung ist positiv', () => {
    const rest = new Map<string, number>()
    expect(detect(rest, inputs([pad('stick', [0, 0]), pad('hebel', [1])]))).toBeUndefined()
    const coll = detect(rest, inputs([pad('stick', [0.1, 0]), pad('hebel', [-0.2])]))!
    expect(coll).toMatchObject({ id: 'hebel', index: 0, invert: true })
    const cyc = detect(new Map(rest), inputs([pad('stick', [0.9, 0]), pad('hebel', [1])]))!
    expect(cyc).toMatchObject({ id: 'stick', index: 0, invert: false })
    expect(read({ right: cyc, collective: coll }, inputs([pad('stick', [1, 0]), pad('hebel', [-1])]))).toEqual({ right: 1, collective: 1 })
  })
  it('unterscheidet baugleiche Geräte', () => {
    const b = { id: 'x', nth: 1, kind: 'axis' as const, index: 0, invert: false }
    expect(read({ right: b }, inputs([pad('x', [-1]), null, pad('x', [1])]))).toEqual({ right: 1 })
  })
  it('Totzone, Trigger und Kreisbegrenzung', () => {
    const axis = (index: number) => ({ id: 's', nth: 0, kind: 'axis' as const, index, invert: false })
    const all = { right: axis(0), forward: axis(1), collective: { ...axis(0), kind: 'button' as const } }
    expect(read(all, inputs([pad('s', [0.03, -0.02], [0.25])]))).toEqual({ right: 0, forward: 0, collective: 0.25 })
    const corner = read(all, inputs([pad('s', [1, 1], [0])]))
    expect(Math.hypot(corner.right!, corner.forward!)).toBeCloseTo(1)
  })
  it('lässt fehlende Geräte aus', () => {
    expect(read({ right: { id: 'weg', nth: 0, kind: 'axis', index: 0, invert: false } }, inputs([]))).toEqual({})
  })
})
