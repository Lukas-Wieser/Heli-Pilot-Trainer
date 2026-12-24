import { describe, expect, it } from 'vitest'
import { Vector3 } from 'three'
import { ahead, blade, COLLECTIVE, CYCLIC, Dir, DRIVER, HOLDER, HORN, LINK, RAD, scissor, span, steadyDisc, swashplate, UNDERSLING } from './kinematics'

const flat = new Vector3(0, 1, 0)
const deg = (x: number) => x / RAD
const around = [...Array(72)].map((_, i) => i * 5 * RAD)

function solve(right: number, forward: number, dir: Dir, collective = 0.4) {
  const swash = swashplate({ collective, right, forward })
  const disc = steadyDisc(p => blade(p, dir, swash, flat).pitch, dir)
  const poses = around.map(psi => ({ psi, ...blade(psi, dir, swash, disc) }))
  const top = (k: 'pitch' | 'flap') => poses.reduce((a, b) => b[k] > a[k] ? b : a)
  return { swash, disc, poses, maxPitch: span(top('pitch').psi, dir), high: span(top('flap').psi, dir) }
}
const near = (a: Vector3, b: Vector3) => expect(deg(a.angleTo(b))).toBeLessThan(6)
const FRONT = new Vector3(0, 0, -1), REAR = new Vector3(0, 0, 1), LEFT = new Vector3(-1, 0, 0), RIGHT = new Vector3(1, 0, 0)

describe('Rotorkopf', () => {
  it('Collective ändert alle Einstellwinkel gleich, unabhängig vom Azimut', () => {
    for (const [c, want] of [[0, COLLECTIVE[0]], [1, COLLECTIVE[1]]]) {
      const { poses, disc } = solve(0, 0, 1, c)
      for (const p of poses) expect(Math.abs(deg(p.pitch - want))).toBeLessThan(0.3)
      expect(disc.angleTo(flat)).toBeLessThan(1e-6)
    }
  })
  it('Stick vor, gegen den Uhrzeigersinn: größter Winkel links, höchster Punkt hinten (FAA HFH Kap. 2)', () => {
    const s = solve(0, 1, 1); near(s.maxPitch, LEFT); near(s.high, REAR)
  })
  it('Stick vor, im Uhrzeigersinn: größter Winkel rechts, höchster Punkt hinten', () => {
    const s = solve(0, 1, -1); near(s.maxPitch, RIGHT); near(s.high, REAR)
  })
  it('Stick rechts, gegen den Uhrzeigersinn: größter Winkel vorn, höchster Punkt links', () => {
    const s = solve(1, 0, 1); near(s.maxPitch, FRONT); near(s.high, LEFT)
  })
  it('Rotorebene stellt sich parallel zur Taumelscheibe ein', () => {
    for (const dir of [1, -1] as Dir[]) for (const [r, f] of [[0, 1], [1, 0], [-0.6, -0.6], [0.3, -0.8]]) {
      const { swash, disc } = solve(r, f, dir)
      expect(deg(disc.angleTo(swash.normal))).toBeLessThan(0.5)
      expect(deg(disc.angleTo(flat))).toBeCloseTo(deg(CYCLIC) * Math.min(1, Math.hypot(r, f)), 0)
    }
  })
  it('Pitch Link bleibt starr, das Blatt dreht nach vorn', () => {
    for (const p of solve(0.5, 0.5, 1).poses) expect(p.linkTop.distanceTo(p.linkBottom)).toBeCloseTo(LINK, 4)
    near(ahead(0, 1), RIGHT)
  })
  it('Blattachsen sind um den Einstellwinkel verdreht, Vorderkante oben, Hebelende am Pitch Link', () => {
    for (const c of [0, 1]) for (const dir of [1, -1] as Dir[]) for (const p of solve(0, 0, dir, c).poses) {
      expect(deg(Math.asin(p.chord.y))).toBeCloseTo(deg(p.pitch), 1)
      expect(p.chord.y).toBeGreaterThan(0)
      expect(Math.abs(p.chord.dot(p.normal)) + Math.abs(p.chord.dot(p.r)) + Math.abs(p.normal.dot(p.r))).toBeLessThan(1e-9)
      expect(p.at.clone().addScaledVector(p.chord, HORN).addScaledVector(p.normal, UNDERSLING).distanceTo(p.linkTop)).toBeLessThan(1e-9)
    }
  })
  it('Scheren reichen im ganzen Steuerbereich, Arme bleiben gleich lang und knicken nach außen', () => {
    for (const spec of [HOLDER, DRIVER]) for (const collective of [0, 0.5, 1]) for (const a of around) for (const size of [0, 1]) for (const psi of around) {
      if (spec === HOLDER && psi) continue // steht fest hinten
      const out = span(psi, 1), swash = swashplate({ collective, right: size * Math.sin(a), forward: size * Math.cos(a) })
      const s = scissor(spec, swash, out)
      expect(s.a.distanceTo(s.elbow)).toBeCloseTo(spec.len, 6)
      expect(s.b.distanceTo(s.elbow)).toBeCloseTo(spec.len, 6)
      expect(s.a.distanceTo(s.b)).toBeLessThan(1.93 * spec.len) // nie ganz gestreckt
      expect(s.elbow.dot(out)).toBeGreaterThan((s.a.dot(out) + s.b.dot(out)) / 2 + 0.1)
    }
  })
})
