import { describe, expect, it } from 'vitest'
import { Vector3 } from 'three'
import { Axes, LAGERLOS, Layout, point, rotor, VOLLGELENKIG } from './articulated'
import { ahead, Dir, DRIVER, HOLDER, LINK, RAD, scissor, span, UP } from './kinematics'
import { beam } from './head-lagerlos'
import { DAMPER } from './head-vollgelenkig'
import { decode, onCut, sliceX, split } from './mesh'
import lagerlos from './lagerlos.json'
import vollgelenkig from './vollgelenkig.json'

const deg = (x: number) => x / RAD
const around = [...Array(72)].map((_, i) => i * 5 * RAD)
const FRONT = new Vector3(0, 0, -1), REAR = new Vector3(0, 0, 1), LEFT = new Vector3(-1, 0, 0), RIGHT = new Vector3(1, 0, 0)
const near = (a: Vector3, b: Vector3, tol = 13) => expect(deg(a.angleTo(b))).toBeLessThan(tol)
/** Punkte einer Bohrung oder eines Bolzens mit Achse z */
const has = (mesh: string, x: number, y: number, r: number) => {
  const p = decode(mesh).attributes.position
  let n = 0
  for (let i = 0; i < p.count; i++) if (Math.abs(Math.hypot(p.getX(i) - x, p.getY(i) - y) - r) < 0.002) n++
  expect(n, `Bohrung bei ${x}, ${y}`).toBeGreaterThan(8)
}

describe.each([['Vollgelenkig', VOLLGELENKIG, 85.5], ['Lagerlos', LAGERLOS, 79.7]] as [string, Layout, number][])('%s', (_, layout, phase) => {
  const R = rotor(layout)
  // Beim lagerlosen Kopf sitzt das Steuerhorn an der Steuertüte und schwenkt mit, das koppelt etwas auf den Einstellwinkel
  const loose = layout.hornOnBlade ? 2.5 : 1
  function solve(right: number, forward: number, dir: Dir, collective = 0.4) {
    const swash = R.swashplate({ collective, right, forward }, dir)
    let tilt = UP
    for (let i = 0; i < 3; i++) tilt = R.steady(swash, tilt, dir, collective)
    const poses = around.map(psi => ({ psi, ...R.arm(psi, dir, swash, tilt, collective) }))
    const top = (k: 'pitch' | 'flap' | 'lag') => span(poses.reduce((a, b) => b[k] > a[k] ? b : a).psi, dir)
    return { swash, tilt, poses, top }
  }

  it('Verzug kleiner als 90°, je weiter außen das Gelenk', () => expect(deg(R.phase)).toBeCloseTo(phase, 0))
  it('Collective ändert alle Einstellwinkel gleich', () => {
    for (const [c, want] of [[0, 2], [1, 15]]) for (const dir of [1, -1] as Dir[]) {
      const { poses, tilt } = solve(0, 0, dir, c)
      for (const p of poses) expect(Math.abs(deg(p.pitch) - want)).toBeLessThan(0.35 * loose)
      expect(tilt.angleTo(UP)).toBeLessThan(1e-6)
    }
  })
  it('Rotorebene kippt zum Stick, höchster Punkt gegenüber, größter Einstellwinkel davor', () => {
    for (const [dir, r, f, max, high] of [[1, 0, 1, LEFT, REAR], [-1, 0, 1, RIGHT, REAR], [1, 1, 0, FRONT, LEFT], [-1, 1, 0, REAR, LEFT]] as [Dir, number, number, Vector3, Vector3][]) {
      const s = solve(r, f, dir)
      near(s.top('pitch'), max); near(s.top('flap'), high, 5)
      expect(deg(s.tilt.clone().setY(0).angleTo(new Vector3(r, 0, -f)))).toBeLessThan(2.5)
      expect(deg(s.tilt.angleTo(UP))).toBeGreaterThan(6.5); expect(deg(s.tilt.angleTo(UP))).toBeLessThan(8.8)
    }
  })
  it('höchster Punkt der Taumelscheibe liegt um den Versatz vor dem höchsten Punkt der Rotorebene', () => {
    for (const dir of [1, -1] as Dir[]) {
      const up = solve(0, 1, dir).swash.normal.clone().setY(0).negate().normalize()
      near(up, span(-R.shift, dir), 0.1) // hinten ist psi = 0
      expect(deg(R.shift)).toBeGreaterThan(20)
    }
  })
  it('Pitch Link bleibt starr, Schlagen allein ändert den Einstellwinkel kaum', () => {
    const s = solve(0.5, -0.7, 1)
    for (const p of s.poses) {
      expect(p.linkTop.distanceTo(p.linkBottom)).toBeCloseTo(LINK, 4)
      expect(p.linkBottom.distanceTo(s.swash.center)).toBeCloseTo(R.linkR, 6)
    }
    const swash = R.swashplate({ collective: 0.4, right: 0, forward: 0 }, 1), tilt = new Vector3(0, Math.cos(8 * RAD), -Math.sin(8 * RAD))
    const pitch = around.map(psi => R.arm(psi, 1, swash, tilt, 0.4).pitch)
    expect(deg(Math.max(...pitch) - Math.min(...pitch))).toBeLessThan(0.6 * loose)
  })
  it('Achsen rechtwinklig, Vorderkante bei positivem Einstellwinkel oben und in Drehrichtung', () => {
    for (const dir of [1, -1] as Dir[]) for (const p of solve(0, 0, dir, 1).poses) {
      for (const a of [p.shaft, p.sleeve, p.blade] as Axes[]) {
        expect(Math.abs(a.out.dot(a.lead)) + Math.abs(a.out.dot(a.top)) + Math.abs(a.lead.dot(a.top))).toBeLessThan(1e-9)
        for (const v of [a.out, a.lead, a.top]) expect(v.length()).toBeCloseTo(1, 9)
      }
      expect(p.sleeve.lead.y).toBeGreaterThan(0.2); expect(p.sleeve.lead.dot(ahead(p.psi, dir))).toBeGreaterThan(0.9)
    }
  })
  it('Blatt eilt nach dem höchsten Punkt am weitesten vor; Ausschläge bleiben im gebauten Bereich', () => {
    for (const dir of [1, -1] as Dir[]) near(solve(0, 1, dir).top('lag'), dir > 0 ? RIGHT : LEFT)
    for (const c of [0, 0.5, 1]) for (const a of around.filter((_, i) => i % 3 === 0)) for (const p of solve(Math.sin(a), Math.cos(a), 1, c).poses.filter((_, i) => i % 6 === 0)) {
      expect(deg(p.flap)).toBeGreaterThan(-8); expect(deg(p.flap)).toBeLessThan(15)
      expect(deg(p.lag)).toBeGreaterThan(-7); expect(deg(p.lag)).toBeLessThan(7)
      expect(deg(p.pitch)).toBeGreaterThan(-8.5); expect(deg(p.pitch)).toBeLessThan(25.5)
      if (layout === VOLLGELENKIG) {
        const l = point(p.sleeve, ...DAMPER.sleeve).distanceTo(point(p.blade, ...DAMPER.blade)) // Zylinder endet bei 0,70, Stange ist 0,86 lang
        expect(l).toBeGreaterThan(1.05); expect(l).toBeLessThan(1.4)
      } else {
        // Biegeträger endet genau auf der Achse der Steuertüte, die fest am Blatt sitzt
        const h = span(p.psi, 1), t = ahead(p.psi, 1), world = (v: Vector3) => h.clone().multiplyScalar(v.x).addScaledVector(t, v.y).addScaledVector(UP, v.z)
        const end = beam(2.4, p)
        expect(world(end.at).distanceTo(point(p.blade, 2.4 - R.flapR - R.lagS, 0))).toBeLessThan(0.006)
        expect(deg(world(end.along).angleTo(p.blade.out))).toBeLessThan(0.1); expect(deg(world(end.chord).angleTo(p.blade.lead))).toBeLessThan(0.1)
      }
    }
  })
  it('Scheren reichen auch mit dieser Taumelscheibe', () => {
    for (const spec of [HOLDER, DRIVER]) for (const collective of [0, 1]) for (const a of around) for (const psi of around) {
      if (spec === HOLDER && psi) continue
      const s = scissor(spec, R.swashplate({ collective, right: Math.sin(a), forward: Math.cos(a) }, 1), span(psi, 1))
      expect(s.b.distanceTo(s.elbow)).toBeCloseTo(spec.len, 6)
      expect(s.a.distanceTo(s.b)).toBeLessThan(1.95 * spec.len)
    }
  })
})

describe('Bauteile aus 3D Builds', () => {
  it('passen zu den Gelenkpunkten der Kinematik', () => {
    const m = vollgelenkig
    has(m.huelse, VOLLGELENKIG.lagS, 0, 0.07); has(m.huelse, ...DAMPER.sleeve, 0.03); has(m.blattanschluss, 0, 0, 0.07); has(m.blattanschluss, ...DAMPER.blade, 0.03)
    has(m.daempfer_zylinder, 0, 0, 0.03); has(m.daempfer_stange, 0, 0, 0.03)
    has(lagerlos.biegetraeger, 0.36, 0.11, 0.035)
    for (const s of [m.huelse_schnitt, lagerlos.steuertuete_schnitt]) expect(split(decode(s), onCut)[0].attributes.position.count).toBeGreaterThan(20)
  })
  it('Zerteilen entlang x erhält Fläche und Grenzen', () => {
    const area = (g: ReturnType<typeof decode>) => {
      const p = g.attributes.position, v = (k: number) => new Vector3(p.getX(k), p.getY(k), p.getZ(k))
      let a = 0
      for (let t = 0; t < p.count; t += 3) a += v(t + 1).sub(v(t)).cross(v(t + 2).sub(v(t))).length() / 2
      return a
    }
    const g = decode(lagerlos.biegetraeger), s = sliceX(g, [0.5, 0.7, 1.1, 1.5, 2]), p = s.attributes.position
    expect(area(s)).toBeCloseTo(area(g), 5)
    for (let t = 0; t < p.count; t += 3) for (const c of [0.5, 0.7, 1.1, 1.5, 2]) {
      const x = [0, 1, 2].map(k => p.getX(t + k))
      expect(x.every(v => v <= c + 1e-6) || x.every(v => v >= c - 1e-6)).toBe(true)
    }
  })
})
