import { BufferGeometry, CylinderGeometry, Mesh, MeshStandardMaterial, Object3D, Vector3 } from 'three'
import { ArmPose, cone, point, rotor, VOLLGELENKIG } from './articulated'
import { span } from './kinematics'
import type { PartId } from './content'
import { flexible, onCut, onHorn, split, twist } from './mesh'
import { above, common as geo, hubAxes, linkAxes, plateAxes, put, rig } from './rig'
import { Head, Kit, TIP } from './scene'

const { blades: BLADES, flapR, lagS, lead, ...R } = rotor(VOLLGELENKIG)
const ROOT_S = 0.78 // Beginn des Blattes hinter dem Schwenkgelenk
export const DAMPER = { sleeve: [0.62, -0.34], blade: [0.38, -0.34] } as const // auf der Hülse ab Schlaggelenk, am Blattanschluss ab Schwenkgelenk
const TURN = 2 * Math.PI / BLADES

/** Vollgelenkiger Kopf aus den Bauteilen in cad/vollgelenkig (3D Builds). */
export function vollgelenkig(kit: Kit): Head {
  const { mat, mesh } = kit, { posed, steel, brackets, foil, show } = rig(kit)
  const hubM = mat('nabe', '#93a3bb', 0.75, 0.36)
  const pinRed = mat('schlaggelenk', '#e5484d', 0.5, 0.32), pinGold = mat('schwenkgelenk', '#f2c230', 0.6, 0.3)
  const sleeveM = mat('verstelllager', '#3f97d6', 0.4, 0.38), sleeveCut = mat('verstelllager', '#a8dcff', 0.1, 0.6)
  const shaftM = mat('verstelllager', '#c9d1dc', 0.9, 0.26), shaftCut = mat('verstelllager', '#f2f5f9', 0.1, 0.6), bearingM = mat('verstelllager', '#dfe6f0', 0.95, 0.2)
  const tieM = mat('zugelement', '#6fdc7c', 0.35, 0.4), hornM = mat('blatthebel', '#b48cff', 0.45, 0.35)
  const rootM = mat('blatt', '#6c7c97', 0.75, 0.35), damperM = mat('daempfer', '#55657f', 0.6, 0.35), rodM = mat('daempfer', '#e4e9f0', 0.95, 0.18)
  const linkM = mat('pitchlink', '#ff6f91', 0.45, 0.35), teal = mat('drehend', '#38d6c4', 0.35, 0.35)

  const drivers = Array.from({ length: BLADES }, (_, i) => lead + TURN / 2 + i * TURN)
  const hub = posed(), plate = posed()
  mesh(hub, 'nabe', geo('nabe'), hubM)
  mesh(hub, 'nabe', geo('mastmutter'), steel)
  mesh(hub, 'mast', new CylinderGeometry(0.128, 0.128, 0.36, 40).rotateX(Math.PI / 2), steel, 0, 0, 0.18)
  mesh(plate, 'drehend', geo('drehscheibe'), teal)
  brackets(hub, drivers, steel)

  const isHorn = onHorn({ low: -0.07, high: 0.07, r: 0.195, start: 0.36, end: 1 })
  const [horn, tube] = split(geo('huelse'), isHorn), [face, open] = split(geo('huelse_schnitt'), onCut)
  const [hornFace, faceRest] = split(face, isHorn), [hornOpen, tubeOpen] = split(open, isHorn)
  const [shaftFace, shaftOpen] = split(geo('welle_schnitt'), onCut)

  const arms = Array.from({ length: BLADES }, (_, i) => {
    const shaft = posed(), sleeve = posed(), blade = posed(), cylinder = posed(), rod = posed(), link = posed()
    const whole: Mesh[] = [], section: Mesh[] = []
    const add = (list: Mesh[], g: Object3D, part: PartId, b: BufferGeometry, m: MeshStandardMaterial) => list.push(mesh(g, part, b, m))
    mesh(shaft, 'schlaggelenk', geo('schlagbolzen'), pinRed)
    add(whole, shaft, 'verstelllager', geo('welle'), shaftM)
    add(section, shaft, 'verstelllager', shaftOpen, shaftM)
    add(section, shaft, 'verstelllager', shaftFace, shaftCut)
    for (const x of [0.47, 0.89]) section.push(mesh(shaft, 'verstelllager', geo('lager'), bearingM, x))
    const tie = flexible(geo('zugelement'))
    add(section, shaft, 'zugelement', tie.g, tieM)

    add(whole, sleeve, 'verstelllager', tube, sleeveM)
    add(whole, sleeve, 'blatthebel', horn, hornM)
    add(section, sleeve, 'verstelllager', tubeOpen, sleeveM)
    add(section, sleeve, 'verstelllager', faceRest, sleeveCut)
    add(section, sleeve, 'blatthebel', hornOpen, hornM)
    add(section, sleeve, 'blatthebel', hornFace, hornM)
    mesh(sleeve, 'schwenkgelenk', geo('schwenkbolzen'), pinGold, lagS)

    mesh(blade, 'blatt', geo('blattanschluss'), rootM)
    foil(blade, ROOT_S, TIP - flapR - lagS, !i)
    mesh(cylinder, 'daempfer', geo('daempfer_zylinder'), damperM)
    mesh(rod, 'daempfer', geo('daempfer_stange'), rodM)
    mesh(link, 'pitchlink', geo('pitch_link'), linkM)
    return { shaft, sleeve, blade, cylinder, rod, link, whole, section, tie, last: NaN }
  })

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
        const p = R.arm(psi + i * TURN, dir, swash, disc, coll)
        put(a.shaft, p.shaft); put(a.sleeve, p.sleeve); put(a.blade, p.blade)
        const from = point(p.sleeve, ...DAMPER.sleeve), to = point(p.blade, ...DAMPER.blade)
        const { top } = p.sleeve, along = to.clone().sub(from).normalize(), side = new Vector3().crossVectors(top, along).multiplyScalar(dir)
        put(a.cylinder, { at: from, out: along, lead: side, top }); put(a.rod, { at: to, out: along, lead: side, top })
        put(a.link, linkAxes(p.linkBottom, p.linkTop, psi + i * TURN, dir))
        show(a.whole, a.section, cut)
        // innen fest an der Welle, außen mit der Hülse verdreht
        if (cut && p.pitch !== a.last) twist(a.tie, 0.26, 1.08, a.last = p.pitch)
        return p
      })
      return poses
    },
    partPoint(part) {
      const p = poses[0]
      switch (part) {
        case 'nabe': return new Vector3(0, 0.5, 0)
        case 'schlaggelenk': return point(p.shaft, 0, 0, 0.4)
        case 'verstelllager': return point(p.sleeve, 0.75, 0, 0.42)
        case 'zugelement': return point(p.sleeve, 0.68, 0, 0.35)
        case 'schwenkgelenk': return point(p.sleeve, lagS, 0, 0.45)
        case 'daempfer': return point(p.sleeve, 1.2, -0.45, 0.25)
        case 'blatt': return point(p.blade, 1.2, 0, 0.35)
        case 'blatthebel': return above(p.linkTop)
        case 'pitchlink': return p.linkTop.clone().lerp(p.linkBottom, 0.5)
        case 'mitnehmer': return driver.clone().setY(-1.35)
      }
    },
  }
}

/** Ebene der gezeichneten Blattspitzen, wenn die Blätter erst ab der Schlagachse schlagen. */
export const tipPlane = (flapR: number): Head['plane'] => (disc, coll) => {
  const k = (TIP - flapR) / TIP
  return { normal: new Vector3(disc.x / disc.y * k, 1, disc.z / disc.y * k).normalize(), cone: cone(coll) * k }
}
