import {
  BufferGeometry, Color, DirectionalLight, DoubleSide, Float32BufferAttribute, Group, HemisphereLight, Line, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MeshLambertMaterial, PerspectiveCamera, Plane, PlaneGeometry, Raycaster, Scene, ShapeUtils, Vector2, Vector3, WebGLRenderer,
} from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { border, FT, GroupId, groups, ground, h, heights, lat0, lat1, lon0, lon1, spaces, toLonLat, toXZ, w } from './model'
import { Airspace, LonLat, msl } from './limits'

export interface SceneState { on: GroupId[]; exaggeration: number; /** Höhenband in ft MSL; CEILING als Obergrenze heißt: nach oben offen */
  band: [number, number]; selected: number | null }
export const CEILING = 25000
export interface Label { el: HTMLElement; at: LonLat }

/** Umriss in Stücke von höchstens ~2 km teilen, damit Grenzen über Grund dem Gelände folgen. */
function densify(poly: LonLat[]) {
  const out: LonLat[] = []
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length]
    const [ax, az] = toXZ(a), [bx, bz] = toXZ(b)
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 2))
    for (let k = 0; k < n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n])
  })
  return out
}

const geo = (pos: number[]) => {
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(pos, 3))
  return g
}

/** Körper eines Luftraums; y in km ohne Überhöhung (die macht die Gruppe). */
function body(s: Airspace) {
  const ring = densify(s.poly)
  const xz = ring.map(toXZ)
  const y = (l: Airspace['floor'], p: LonLat) => Math.max(ground(p), msl(l, ground(p) / FT) * FT) / 1000
  const lo = ring.map(p => y(s.floor, p)), hi = ring.map((p, i) => Math.max(lo[i], y(s.ceil, p)))
  const sides: number[] = [], edges: number[] = []
  const v = (i: number, ys: number[]) => [xz[i][0], ys[i], xz[i][1]]
  ring.forEach((_, i) => {
    const j = (i + 1) % ring.length
    sides.push(...v(i, lo), ...v(j, lo), ...v(j, hi), ...v(i, lo), ...v(j, hi), ...v(i, hi))
    edges.push(...v(i, lo), ...v(j, lo), ...v(i, hi), ...v(j, hi))
  })
  // Senkrechte Kanten nur an den echten Ecken
  if (s.poly.length <= 24) for (const p of s.poly) {
    const [x, z] = toXZ(p), a = y(s.floor, p)
    edges.push(x, a, z, x, Math.max(a, y(s.ceil, p)), z)
  }
  // Deckel: nur ebene Grenzen (MSL, FL); Grenzen über Grund zeigen die Kanten
  const caps: number[] = []
  const tris = ShapeUtils.triangulateShape(xz.map(([x, z]) => new Vector2(x, z)), [])
  for (const l of [s.floor, s.ceil]) {
    if (l.ref === 'agl') continue
    const flat = l.ft * FT / 1000
    for (const t of tris) for (const i of t) caps.push(xz[i][0], flat, xz[i][1])
  }
  return { faces: geo([...sides, ...caps]), edges: geo(edges) }
}

function terrain() {
  const [x0, z0] = toXZ([lon0, lat1]), [x1, z1] = toXZ([lon1, lat0])
  const g = new PlaneGeometry(1, 1, w - 1, h - 1)
  const pos = g.getAttribute('position'), colors: number[] = []
  const stops: [number, string][] = [[0, '#3d6b4a'], [400, '#5b8552'], [900, '#8a9158'], [1500, '#8d7a58'], [2200, '#8b8580'], [3000, '#e8eef4']]
  const c = new Color(), d = new Color()
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const n = j * w + i, m = heights[n]
    pos.setXYZ(n, x0 + (x1 - x0) * i / (w - 1), m / 1000, z0 + (z1 - z0) * j / (h - 1))
    const k = stops.findIndex(s => s[0] > m)
    if (k <= 0) c.set(stops[k < 0 ? stops.length - 1 : 0][1])
    else c.set(stops[k - 1][1]).lerp(d.set(stops[k][1]), (m - stops[k - 1][0]) / (stops[k][0] - stops[k - 1][0]))
    colors.push(c.r, c.g, c.b)
  }
  g.setAttribute('color', new Float32BufferAttribute(colors, 3))
  g.computeVertexNormals()
  return g
}

export function createScene(host: HTMLElement, labels: () => Label[], pick: (p: LonLat) => void) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  host.prepend(renderer.domElement)
  renderer.localClippingEnabled = true
  // Schneiden die Lufträume an der Unter- und Obergrenze des Höhenbands ab (Gelände bleibt ganz)
  const below = new Plane(new Vector3(0, 1, 0), 0), above = new Plane(new Vector3(0, -1, 0), 1e6)
  const planes = [below, above]
  const scene = new Scene()
  const sun = new DirectionalLight('#fff3e0', 1.8)
  sun.position.set(-300, 200, -150)
  scene.add(new HemisphereLight('#dce8ff', '#4a4030', 1.4), sun)

  const world = new Group()
  scene.add(world)
  const land = new Mesh(terrain(), new MeshLambertMaterial({ vertexColors: true }))
  world.add(land)
  const lineMat = new LineBasicMaterial({ color: '#ffffff' })
  for (const ring of border) world.add(new Line(geo(densify(ring).flatMap(p => { const [x, z] = toXZ(p); return [x, ground(p) / 1000 + 0.12, z] })), lineMat))

  const air = spaces.map((s, i) => {
    const color = groups.find(g => g.id === s.group)!.color
    const { faces, edges } = body(s)
    const fill = new MeshBasicMaterial({ color, transparent: true, side: DoubleSide, depthWrite: false, clippingPlanes: planes })
    const line = new LineBasicMaterial({ color, transparent: true, clippingPlanes: planes })
    const group = new Group()
    group.add(new Mesh(faces, fill), new LineSegments(edges, line))
    world.add(group)
    // Für den Höhenschnitt: Grenzen über Grund mit dem mittleren Gelände unter dem Umriss
    const g = s.poly.reduce((sum, p) => sum + ground(p), 0) / s.poly.length / FT
    return { i, group, fill, line, id: s.group as GroupId, lo: msl(s.floor, g), hi: msl(s.ceil, g) }
  })

  const camera = new PerspectiveCamera(40, 1, 1, 4000)
  const orbit = new OrbitControls(camera, renderer.domElement)
  orbit.enableDamping = true
  orbit.screenSpacePanning = false
  orbit.minDistance = 25
  orbit.maxDistance = 1400
  orbit.maxPolarAngle = Math.PI * 0.49

  let dirty = 2, target: { pos: Vector3; look: Vector3 } | undefined
  orbit.addEventListener('change', () => { dirty = 2 })
  orbit.addEventListener('start', () => { target = undefined })

  const resize = () => {
    const { clientWidth: cw, clientHeight: ch } = host
    if (!cw || !ch) return
    renderer.setSize(cw, ch, false)
    camera.aspect = cw / ch
    camera.updateProjectionMatrix()
    dirty = 2
  }
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  resize()

  // Tippen (ohne Ziehen) wählt einen Punkt
  let down: { x: number; y: number } | undefined
  const ray = new Raycaster()
  renderer.domElement.addEventListener('pointerdown', e => { down = e.isPrimary ? { x: e.clientX, y: e.clientY } : undefined })
  renderer.domElement.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return
    const r = renderer.domElement.getBoundingClientRect()
    ray.setFromCamera(new Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), camera)
    const hit = ray.intersectObject(land)[0]
    if (hit) pick(toLonLat(hit.point.x, hit.point.z))
  })

  const marker = new Line(geo([0, 0, 0, 0, 22, 0]), new LineBasicMaterial({ color: '#ffe066' }))
  marker.visible = false
  world.add(marker)

  let frame = 0
  const v = new Vector3()
  const loop = () => {
    frame = requestAnimationFrame(loop)
    if (target) {
      camera.position.lerp(target.pos, 0.12)
      orbit.target.lerp(target.look, 0.12)
      if (camera.position.distanceTo(target.pos) < 0.5) target = undefined
      dirty = 2
    }
    orbit.update()
    if (!dirty) return
    dirty--
    renderer.render(scene, camera)
    for (const { el, at } of labels()) {
      const [x, z] = toXZ(at)
      v.set(x, ground(at) / 1000 * world.scale.y, z).project(camera)
      el.style.display = v.z < 1 && Math.abs(v.x) < 0.95 && Math.abs(v.y) < 0.95 ? '' : 'none'
      el.style.transform = `translate(${(v.x + 1) / 2 * host.clientWidth}px, ${(1 - v.y) / 2 * host.clientHeight}px) translate(-50%, -100%)`
    }
  }
  loop()

  return {
    set({ on, exaggeration, band: [from, to], selected }: SceneState) {
      world.scale.y = exaggeration
      const height = (ft: number) => ft * FT / 1000 * exaggeration
      below.constant = from > 0 ? -height(from) : 0
      above.constant = to < CEILING ? height(to) : 1e6
      for (const a of air) {
        const inBand = (from === 0 || a.hi > from) && (to >= CEILING || a.lo < to)
        const sel = selected === a.i
        a.group.visible = sel || on.includes(a.id) && inBand
        a.fill.opacity = sel ? 0.45 : (a.id === 'ctr' ? 0.4 : 0.1) * (selected === null ? 1 : 0.35)
        a.line.opacity = sel ? 1 : selected === null ? 0.75 : 0.3
      }
      dirty = 2
    },
    mark(p?: LonLat) {
      marker.visible = !!p
      if (p) { const [x, z] = toXZ(p); marker.position.set(x, ground(p) / 1000, z) }
      dirty = 2
    },
    /** Blick auf einen Ort aus Süden, Abstand in km */
    fly(at: LonLat, dist: number, instant = false) {
      const [x, z] = toXZ(at)
      // Schmale Bildschirme brauchen mehr Abstand
      const d = dist * Math.max(1, 1.35 / camera.aspect)
      target = { look: new Vector3(x, 0, z), pos: new Vector3(x, d * 0.62, z + d * 0.78) }
      if (instant) { camera.position.copy(target.pos); orbit.target.copy(target.look); target = undefined }
      dirty = 2
    },
    dispose() {
      cancelAnimationFrame(frame)
      observer.disconnect()
      orbit.dispose()
      world.traverse(o => {
        if (o instanceof Mesh || o instanceof Line) { o.geometry.dispose(); o.material.dispose() }
      })
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
