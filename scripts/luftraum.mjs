// Erzeugt die Daten der Luftraum-3D-Ansicht.
//   node scripts/luftraum.mjs gelaende                     Gelände und Staatsgrenze
//   node scripts/luftraum.mjs raeume <datei.kml> <Stand>   Lufträume aus der KML-Datei von Austro Control
// Quelle: austrocontrol.at, „KML File Airspaces Austria“ (.kmz ist ein Zip mit der .kml). Nicht-kommerzielle Nutzung.
import { readFileSync, writeFileSync } from 'node:fs'
import { inflateSync } from 'node:zlib'

const out = name => new URL(`../src/content/${name}`, import.meta.url)
const [LON0, LON1, LAT0, LAT1, W, H] = [9.4, 17.3, 46.2, 49.15, 540, 300]

/** Kleiner PNG-Leser: 8 Bit, RGB oder RGBA, ohne Interlace (so liefert es der Kacheldienst). */
function png(buf) {
  let w, h, n, data = []
  for (let p = 8; p < buf.length;) {
    const len = buf.readUInt32BE(p), type = buf.toString('latin1', p + 4, p + 8), body = buf.subarray(p + 8, p + 8 + len)
    if (type === 'IHDR') { w = body.readUInt32BE(0); h = body.readUInt32BE(4); n = body[9] === 6 ? 4 : 3 }
    if (type === 'IDAT') data.push(body)
    p += len + 12
  }
  const raw = inflateSync(Buffer.concat(data)), px = Buffer.alloc(w * h * n), s = w * n
  for (let y = 0; y < h; y++) {
    const f = raw[y * (s + 1)]
    for (let x = 0; x < s; x++) {
      const a = x >= n ? px[y * s + x - n] : 0, b = y ? px[(y - 1) * s + x] : 0, c = y && x >= n ? px[(y - 1) * s + x - n] : 0
      const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c)
      const pred = [0, a, b, (a + b) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][f]
      px[y * s + x] = raw[y * (s + 1) + 1 + x] + pred
    }
  }
  return { w, n, px }
}

async function gelaende() {
  const Z = 8, T = 256, tiles = new Map()
  const at = async (lon, lat) => {
    const x = (lon + 180) / 360 * 2 ** Z, r = lat * Math.PI / 180
    const y = (1 - Math.asinh(Math.tan(r)) / Math.PI) / 2 * 2 ** Z
    const key = `${Math.floor(x)}/${Math.floor(y)}`
    if (!tiles.has(key)) {
      const res = await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${key}.png`)
      if (!res.ok) throw new Error(`Kachel ${key}: ${res.status}`)
      tiles.set(key, png(Buffer.from(await res.arrayBuffer())))
    }
    const t = tiles.get(key), i = (Math.floor(y % 1 * T) * t.w + Math.floor(x % 1 * T)) * t.n
    return t.px[i] * 256 + t.px[i + 1] + t.px[i + 2] / 256 - 32768
  }
  const heights = new Int16Array(W * H)
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    // Zeile 0 liegt im Norden; je Zelle vier Proben mitteln
    let sum = 0
    for (const [di, dj] of [[-.25, -.25], [.25, -.25], [-.25, .25], [.25, .25]])
      sum += await at(LON0 + (i + di) / (W - 1) * (LON1 - LON0), LAT1 - (j + dj) / (H - 1) * (LAT1 - LAT0))
    heights[j * W + i] = Math.round(sum / 4)
  }
  const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/countries-10m.json', import.meta.url)))
  const { scale, translate } = topo.transform
  const arcs = topo.arcs.map(a => { let x = 0, y = 0; return a.map(([dx, dy]) => [(x += dx) * scale[0] + translate[0], (y += dy) * scale[1] + translate[1]].map(v => +v.toFixed(4))) })
  const austria = topo.objects.countries.geometries.find(g => g.id === '040')
  const rings = (austria.type === 'Polygon' ? [austria.arcs] : austria.arcs)
    .map(p => p[0].flatMap(i => i < 0 ? [...arcs[~i]].reverse() : arcs[i]))
  writeFileSync(out('gelaende.json'), JSON.stringify({ lon0: LON0, lon1: LON1, lat0: LAT0, lat1: LAT1, w: W, h: H, heights: Buffer.from(heights.buffer).toString('base64'), border: rings }))
}

/** Weniger Stützpunkte (Douglas-Peucker), tol in Grad: 0,001° sind rund 100 m. */
function simplify(p, tol = 0.001) {
  if (p.length < 3) return p
  const [ax, ay] = p[0], [bx, by] = p.at(-1), dx = bx - ax, dy = by - ay
  let max = 0, at = 0
  p.forEach(([x, y], i) => {
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)))
    const d = Math.hypot(x - ax - t * dx, y - ay - t * dy)
    if (d > max) { max = d; at = i }
  })
  return max <= tol ? [p[0], p.at(-1)] : [...simplify(p.slice(0, at + 1), tol).slice(0, -1), ...simplify(p.slice(at), tol)]
}

// Ordner der Datei → Gruppe und Bezeichnung in der App
const kinds = [
  [/^Control zones/, 'ctr', 'Kontrollzone (CTR)', 'CTR'], [/^Military control zone/, 'ctr', 'Militärische Kontrollzone (MCTR)', 'MCTR'],
  [/^Control areas/, null, 'Kontrollbezirk', 'CTA'], [/^Terminal control/, null, 'Nahkontrollbezirk', 'TMA'], [/^Military terminal/, null, 'Militärischer Nahkontrollbezirk', 'MTMA'],
  [/^Radio mandatory/, 'zone', 'Funkpflichtzone (RMZ)', 'RMZ'], [/^Transponder/, 'zone', 'Transponderpflichtzone (TMZ)', 'TMZ'],
  [/^Restricted areas military/, 'gebiet', 'Militärisches Beschränkungsgebiet', 'LO R'], [/^Restricted/, 'gebiet', 'Beschränkungsgebiet', 'LO R'], [/^Danger/, 'gebiet', 'Gefahrengebiet', 'LO D'],
  [/^Temporary reserved/, 'sonst', 'Zeitweilig reservierter Luftraum (TRA)', 'TRA'], [/^Military temporary/, 'sonst', 'Militärisch reservierter Luftraum (MTRA)', 'MTRA'],
  [/^Military training/, 'sonst', 'Militärisches Übungsgebiet (MTA)', 'MTA'], [/^Military aerodrome/, 'sonst', 'Militärische Flugplatzverkehrszone (MATZ)', 'MATZ'],
  [/^Gliding/, 'sonst', 'Segelfluggebiet', 'Segelflug'], [/^Hang gliding/, 'sonst', 'Hänge- und Paragleitergebiet', 'HG/PG'],
]

async function raeume(file, stand) {
  const { parseLimit } = await import('../src/airspace/limits.ts')
  const kml = readFileSync(file, 'utf8'), stack = [], spaces = []
  for (const [token, placemark] of kml.matchAll(/<(Placemark)\b[\s\S]*?<\/Placemark>|<Folder\b[^>]*>\s*<name>[^<]*<\/name>|<Folder\b[^>]*>|<\/Folder>/g)) {
    if (!placemark) { if (token === '</Folder>') stack.pop(); else stack.push(token.match(/<name>([^<]*)/)?.[1] ?? ''); continue }
    const i = stack.findIndex(f => /^(Zivile|Militärische) Lufträume|^Luftsportgebiete/.test(f))
    if (i < 0) continue
    const [folder, ...sub] = stack.slice(i + 1)
    const kind = kinds.find(k => k[0].test(folder))
    if (!kind) throw new Error(`Unbekannter Ordner: ${folder}`)
    let [, group, type, short] = kind
    const name = token.match(/<name>([^<]*)/)[1].trim()
    const text = token.match(/<description>([\s\S]*?)<\/description>/)[1].replace(/<(style|script)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
    const [, upper, lower] = text.match(/Upper Limit (.*?) Lower Limit (.*?) ACHTUNG/)
    // Deckel und Boden sind die beiden ebenen Vielecke, alle anderen sind Seitenwände
    const flat = [...token.matchAll(/<coordinates>([^<]*)<\/coordinates>/g)].map(m => m[1].trim().split(/\s+/).map(q => q.split(',').map(Number)))
      .filter(p => p.every(q => q[2] === p[0][2])).sort((a, b) => b.length - a.length)[0]
    let poly = flat.map(q => [+q[0].toFixed(5), +q[1].toFixed(5)])
    if (String(poly[0]) === String(poly.at(-1))) poly.pop()
    const mid = poly.length >> 1
    poly = [...simplify(poly.slice(0, mid + 1)).slice(0, -1), ...simplify([...poly.slice(mid), poly[0]]).slice(0, -1)]
    const cls = name.match(/^Luftraumklasse (\w)/)?.[1]
    if (cls) { group = cls.toLowerCase(); type += `, Klasse ${cls}` }
    const sector = cls ? sub.at(-1) : name
    spaces.push({ group, type, name: `${short} ${sector}`, floor: parseLimit(lower), ceil: parseLimit(upper), poly })
  }
  writeFileSync(out('luftraum.json'), JSON.stringify({ stand, spaces }))
  console.log(spaces.length, 'Lufträume', Object.entries(Object.groupBy(spaces, s => s.group)).map(([k, v]) => `${k}:${v.length}`).join(' '), spaces.reduce((n, s) => n + s.poly.length, 0), 'Punkte')
}

const [cmd, ...args] = process.argv.slice(2)
await (cmd === 'raeume' ? raeume(...args) : gelaende())
