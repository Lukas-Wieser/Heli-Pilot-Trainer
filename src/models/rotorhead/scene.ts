import {
  ACESFilmicToneMapping, AdditiveBlending, BufferGeometry, CanvasTexture, CircleGeometry, Color, CylinderGeometry, DirectionalLight, DoubleSide, Float32BufferAttribute, Group, LatheGeometry, LineBasicMaterial, LineLoop, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PCFShadowMap, PerspectiveCamera, PMREMGenerator, Raycaster, Scene, SphereGeometry, Spherical, TorusGeometry, Vector2, Vector3, WebGLRenderer,
} from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { ahead, Controls, CYCLIC, Dir, DRIVER, HOLDER, onPlate, RAD, Scissor, scissor, span, Swash, swashplate, UP } from './kinematics'
import type { HeadType, PartId } from './content'
import { halbstarr } from './head-halbstarr'
import { lagerlos } from './head-lagerlos'
import { vollgelenkig } from './head-vollgelenkig'

export type View = 'gesamt' | 'nah' | 'arm' | 'unten' | 'oben' | 'seite'
export type Speed = 'halt' | 'langsam' | 'schnell'
/** cut: Hülsen aufgeschnitten zeigen. */
export interface ModelState extends Controls { type: HeadType; dir: Dir; speed: Speed; view: View; part?: PartId; cut?: boolean }
/** Punkte, an denen die Oberfläche Beschriftungen anheftet. */
export type Anchor = 'vorn' | 'hinten' | 'links' | 'rechts' | 'max' | 'high' | 'part'
export interface Frame { psi: number; blades: Angles[]; swash: Swash; disc: Vector3; curve: Curve }
export interface Angles { pitch: number; flap: number }
/** Einstell- und Schlagwinkel über einen Umlauf, Index = Azimut in Drehrichtung ab hinten. */
export interface Curve { pitch: number[]; flap: number[]; mean: number; flapMean: number }

/** Werkzeuge der Szene, mit denen ein Rotorkopf gebaut wird. Alles hängt an group und wird mit ihr umgeschaltet. */
export interface Kit {
  group: Group
  mat: (part: PartId, color: string, metalness?: number, roughness?: number) => MeshStandardMaterial
  mesh: (parent: Object3D, part: PartId, g: BufferGeometry, m: MeshStandardMaterial, x?: number, y?: number, z?: number) => Mesh
  /** Bock für einen Mitnehmer in Richtung +x, z zeigt nach oben. */
  bracket: (parent: Object3D, part: PartId, m: MeshStandardMaterial) => void
}
/** Ein Rotorkopftyp: Kinematik und Zeichnung ab der drehenden Taumelscheibe. disc beschreibt die umlaufende Schlagbewegung. */
export interface Head {
  swashplate: (c: Controls, dir: Dir) => Swash
  steady: (swash: Swash, disc: Vector3, dir: Dir, collective: number) => Vector3
  sample: (psi: number, dir: Dir, swash: Swash, disc: Vector3, collective: number) => Angles
  /** Ebene der Blattspitzen, Spitze des Kegels um drop unter der Nabenmitte */
  plane: (disc: Vector3, collective: number) => { normal: Vector3; cone: number; drop?: number }
  /** Azimute der Mitnehmer gegenüber dem ersten Blatt */
  drivers: number[]
  pose: (psi: number, dir: Dir, swash: Swash, disc: Vector3, collective: number, cut: boolean) => Angles[]
  partPoint: (part: PartId) => Vector3 | undefined
}

export const TIP = 3.7           // Blätter sind stark gekürzt dargestellt
const SCALE_R = 4.0       // Radius des Farbrings
const SEG = 96
const REV: Record<Speed, number> = { halt: 0, langsam: 0.12, schnell: 0.6 } // Umdrehungen je Sekunde
const VIEWS: Record<View, { pos: [number, number, number]; target: [number, number, number] }> = {
  gesamt: { pos: [-5.2, 3.6, 9.4], target: [0, -1.3, 0] },
  nah: { pos: [-3, 2.1, 5], target: [0, -0.8, 0] },
  // mitlaufend: für das erste Blatt nach hinten (psi 0), wird mit dem Rotor gedreht
  arm: { pos: [2.7, 3.1, 4.4], target: [0, -0.2, 1.55] },
  unten: { pos: [3.1, -1.5, 4.6], target: [0, -2.35, 0.3] },
  oben: { pos: [0, 15.5, 0.02], target: [0, 0, 0] },
  seite: { pos: [13, -0.3, 0], target: [0, -1.3, 0] },
}
const wide = (v: View) => v === 'gesamt' || v === 'oben' || v === 'seite'
const LOW = new Color('#3f8cff'), MID = new Color('#40506e'), HIGH = new Color('#ff8a3d')

const bar = (w: number, h: number, l: number, r = 0.03) => new RoundedBoxGeometry(w, h, l, 3, r)
const ring = (inner: number, outer: number, y0: number, y1: number) => {
  const b = 0.025
  return new LatheGeometry([[inner, y0 + b], [inner + b, y0], [outer - b, y0], [outer, y0 + b], [outer, y1 - b], [outer - b, y1], [inner + b, y1], [inner, y1 - b], [inner, y0 + b]].map(p => new Vector2(...p as [number, number])), 72)
}

export function createScene(host: HTMLElement, anchors: () => Partial<Record<Anchor, HTMLElement | null>>, on: { pick: (p?: PartId) => void; frame: (f: Frame) => void }) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  host.prepend(renderer.domElement)

  const scene = new Scene()
  const pmrem = new PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04)
  scene.environment = env.texture
  scene.environmentIntensity = 0.55
  const sun = new DirectionalLight('#fff3e0', 2)
  sun.position.set(-4, 8, 5)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.radius = 5
  sun.shadow.bias = -0.0004
  sun.shadow.normalBias = 0.02
  Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, far: 20 })
  const rim = new DirectionalLight('#6fb7ff', 1.4)
  rim.position.set(5, 2, -7)
  scene.add(sun, rim)

  const camera = new PerspectiveCamera(36, 1, 0.1, 80)
  const orbit = new OrbitControls(camera, renderer.domElement)
  orbit.enableDamping = true
  orbit.enablePan = false
  orbit.minDistance = 2.5
  orbit.maxDistance = 24

  // ---- Bauteile ----
  const mats: { part: PartId; m: MeshStandardMaterial }[] = []
  const mat = (part: PartId, color: string, metalness = 0.55, roughness = 0.38) => {
    const m = new MeshStandardMaterial({ color, metalness, roughness })
    mats.push({ part, m })
    return m
  }
  const mesh: Kit['mesh'] = (parent, part, g, m, x = 0, y = 0, z = 0) => {
    const o = new Mesh(g, m)
    o.position.set(x, y, z)
    o.castShadow = o.receiveShadow = true
    o.userData.part = part
    parent.add(o)
    return o
  }
  const posed = () => { const g = new Group(); g.matrixAutoUpdate = false; scene.add(g); return g }

  const steel = mat('mast', '#aeb9ca', 0.9, 0.28)
  const mast = posed()
  mesh(mast, 'mast', new CylinderGeometry(0.13, 0.13, 3.75, 40), steel, 0, -1.8)
  mesh(mast, 'mast', new CylinderGeometry(0.2, 0.2, 0.18, 40), steel, 0, -1.08)
  mesh(mast, 'mast', new CylinderGeometry(0.1, 0.13, 0.1, 40), steel, 0, 0.12)
  const housing = new LatheGeometry([[0, -4.02], [0.74, -4.02], [0.72, -3.65], [0.62, -3.55], [0.33, -3.4], [0.3, -3.22], [0.27, -3.15], [0, -3.15]].map(p => new Vector2(...p as [number, number])), 64)
  mesh(scene, 'mast', housing, mat('mast', '#33425f', 0.5, 0.55))

  const rodM = mat('steuerstangen', '#ffb454', 0.45, 0.4), rodEnd = mat('steuerstangen', '#dfe6f0', 0.95, 0.2)
  /** Stange mit Kugelgelenken, liegt auf y von 0 bis 1 (Länge über Skalierung des Schafts). */
  const rod = (part: PartId, r: number, m: MeshStandardMaterial, e: MeshStandardMaterial) => {
    const g = new Group()
    scene.add(g)
    const shaft = mesh(g, part, new CylinderGeometry(r, r, 1, 20).translate(0, 0.5, 0), m)
    const a = mesh(g, part, new SphereGeometry(r * 1.9, 24, 16), e), b = mesh(g, part, new SphereGeometry(r * 1.9, 24, 16), e)
    return (from: Vector3, to: Vector3) => {
      const d = to.clone().sub(from), l = d.length()
      g.position.copy(from)
      g.quaternion.setFromUnitVectors(UP, d.divideScalar(l))
      shaft.scale.y = l
      b.position.y = l
      a.position.y = 0
    }
  }

  const fixed = posed()
  const amber = mat('stehend', '#ffb454', 0.35, 0.4)
  mesh(fixed, 'stehend', ring(0.32, 0.8, -0.24, -0.1), amber)
  const RODS = [new Vector3(0, 0, -1), new Vector3(0.866, 0, 0.5), new Vector3(-0.866, 0, 0.5)]
  for (const r of RODS) mesh(fixed, 'stehend', bar(0.17, 0.11, 0.3, 0.04), amber, r.x * 0.85, -0.17, r.z * 0.85).rotation.y = Math.atan2(r.x, r.z)
  mesh(fixed, 'stehend', bar(0.17, 0.11, 0.2, 0.04), amber, 0, -0.17, 0.8)
  const ball = mat('stehend', '#dfe6f0', 0.95, 0.16)
  mesh(fixed, 'stehend', new SphereGeometry(0.335, 40, 28, 0, Math.PI * 2, Math.PI * 0.24, Math.PI * 0.52), ball, 0, -0.09)
  const sleeve = mesh(scene, 'stehend', new CylinderGeometry(0.17, 0.17, 0.95, 36), ball)
  const rods = RODS.map(() => rod('steuerstangen', 0.045, rodM, rodEnd))

  /**
   * Schere: gegabelter Arm mit breitem Scharnier am festen Bock, schmaler Arm greift dazwischen
   * und endet im Kugelgelenk an der Scheibe. So bleiben Kippen und Gleiten frei, Verdrehen nicht.
   */
  const scissors = (part: PartId, spec: Scissor, color: string, w: number) => {
    const m = mat(part, color, 0.5, 0.36), pin = mat(part, '#dfe6f0', 0.95, 0.2)
    const fork = posed(), arm = posed(), base = posed(), knee = posed(), end = posed(), l = spec.len, all = [fork, arm, base, knee, end]
    for (const x of [w, -w]) mesh(fork, part, bar(w * 0.55, w * 0.9, l + w * 0.9, w * 0.2), m, x)
    mesh(fork, part, bar(w * 2, w * 0.55, w * 0.9, w * 0.2), m, 0, 0, -l * 0.08)
    mesh(arm, part, bar(w * 1.1, w * 0.75, l + w * 0.4, w * 0.2), m)
    const bolt = (g: Group, len: number) => mesh(g, part, new CylinderGeometry(w * 0.3, w * 0.3, len, 20).rotateZ(Math.PI / 2), pin)
    bolt(base, w * 4.4); bolt(knee, w * 3)
    mesh(end, part, new SphereGeometry(w * 0.95, 28, 18), pin)
    return (swash: Swash, out?: Vector3) => {
      if (!out) { for (const g of all) g.visible = false; return }
      const { a, b, elbow } = scissor(spec, swash, out), side = new Vector3().crossVectors(UP, out)
      const along = (g: Group, p: Vector3, q: Vector3) => {
        const z = q.clone().sub(p).normalize()
        g.matrix.makeBasis(side, new Vector3().crossVectors(z, side), z).setPosition(p.clone().add(q).multiplyScalar(0.5))
      }
      along(fork, a, elbow); along(arm, elbow, b)
      ;([[base, a], [knee, elbow], [end, b]] as const).forEach(([g, p]) => g.matrix.makeBasis(side, UP, out).setPosition(p))
      for (const g of all) g.visible = true
    }
  }
  const drivers = [0, 1, 2].map(() => scissors('mitnehmer', DRIVER, '#2aa396', 0.06))
  const holder = scissors('halter', HOLDER, '#d08a2a', 0.085)
  // Böcke: fest am Getriebegehäuse und am Bund des Mastes
  const block = mat('halter', '#6c7c97', 0.7, 0.4)
  for (const x of [1, -1]) {
    mesh(scene, 'halter', bar(0.06, 0.42, 0.2, 0.025), block, x * 0.155, HOLDER.height - 0.1, HOLDER.radius)
  }
  mesh(scene, 'halter', bar(0.4, 0.36, 0.28, 0.03), block, 0, HOLDER.height - 0.41, HOLDER.radius)

  const bracket: Kit['bracket'] = (parent, part, m) => { for (const y of [1, -1]) mesh(parent, part, bar(0.2, 0.035, 0.12, 0.012), m, 0.25, y * 0.108, DRIVER.height) }
  const heads = {} as Record<HeadType, Head & { group: Group }>
  /** Typ erst beim ersten Zeigen bauen. */
  const headOf = (type: HeadType) => {
    if (!heads[type]) {
      const group = new Group()
      scene.add(group)
      heads[type] = { group, ...{ vollgelenkig, halbstarr, lagerlos }[type]({ group, mat, mesh, bracket }) }
    }
    return heads[type]
  }

  // ---- Rotorebene, Farbring und Boden ----
  const discG = new CircleGeometry(1, SEG).rotateX(-Math.PI / 2)
  {
    const p = discG.attributes.position
    for (let i = 0; i < p.count; i++) p.setY(i, Math.hypot(p.getX(i), p.getZ(i)))
  }
  const disc = new Mesh(discG, new MeshBasicMaterial({ color: '#7fc4ff', transparent: true, opacity: 0.07, side: DoubleSide, depthWrite: false }))
  const edge = new LineLoop(new BufferGeometry().setFromPoints([...Array(SEG)].map((_, i) => new Vector3(Math.sin(2 * Math.PI * i / SEG), 1, Math.cos(2 * Math.PI * i / SEG)))),
    new LineBasicMaterial({ color: '#9fd2ff', transparent: true, opacity: 0.75 }))
  const plane = new Group()
  plane.add(disc, edge)
  scene.add(plane)

  const bandG = new BufferGeometry()
  {
    const pos: number[] = [], idx: number[] = []
    for (let i = 0; i <= SEG; i++) {
      const a = 2 * Math.PI * i / SEG
      for (const r of [SCALE_R - 0.07, SCALE_R + 0.07]) pos.push(r * Math.sin(a), 0, r * Math.cos(a))
      if (i < SEG) idx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2)
    }
    bandG.setIndex(idx)
    bandG.setAttribute('position', new Float32BufferAttribute(pos, 3))
    bandG.setAttribute('color', new Float32BufferAttribute(new Float32Array(pos.length), 3))
  }
  const band = new Mesh(bandG, new MeshBasicMaterial({ vertexColors: true, side: DoubleSide, toneMapped: false }))
  scene.add(band)

  const glow = document.createElement('canvas')
  glow.width = glow.height = 128
  const ctx = glow.getContext('2d')!
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, '#2b5fa055'); grad.addColorStop(1, '#2b5fa000')
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 128, 128)
  const floor = new Mesh(new CircleGeometry(4.4, 64).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map: new CanvasTexture(glow), transparent: true, depthWrite: false, blending: AdditiveBlending }))
  floor.position.y = -4.04
  const foot = new Mesh(new TorusGeometry(1.35, 0.012, 8, 96).rotateX(Math.PI / 2), new MeshBasicMaterial({ color: '#35507c' }))
  foot.position.y = -4.03
  scene.add(floor, foot)

  // Drehrichtungspfeil auf der Rotorebene
  const spin = new Group()
  const arrowM = new MeshBasicMaterial({ color: '#9fd2ff', transparent: true, opacity: 0.8 })
  const arc = new Mesh(new TorusGeometry(1, 0.012, 8, 40, 1.1).rotateX(Math.PI / 2), arrowM)
  const head = new Mesh(new CylinderGeometry(0, 0.055, 0.16, 16).rotateX(Math.PI / 2), arrowM)
  spin.add(arc, head)
  scene.add(spin)

  // Helle Darstellung: kräftigere Blautöne für Ebene und Pfeil, ohne additiven Bodenschein
  const theme = () => {
    const light = document.documentElement.dataset.theme === 'light'
    const line = light ? '#1a5f9e' : '#9fd2ff'
    ;(disc.material as MeshBasicMaterial).color.set(light ? '#2f7fc4' : '#7fc4ff')
    ;(disc.material as MeshBasicMaterial).opacity = light ? 0.14 : 0.07
    ;(edge.material as LineBasicMaterial).color.set(line)
    arrowM.color.set(line)
    ;(foot.material as MeshBasicMaterial).color.set(light ? '#8fa3c8' : '#35507c')
    floor.visible = !light
  }
  const themed = new MutationObserver(theme)
  themed.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  theme()

  // ---- Zustand ----
  let want: ModelState = { collective: 0.35, right: 0, forward: 0, dir: 1, speed: 'langsam', view: 'gesamt', type: 'vollgelenkig' }
  const now: Controls = { collective: want.collective, right: 0, forward: 0 }
  let rate = REV.langsam, psi = 0.7
  const discN = new Vector3(0, 1, 0)
  let fly: { pos: Vector3; target: Vector3 } | undefined
  const from = new Spherical(), to = new Spherical()
  let aspect = 1

  const goal = (v: View) => {
    const { pos, target } = VIEWS[v], t = new Vector3(...target)
    const fit = Math.max(1, { gesamt: 1.25, nah: 0.95, arm: 0.95, unten: 0.95, oben: 1.06, seite: 1.25 }[v] / aspect)
    const p = new Vector3(...pos).sub(t).multiplyScalar(fit).add(t)
    if (v === 'arm') for (const q of [p, t]) { q.x *= want.dir; q.applyAxisAngle(UP, want.dir * psi) }
    return { pos: p, target: t }
  }

  const m4 = new Matrix4()
  const place = (g: Object3D, x: Vector3, y: Vector3, z: Vector3, p: Vector3) => { m4.makeBasis(x, y, z).setPosition(p); g.matrix.copy(m4) }
  /** Achsensystem auf einer Scheibe: x zeigt über Richtung h, y längs der Normalen. */
  const onto = (g: Object3D, s: Swash, h: Vector3) => {
    const x = onPlate({ center: new Vector3(), normal: s.normal }, h, 1)
    place(g, x, s.normal, new Vector3().crossVectors(x, s.normal), s.center)
  }
  const O = new Vector3(), X = new Vector3(1, 0, 0), REAR = new Vector3(0, 0, 1)

  let curve: Curve | undefined, curveOf: (Swash & { disc: Vector3; dir: Dir; type: HeadType }) | undefined
  const same = (s: Swash, o: NonNullable<typeof curveOf>) =>
    o.type === want.type && o.dir === want.dir && s.center.distanceTo(o.center) < 1e-4 && s.normal.distanceTo(o.normal) < 1e-4 && discN.distanceTo(o.disc) < 1e-4
  function trace(swash: Swash): Curve {
    const { dir } = want, head = headOf(want.type), all = [...Array(SEG + 1)].map((_, i) => head.sample(2 * Math.PI * i / SEG, dir, swash, discN, now.collective))
    const avg = (v: number[]) => v.slice(1).reduce((a, b) => a + b, 0) / SEG
    const pitch = all.map(b => b.pitch), flap = all.map(b => b.flap), mean = avg(pitch)
    const c = bandG.attributes.color, col = new Color()
    for (let i = 0; i <= SEG; i++) {
      const k = (pitch[dir > 0 ? i : SEG - i] - mean) / CYCLIC
      col.copy(MID).lerp(k > 0 ? HIGH : LOW, Math.min(1, Math.abs(k)))
      c.setXYZ(2 * i, col.r, col.g, col.b); c.setXYZ(2 * i + 1, col.r, col.g, col.b)
    }
    c.needsUpdate = true
    return { pitch, flap, mean, flapMean: avg(flap) }
  }

  function pose(): Frame {
    const { dir } = want, type = headOf(want.type), swash = type.swashplate(now, dir)
    const blades = type.pose(psi, dir, swash, discN, now.collective, !!want.cut)
    const t = ahead(psi, dir)
    place(mast, t, UP, new Vector3().crossVectors(t, UP), O)
    onto(fixed, swash, X)
    sleeve.position.y = swash.center.y - 0.35
    RODS.forEach((r, i) => rods[i](new Vector3(r.x * 0.98, -4.02, r.z * 0.98), onPlate(swash, r, 0.93, -0.17)))
    drivers.forEach((d, i) => d(swash, i < type.drivers.length ? span(psi + type.drivers[i], dir) : undefined))
    holder(swash, REAR)

    const { normal, cone, drop = 0 } = type.plane(discN, now.collective)
    plane.quaternion.setFromUnitVectors(UP, normal)
    plane.position.copy(normal).multiplyScalar(-drop)
    plane.scale.set(TIP, TIP * Math.tan(cone), TIP)
    if (!curve || !same(swash, curveOf!)) { curve = trace(swash); curveOf = { ...swash, disc: discN.clone(), dir, type: want.type } }

    const R = 2.4, from = 35 * RAD
    arc.scale.set(R, 1, R)
    const mid = span(from, dir)
    spin.quaternion.setFromUnitVectors(UP, normal)
    // Der Bogen des Torus läuft von +x im Uhrzeigersinn (nach +z); in Drehrichtung spiegeln
    arc.rotation.y = dir > 0 ? Math.atan2(mid.x, mid.z) - Math.PI / 2 + 1.1 : Math.atan2(mid.x, mid.z) - Math.PI / 2
    const end = span(from + 1.1, dir).multiplyScalar(R)
    head.position.copy(end)
    head.lookAt(spin.localToWorld(end.clone().add(ahead(from + 1.1, dir))))
    return { psi, blades, swash, disc: normal, curve }
  }

  const project = new Vector3()
  function pin(el: HTMLElement | null | undefined, p: Vector3 | undefined, dy = 0) {
    if (!el) return
    if (!p) { el.style.visibility = 'hidden'; return }
    project.copy(p).project(camera)
    const w = host.clientWidth, hgt = host.clientHeight, m = el.offsetWidth / 2 + 4
    const x = Math.min(Math.max((project.x + 1) / 2 * w, m), w - m), y = Math.min(Math.max((1 - project.y) / 2 * hgt + dy, 14), hgt - 14)
    el.style.visibility = 'visible'
    el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
  }
  /** Waagrechte Richtung, in der ein Verlauf über den Umlauf am größten ist (erste Harmonische). */
  const peak = (v: number[]) => {
    let c = 0, d = 0
    for (let i = 0; i < SEG; i++) { c += v[i] * Math.cos(2 * Math.PI * i / SEG); d += v[i] * Math.sin(2 * Math.PI * i / SEG) }
    return span(Math.atan2(d, c), want.dir)
  }
  function labels(f: Frame) {
    const a = anchors(), r = SCALE_R + 0.45
    const close = !wide(want.view), side = (x: number, z: number) => close ? undefined : new Vector3(x, 0, z)
    pin(a.vorn, side(0, -r)); pin(a.hinten, side(0, r)); pin(a.links, side(-r, 0)); pin(a.rechts, side(r, 0))
    const tilted = !close && Math.hypot(now.right, now.forward) > 0.15
    const max = peak(f.curve.pitch), high = peak(f.curve.flap)
    pin(a.max, tilted ? max.multiplyScalar(SCALE_R) : undefined, 24)
    pin(a.high, tilted ? onPlate({ center: O, normal: f.disc }, high, TIP) : undefined, -24)
    pin(a.part, want.part ? partPoint(want.part, f) : undefined)
  }
  function partPoint(p: PartId, f: Frame): Vector3 {
    const own = headOf(want.type).partPoint(p)
    if (own) return own
    switch (p) {
      case 'drehend': return onPlate(f.swash, X, 0.75, 0.3)
      case 'stehend': return onPlate(f.swash, X, 0.75, -0.45)
      case 'halter': return scissor(HOLDER, f.swash, REAR).elbow.add(new Vector3(0, 0.3, 0))
      case 'steuerstangen': return new Vector3(0.95, -3, 0.5)
      default: return new Vector3(0, -0.75, 0)
    }
  }

  function step(dt: number) {
    const k = 1 - Math.exp(-dt * 5)
    now.collective += (want.collective - now.collective) * k
    now.right += (want.right - now.right) * k
    now.forward += (want.forward - now.forward) * k
    rate += (REV[want.speed] - rate) * k
    const turn = 2 * Math.PI * rate * dt
    psi = (psi + turn) % (2 * Math.PI)
    if (want.view === 'arm') for (const q of [camera.position, orbit.target, fly?.pos, fly?.target]) q?.applyAxisAngle(UP, want.dir * turn)
    const head = headOf(want.type)
    const target = head.steady(head.swashplate(now, want.dir), discN, want.dir, now.collective)
    discN.lerp(target, 1 - Math.exp(-dt * 3)).normalize()
    if (fly) {
      const f = 1 - Math.exp(-dt * 4.5)
      // auf einer Kugel um das Modell schwenken, damit „vorn“ in der Draufsicht oben landet
      from.setFromVector3(camera.position.clone().sub(orbit.target)); to.setFromVector3(fly.pos.clone().sub(fly.target))
      const turn = Math.atan2(Math.sin(to.theta - from.theta), Math.cos(to.theta - from.theta))
      const near = Math.abs(turn) + Math.abs(to.phi - from.phi) + Math.abs(to.radius - from.radius) < 0.01
      if (near) from.copy(to)
      else { from.theta += turn * f; from.phi += (to.phi - from.phi) * f; from.radius += (to.radius - from.radius) * f }
      orbit.target.lerp(fly.target, near ? 1 : f)
      camera.position.setFromSpherical(from).add(orbit.target)
      if (near) fly = undefined
    }
  }
  function draw() {
    const f = pose()
    orbit.update()
    camera.updateMatrixWorld()
    renderer.render(scene, camera)
    labels(f)
    on.frame(f)
  }

  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight
    if (!w || !h) return
    const first = aspect === 1
    aspect = w / h
    renderer.setSize(w, h)
    camera.aspect = aspect
    camera.setViewOffset(w, h, 0, h * 0.13, w, h) // Modell nach oben rücken, unten liegen Regler und Verlauf
    camera.updateProjectionMatrix()
    if (first) { const g = goal(want.view); camera.position.copy(g.pos); orbit.target.copy(g.target) } else fly = goal(want.view)
  }
  const watch = new ResizeObserver(resize)
  watch.observe(host)
  resize()

  let last = 0
  renderer.setAnimationLoop(t => { step(Math.min((t - last) / 1000, 0.05)); last = t; draw() })

  // ---- Bedienung ----
  orbit.addEventListener('start', () => { fly = undefined })
  const shown = (o: Object3D | null): boolean => !o || o.visible && shown(o.parent)
  let down: [number, number] = [0, 0]
  const press = (e: PointerEvent) => { down = [e.clientX, e.clientY] }
  const release = (e: PointerEvent) => {
    if (Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return
    const b = renderer.domElement.getBoundingClientRect(), ray = new Raycaster()
    ray.setFromCamera(new Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), camera)
    on.pick(ray.intersectObjects(scene.children).find(h => h.object.userData.part && shown(h.object))?.object.userData.part)
  }
  renderer.domElement.addEventListener('pointerdown', press)
  renderer.domElement.addEventListener('pointerup', release)

  return {
    /** Für Prüfungen an der gezeichneten Geometrie. */
    scene,
    set(s: ModelState) {
      const move = s.view !== want.view || s.view === 'arm' && s.dir !== want.dir || s.type !== want.type
      band.visible = spin.visible = plane.visible = wide(s.view)
      want = s
      if (move) fly = goal(s.view)
      headOf(s.type)
      for (const [type, head] of Object.entries(heads)) head.group.visible = type === s.type
      for (const { part, m } of mats) {
        const off = !!s.part && s.part !== part
        if (m.transparent !== off) { m.transparent = off; m.needsUpdate = true }
        m.opacity = off ? 0.2 : 1
        m.depthWrite = !off
        m.emissive.copy(m.color).multiplyScalar(s.part === part ? 0.28 : 0)
      }
    },
    /** Für Standbilder und Tests: Zeit anhalten und um dt Sekunden weiterrechnen. */
    advance(dt: number) {
      renderer.setAnimationLoop(null)
      for (let t = 0; t < dt; t += 0.02) step(0.02)
      draw()
    },
    dispose() {
      renderer.setAnimationLoop(null)
      watch.disconnect()
      themed.disconnect()
      orbit.dispose()
      scene.traverse(o => { if (o instanceof Mesh || o instanceof LineLoop) { o.geometry.dispose(); [o.material].flat().forEach(m => { m.map?.dispose(); m.dispose() }) } })
      env.dispose(); pmrem.dispose(); renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
