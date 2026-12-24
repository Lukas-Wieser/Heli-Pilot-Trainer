import { Group, Mesh, MeshStandardMaterial, Object3D, Vector3 } from 'three'
import type { Axes } from './articulated'
import { Dir, onPlate, span, Swash, UP } from './kinematics'
import { library } from './mesh'
import { Kit, TIP } from './scene'
import vollgelenkig from './vollgelenkig.json'

/** Bauteile, die alle Köpfe verwenden, liegen beim vollgelenkigen. */
export const common = library(vollgelenkig)

const TIP_MARK = 0.3
export const put = (g: Object3D, a: Axes) => g.matrix.makeBasis(a.out, a.lead, a.top).setPosition(a.at)

/** Achsen eines Bauteils, das längs top steht und mit out in Richtung psi zeigt. */
function upright(at: Vector3, top: Vector3, out: Vector3, dir: Dir): Axes {
  const o = out.clone().addScaledVector(top, -out.dot(top)).normalize()
  return { at, top, out: o, lead: new Vector3().crossVectors(top, o).multiplyScalar(dir) }
}
export const hubAxes = (psi: number, dir: Dir) => upright(new Vector3(), UP, span(psi, dir), dir)
export const linkAxes = (bottom: Vector3, top: Vector3, psi: number, dir: Dir) => upright(bottom, top.clone().sub(bottom).normalize(), span(psi, dir), dir)
export const plateAxes = (swash: Swash, psi: number, dir: Dir) => upright(swash.center, swash.normal, onPlate({ center: new Vector3(), normal: swash.normal }, span(psi, dir), 1), dir)
export const above = (v: Vector3, y = 0.3) => v.clone().setY(v.y + y)

export function rig({ group, mat, mesh, bracket }: Kit) {
  const posed = () => { const g = new Group(); g.matrixAutoUpdate = false; group.add(g); return g }
  return {
    posed,
    steel: mat('mast', '#aeb9ca', 0.9, 0.28),
    /** Böcke der Mitnehmer an den Azimuten der Scheren, in den Achsen der Nabe */
    brackets(hub: Object3D, at: number[], steel: MeshStandardMaterial) {
      for (const a of at) { const g = new Group(); g.rotation.set(0, 0, a); bracket(g, 'mast', steel); hub.add(g) }
    },
    /** Blattprofil ab from bis zur gemeinsamen Blattspitze. Es ist prismatisch, die Länge darf also skaliert werden. */
    foil(parent: Object3D, from: number, tip: number, first: boolean) {
      const g = common('blatt'), unit = 0.8, length = tip - TIP_MARK - from
      mesh(parent, 'blatt', g, mat('blatt', first ? '#eef3fa' : '#c3ccda', 0.05, 0.42), from).scale.x = length / unit
      mesh(parent, 'blatt', g, mat('blatt', first ? '#ffe066' : '#7d8ba3', 0.05, 0.45), from + length).scale.x = TIP_MARK / unit
    },
    show: (whole: Mesh[], section: Mesh[], cut: boolean) => { for (const m of whole) m.visible = !cut; for (const m of section) m.visible = cut },
  }
}
