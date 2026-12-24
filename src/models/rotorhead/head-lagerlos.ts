import { CylinderGeometry, Mesh, Vector3 } from 'three'
import { ArmPose, Axes, LAGERLOS, point, rotor } from './articulated'
import { tipPlane } from './head-vollgelenkig'
import { span } from './kinematics'
import meshes from './lagerlos.json'
import { flexible, library, onCut, onHorn, sliceX, split } from './mesh'
import { above, common, hubAxes, linkAxes, plateAxes, put, rig } from './rig'
import { Head, Kit, TIP } from './scene'

const { blades: BLADES, flapR, lagS, lead, ...R } = rotor(LAGERLOS)
const TURN = 2 * Math.PI / BLADES
/** Elastische Zonen des Biegeträgers ab Drehachse: Die gedachte Schlag- bzw. Schwenkachse liegt jeweils in der Mitte. */
export const FLAP_ZONE = [flapR - 0.17, flapR + 0.17], SOFT_ZONE = [flapR + lagS - 0.51, flapR + lagS + 0.51]
const PAD = 0.94 // Sitz der Dämpfer

/**
 * Form des Biegeträgers in Achsen der Nabe (x nach außen, y Vorderkante, z oben): biegt sich in der Schlagzone nach oben,
 * verdreht sich und biegt sich seitlich in der zweiten Zone. Liefert den Ort auf der Mittellinie und die Achsen des Querschnitts.
 */
export function beam(x: number, { flap, pitch, lag }: Pick<ArmPose, 'flap' | 'pitch' | 'lag'>) {
  const part = (z: number[]) => Math.min(1, Math.max(0, (x - z[0]) / (z[1] - z[0])))
  const f = flap * part(FLAP_ZONE), len = FLAP_ZONE[1] - FLAP_ZONE[0], bow = part(FLAP_ZONE) * len, beyond = Math.max(0, x - FLAP_ZONE[1])
  const arc = Math.abs(f) < 1e-6 ? [bow, 0] : [Math.sin(f) / f * bow, (1 - Math.cos(f)) / f * bow]
  const out = new Vector3(Math.cos(f), 0, Math.sin(f)), up = new Vector3(-Math.sin(f), 0, Math.cos(f)), y = new Vector3(0, 1, 0)
  const at = new Vector3(Math.min(x, FLAP_ZONE[0]) + arc[0], 0, arc[1]).addScaledVector(out, beyond)
  const k = part(SOFT_ZONE), soft = SOFT_ZONE[1] - SOFT_ZONE[0], z = lag * k, a = pitch * k
  const side = y.clone().multiplyScalar(Math.cos(pitch)).addScaledVector(up, Math.sin(pitch)) // geschwenkt wird quer zur verstellten Hochachse
  at.addScaledVector(side, soft / 2 * k * k * lag + Math.max(0, x - SOFT_ZONE[1]) * Math.sin(lag))
  const along = out.multiplyScalar(Math.cos(z)).addScaledVector(side, Math.sin(z))
  const chord = y.multiplyScalar(Math.cos(a)).addScaledVector(up, Math.sin(a))
  chord.addScaledVector(along, -chord.dot(along)).normalize()
  return { at, along, chord, top: new Vector3().crossVectors(along, chord) }
}

/** Lagerloser Vierblattkopf mit Biegeträgern und Steuertüten, Bauteile aus cad/lagerlos (3D Builds). */
export function lagerlos(kit: Kit): Head {
  const { mat, mesh } = kit, { posed, steel, brackets, foil, show } = rig(kit), geo = library(meshes)
  const hubM = mat('nabe', '#93a3bb', 0.75, 0.36), boltM = mat('nabe', '#d5dde9', 0.95, 0.2)
  const red = mat('schlagzone', '#e5484d', 0.1, 0.5), gold = mat('drillzone', '#f2c230', 0.1, 0.5)
  const cuffM = mat('steuertuete', '#3f97d6', 0.15, 0.42), cuffCut = mat('steuertuete', '#a8dcff', 0.1, 0.6)
  const rubber = mat('daempfer', '#6d5b8f', 0.1, 0.7), hornM = mat('blatthebel', '#b48cff', 0.45, 0.35)
  const linkM = mat('pitchlink', '#ff6f91', 0.45, 0.35), teal = mat('drehend', '#38d6c4', 0.35, 0.35)

  const drivers = [lead + TURN / 2, lead + TURN / 2 + Math.PI]
  const hub = posed(), plate = posed()
  mesh(hub, 'nabe', geo('nabe'), hubM)
  mesh(hub, 'mast', common('mastmutter'), steel)
  mesh(hub, 'mast', new CylinderGeometry(0.128, 0.128, 0.36, 40).rotateX(Math.PI / 2), steel, 0, 0, 0.18)
  mesh(plate, 'drehend', geo('drehscheibe'), teal)
  brackets(hub, drivers, steel)

  const cuts = Array.from({ length: 34 }, (_, i) => 0.47 + i * 0.055)
  const [inner, outer] = split(sliceX(geo('biegetraeger'), [...cuts, 0.86].sort((a, b) => a - b)), tri => tri.every(c => c[0] < 0.8605))
  const isHorn = onHorn({ low: -0.07, high: 0.07, r: 0.283, start: 0.86, end: 1.2 })
  const [horn, shell] = split(geo('steuertuete'), isHorn), [face, open] = split(geo('steuertuete_schnitt'), onCut)
  const [hornFace, shellFace] = split(face, isHorn), [hornOpen, shellOpen] = split(open, isHorn)

  const arms = Array.from({ length: BLADES }, (_, i) => {
    const root = posed(), cuff = posed(), link = posed()
    const flex = [flexible(inner), flexible(outer)], pads = [1, -1].map(side => ({ side, ...flexible(geo('daempfer')) }))
    mesh(root, 'schlagzone', flex[0].g, red); mesh(root, 'drillzone', flex[1].g, gold)
    for (const p of pads) mesh(root, 'daempfer', p.g, rubber)
    for (const y of [0.11, -0.11]) mesh(root, 'nabe', geo('nabenbolzen'), boltM, 0.36, y)
    // Die Steuertüte ist fest mit dem Blatt verbunden, ihr Netz zählt ab der Drehachse
    const x0 = -flapR - lagS, on = (part: 'steuertuete' | 'blatthebel', g: typeof horn, m: typeof cuffM) => mesh(cuff, part, g, m, x0)
    const whole: Mesh[] = [on('steuertuete', shell, cuffM), on('blatthebel', horn, hornM)]
    const section: Mesh[] = [on('steuertuete', shellOpen, cuffM), on('steuertuete', shellFace, cuffCut), on('blatthebel', hornOpen, hornM), on('blatthebel', hornFace, hornM)]
    foil(cuff, x0 + 2.62, x0 + TIP, !i)
    mesh(link, 'pitchlink', geo('pitch_link'), linkM)
    return { root, cuff, link, whole, section, flex, pads }
  })

  function bend(a: (typeof arms)[number], p: ArmPose, base: Axes) {
    for (const f of a.flex) f.shape(memo(x => beam(x, p)))
    // Dämpfer: innen am Biegeträger, außen an der Steuertüte; dazwischen schert der Gummi
    const seat = beam(PAD, p), local = (v: Vector3) => new Vector3(v.dot(base.out), v.dot(base.lead), v.dot(base.top))
    const shell = { at: local(p.blade.at), x: local(p.blade.out), y: local(p.blade.lead), z: local(p.blade.top) }
    const s = new Vector3(), q = new Vector3(), n = new Vector3(), m = new Vector3()
    for (const pad of a.pads) pad.shape((x, y0, z0) => {
      const z = z0 * pad.side, y = y0 * pad.side, k = Math.min(1, Math.max(0, (Math.abs(z) - 0.05) / 0.073))
      s.copy(seat.at).addScaledVector(seat.along, x - PAD).addScaledVector(seat.chord, y).addScaledVector(seat.top, z)
      q.copy(shell.at).addScaledVector(shell.x, x - flapR - lagS).addScaledVector(shell.y, y).addScaledVector(shell.z, z)
      return [s.lerp(q, k), seat.along, n.copy(seat.chord).multiplyScalar(pad.side), m.copy(seat.top).multiplyScalar(pad.side)]
    })
  }

  let poses: ArmPose[] = [], driver = new Vector3()
  return {
    swashplate: R.swashplate,
    steady: R.steady,
    sample: R.arm,
    plane: tipPlane(flapR),
    drivers,
    pose(psi, dir, swash, disc, coll, cut) {
      driver = span(psi + drivers[0], dir)
      put(hub, hubAxes(psi, dir)); put(plate, plateAxes(swash, psi, dir))
      poses = arms.map((a, i) => {
        const az = psi + i * TURN, p = R.arm(az, dir, swash, disc, coll), base = hubAxes(az, dir)
        put(a.root, base); put(a.cuff, p.blade); put(a.link, linkAxes(p.linkBottom, p.linkTop, az, dir))
        bend(a, p, base)
        show(a.whole, a.section, cut)
        return p
      })
      return poses
    },
    partPoint(part) {
      const p = poses[0]
      switch (part) {
        case 'nabe': return new Vector3(0, 0.5, 0)
        case 'schlagzone': return point(p.shaft, 0.05, 0, 0.35)
        case 'drillzone': return point(p.sleeve, lagS, 0, 0.4)
        case 'steuertuete': return point(p.blade, 0.1, 0, 0.42)
        case 'daempfer': return point(p.shaft, PAD - flapR, 0, 0.4)
        case 'blatt': return point(p.blade, 1.6, 0, 0.35)
        case 'blatthebel': return above(p.linkTop)
        case 'pitchlink': return p.linkTop.clone().lerp(p.linkBottom, 0.5)
        case 'mitnehmer': return driver.clone().setY(-1.35)
      }
    },
  }
}

/** Querschnitte wiederholen sich in vielen Punkten, daher je x nur einmal rechnen. */
function memo(at: (x: number) => ReturnType<typeof beam>) {
  const known = new Map<number, ReturnType<typeof beam>>(), s = new Vector3()
  return (x: number, y: number, z: number): [Vector3, Vector3, Vector3, Vector3] => {
    let b = known.get(x)
    if (!b) known.set(x, b = at(x))
    return [s.copy(b.at).addScaledVector(b.chord, y).addScaledVector(b.top, z), b.along, b.chord, b.top]
  }
}
