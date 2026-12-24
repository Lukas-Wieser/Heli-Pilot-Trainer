import { CylinderGeometry, Mesh, Vector3 } from 'three'
import type { Axes } from './articulated'
import { ahead, blade, BladePose, flapAngle, PRECONE, span, steadyDisc, swashplate, UNDERSLING, UP } from './kinematics'
import { flexible, library, onCut, onHorn, split, twist } from './mesh'
import meshes from './halbstarr.json'
import { above, common, hubAxes, linkAxes, plateAxes, put, rig } from './rig'
import { Head, Kit, TIP } from './scene'

const drivers = [0, Math.PI]

/** Halbstarrer Zweiblattkopf mit tief aufgehängter Wippe, Bauteile aus cad/halbstarr (3D Builds). */
export function halbstarr(kit: Kit): Head {
  const { mat, mesh } = kit, { posed, steel, brackets, foil, show } = rig(kit), geo = library(meshes)
  const red = mat('schlaggelenk', '#e5484d', 0.5, 0.32), yoke = mat('nabe', '#93a3bb', 0.75, 0.36)
  const sleeveM = mat('verstelllager', '#3f97d6', 0.4, 0.38), sleeveCut = mat('verstelllager', '#a8dcff', 0.1, 0.6)
  const shaftM = mat('verstelllager', '#c9d1dc', 0.9, 0.26), shaftCut = mat('verstelllager', '#f2f5f9', 0.1, 0.6), bearingM = mat('verstelllager', '#dfe6f0', 0.95, 0.2)
  const tieM = mat('zugelement', '#6fdc7c', 0.35, 0.4), hornM = mat('blatthebel', '#b48cff', 0.45, 0.35)
  const rootM = mat('blatt', '#6c7c97', 0.75, 0.35), boltM = mat('blatt', '#d5dde9', 0.95, 0.2)
  const linkM = mat('pitchlink', '#ff6f91', 0.45, 0.35), teal = mat('drehend', '#38d6c4', 0.35, 0.35)

  const top = posed(), hub = posed(), plate = posed()
  mesh(top, 'schlaggelenk', geo('querbolzen'), red)
  mesh(top, 'mast', common('mastmutter'), steel, 0, 0, -0.07)
  mesh(top, 'mast', new CylinderGeometry(0.128, 0.128, 0.3, 40).rotateX(Math.PI / 2), steel, 0, 0, 0.12)
  brackets(top, drivers, steel)
  mesh(hub, 'nabe', geo('nabe'), yoke)
  mesh(plate, 'drehend', geo('drehscheibe'), teal)

  const isHorn = onHorn({ low: 0.05, high: 0.23, r: 0.195, start: 0.66, end: 1.2 })
  const [horn, tube] = split(geo('griff'), isHorn), [face, open] = split(geo('griff_schnitt'), onCut)
  const [hornOpen, tubeOpen] = split(open, isHorn), [shaftFace, shaftOpen] = split(geo('zapfen_schnitt'), onCut)

  const arms = drivers.map(turn => {
    const shaft = posed(), sleeve = posed(), link = posed(), tie = flexible(geo('zugelement'))
    const whole: Mesh[] = [mesh(shaft, 'verstelllager', geo('zapfen'), shaftM), mesh(sleeve, 'verstelllager', tube, sleeveM), mesh(sleeve, 'blatthebel', horn, hornM)]
    const section: Mesh[] = [
      mesh(shaft, 'verstelllager', shaftOpen, shaftM), mesh(shaft, 'verstelllager', shaftFace, shaftCut), mesh(shaft, 'zugelement', tie.g, tieM),
      ...[0.79, 1.24].map(x => mesh(shaft, 'verstelllager', common('lager'), bearingM, x)),
      mesh(sleeve, 'verstelllager', tubeOpen, sleeveM), mesh(sleeve, 'verstelllager', face, sleeveCut), mesh(sleeve, 'blatthebel', hornOpen, hornM),
    ]
    mesh(sleeve, 'blatt', geo('blattwurzel'), rootM)
    for (const [x, y] of [[1.68, 0.07], [1.82, -0.11]]) mesh(sleeve, 'blatt', geo('blattbolzen'), boltM, x, y)
    foil(sleeve, 2.22, TIP, !turn)
    mesh(link, 'pitchlink', geo('pitch_link'), linkM)
    return { shaft, sleeve, link, whole, section, tie, last: NaN }
  })

  let poses: BladePose[] = [], out = new Vector3()
  const grip = (b: BladePose): Axes => ({ at: b.at, out: b.r, lead: b.chord, top: b.normal })
  return {
    swashplate,
    steady: (swash, disc, dir) => steadyDisc(p => blade(p, dir, swash, disc).pitch, dir),
    sample: blade,
    plane: disc => ({ normal: disc, cone: PRECONE, drop: UNDERSLING }),
    drivers,
    pose(psi, dir, swash, disc, _, cut) {
      out = span(psi, dir)
      const t = ahead(psi, dir), f = flapAngle(disc, out)
      put(top, hubAxes(psi, dir)); put(plate, plateAxes(swash, psi, dir))
      put(hub, { at: new Vector3(), lead: t, out: out.clone().multiplyScalar(Math.cos(f)).addScaledVector(UP, Math.sin(f)), top: out.clone().multiplyScalar(-Math.sin(f)).addScaledVector(UP, Math.cos(f)) })
      poses = arms.map((a, i) => {
        const az = psi + drivers[i], b = blade(az, dir, swash, disc)
        put(a.shaft, { at: b.at, out: b.r, lead: ahead(az, dir), top: b.up }); put(a.sleeve, grip(b))
        put(a.link, linkAxes(b.linkBottom, b.linkTop, az, dir))
        show(a.whole, a.section, cut)
        if (cut && b.pitch !== a.last) twist(a.tie, 0.57, 1.42, a.last = b.pitch)
        return b
      })
      return poses
    },
    partPoint(part) {
      const b = poses[0], on = (x: number, z: number) => b.at.clone().addScaledVector(b.r, x).addScaledVector(b.normal, z)
      switch (part) {
        case 'blatt': return on(2.7, 0.35)
        case 'nabe': return on(0.4, 0.45)
        case 'schlaggelenk': return new Vector3(0, 0.45, 0)
        case 'verstelllager': return on(1.1, 0.42)
        case 'zugelement': return on(1, 0.35)
        case 'blatthebel': return above(b.linkTop)
        case 'pitchlink': return b.linkTop.clone().lerp(b.linkBottom, 0.5)
        case 'mitnehmer': return out.clone().setY(-1.35)
      }
    },
  }
}
