import { BufferAttribute, BufferGeometry, Vector3 } from 'three'
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js'

const STEP = 0.01 / 100 // Zähler zu 0,01 mm, eine Szeneneinheit sind 100 mm

/** Netz aus scripts/stl2mesh.mjs: Anzahl Punkte, Anzahl Indizes, Punkte (int16), Indizes (uint16). Achsen: x nach außen, y Vorderkante, z oben. */
export function decode(base64: string): BufferGeometry {
  const bytes = Uint8Array.from(atob(base64), c => c.charCodeAt(0)).buffer
  const [points, count] = new Uint32Array(bytes, 0, 2)
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(Float32Array.from(new Int16Array(bytes, 8, points * 3), v => v * STEP), 3))
  g.setIndex(new BufferAttribute(new Uint16Array(bytes, 8 + points * 6, count), 1))
  return toCreasedNormals(g, 0.6)
}

export type Corner = [x: number, y: number, z: number]

/** Teilt ein Netz ohne Index in Dreiecke, für die pick gilt, und den Rest. */
export function split(g: BufferGeometry, pick: (tri: Corner[]) => boolean): [hit: BufferGeometry, rest: BufferGeometry] {
  const p = g.attributes.position, n = g.attributes.normal, side = [0, 1].map(() => ({ pos: [] as number[], nor: [] as number[] }))
  for (let t = 0; t < p.count; t += 3) {
    const { pos, nor } = side[pick([t, t + 1, t + 2].map(k => [p.getX(k), p.getY(k), p.getZ(k)])) ? 0 : 1]
    for (let k = t; k < t + 3; k++) { pos.push(p.getX(k), p.getY(k), p.getZ(k)); nor.push(n.getX(k), n.getY(k), n.getZ(k)) }
  }
  const [hit, rest] = side.map(({ pos, nor }) => new BufferGeometry()
    .setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)).setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3)))
  return [hit, rest]
}

/** Schnittfläche: waagrecht auf Höhe 0. */
export const onCut = (tri: Corner[]) => tri.every(c => Math.abs(c[2]) < STEP / 2)

/**
 * Steuerhorn an einer Hülse: Dreiecke zur Vorderkante zwischen den Höhen low und high, außerhalb des Hülsenhalbmessers r
 * oder innen vor dem Beginn der Hülse bei start, aber nicht weiter außen als end.
 */
export const onHorn = (o: { low: number; high: number; r: number; start: number; end: number }) => (tri: Corner[]) =>
  tri.every(([x, y, z]) => x < o.end && y > 0.05 && z > o.low - 5e-4 && z < o.high + 5e-4)
  && (tri.some(([, y, z]) => Math.hypot(y, z) > o.r + 0.002) || tri.some(([x]) => x < o.start - 0.005))

/** Zerlegt jedes Netz zu Bauteilen und merkt sie sich. */
export function library<T extends Record<string, string>>(meshes: T) {
  const cache = new Map<keyof T, BufferGeometry>()
  return (name: keyof T) => {
    if (!cache.has(name)) cache.set(name, decode(meshes[name]))
    return cache.get(name)!
  }
}

/** Teilt Dreiecke an Ebenen x = Schnittstelle, damit sich ein Netz entlang x biegen lässt. */
export function sliceX(g: BufferGeometry, cuts: number[]): BufferGeometry {
  type V = number[] // Ort und Normale
  const p = g.attributes.position, n = g.attributes.normal
  let tris: V[][] = []
  for (let t = 0; t < p.count; t += 3) tris.push([t, t + 1, t + 2].map(k => [p.getX(k), p.getY(k), p.getZ(k), n.getX(k), n.getY(k), n.getZ(k)]))
  for (const c of cuts) tris = tris.flatMap(tri => {
    if (tri.every(v => v[0] <= c) || tri.every(v => v[0] >= c)) return [tri]
    const sides: V[][] = [[], []]
    tri.forEach((a, i) => {
      const b = tri[(i + 1) % 3]
      if (a[0] <= c) sides[0].push(a)
      if (a[0] >= c) sides[1].push(a)
      if ((a[0] - c) * (b[0] - c) < 0) { const k = (c - a[0]) / (b[0] - a[0]), m = a.map((v, j) => v + (b[j] - v) * k); sides[0].push(m); sides[1].push(m) }
    })
    return sides.flatMap(s => s.slice(2).map((v, i) => [s[0], s[i + 1], v]))
  })
  const flat = tris.flat(), take = (from: number) => new BufferAttribute(new Float32Array(flat.flatMap(v => v.slice(from, from + 3))), 3)
  return new BufferGeometry().setAttribute('position', take(0)).setAttribute('normal', take(3))
}

/** Verformbare Kopie eines Netzes: at liefert zu einem Punkt der Ruhelage den neuen Ort und die Achsen, auf denen seine Normale steht. */
export function flexible(rest: BufferGeometry) {
  const g = rest.clone(), p = rest.attributes.position, n = rest.attributes.normal
  return {
    g,
    shape(at: (x: number, y: number, z: number) => [spot: Vector3, x: Vector3, y: Vector3, z: Vector3]) {
      const q = g.attributes.position, m = g.attributes.normal
      for (let k = 0; k < p.count; k++) {
        const [s, a, b, c] = at(p.getX(k), p.getY(k), p.getZ(k)), i = n.getX(k), j = n.getY(k), l = n.getZ(k)
        q.setXYZ(k, s.x, s.y, s.z)
        m.setXYZ(k, a.x * i + b.x * j + c.x * l, a.y * i + b.y * j + c.y * l, a.z * i + b.z * j + c.z * l)
      }
      q.needsUpdate = m.needsUpdate = true
    },
  }
}

/** Verdrehen um x: innen (from) fest, außen (to) um angle. */
export function twist(f: ReturnType<typeof flexible>, from: number, to: number, angle: number) {
  const X = new Vector3(1, 0, 0), Y = new Vector3(), Z = new Vector3(), s = new Vector3()
  f.shape((x, y, z) => {
    const a = angle * Math.min(1, Math.max(0, (x - from) / (to - from)))
    Y.set(0, Math.cos(a), Math.sin(a)); Z.set(0, -Math.sin(a), Math.cos(a))
    return [s.set(x, 0, 0).addScaledVector(Y, y).addScaledVector(Z, z), X, Y, Z]
  })
}
