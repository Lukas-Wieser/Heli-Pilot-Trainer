// Erzeugt die Daten der Luftraum-3D-Ansicht.
//   node scripts/luftraum.mjs gelaende                     Gelände und Staatsgrenze
//   node scripts/luftraum.mjs raeume <datei.txt> <Stand>   Lufträume aus einer OpenAir-Datei
import { readFileSync, writeFileSync } from 'node:fs'
import { inflateSync } from 'node:zlib'

const out = name => new URL(`../src/content/${name}`, import.meta.url)
const [LON0, LON1, LAT0, LAT1, W, H] = [9.4, 17.3, 46.2, 49.15, 400, 220]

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

async function raeume(file, stand) {
  const { parseOpenAir } = await import('../src/airspace/openair.ts')
  const bytes = readFileSync(file)
  let text = bytes.toString('utf8')
  if (text.includes('\ufffd')) text = bytes.toString('latin1')
  const spaces = parseOpenAir(text).map(s => ({ ...s, poly: s.poly.map(p => p.map(v => +v.toFixed(5))) }))
  writeFileSync(out('luftraum.json'), JSON.stringify({ stand, spaces }))
  console.log(spaces.length, 'Lufträume', Object.entries(Object.groupBy(spaces, s => s.cls)).map(([k, v]) => `${k}:${v.length}`).join(' '))
}

const [cmd, ...args] = process.argv.slice(2)
await (cmd === 'raeume' ? raeume(...args) : gelaende())
