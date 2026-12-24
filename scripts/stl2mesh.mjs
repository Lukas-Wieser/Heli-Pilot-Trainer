// node scripts/stl2mesh.mjs <ordner mit STL> <ziel.json> [Teile, die fehlen sollen, mit Komma]
// Binäre STL-Dateien aus 3D Builds (mm) in kompakte Netze: {name: base64}, Aufbau siehe src/models/rotorhead/mesh.ts
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const [dir, target, skip = ''] = process.argv.slice(2)
const STEP = 0.01 // mm je Zähler
const out = {}
for (const f of readdirSync(dir).filter(f => f.endsWith('.stl') && !skip.split(',').includes(f.slice(0, -4))).sort()) {
  const b = readFileSync(`${dir}/${f}`), n = b.readUInt32LE(80)
  const ids = new Map(), pos = [], idx = []
  for (let t = 0; t < n; t++) {
    const tri = [0, 1, 2].map(k => {
      const p = [0, 1, 2].map(a => Math.round(b.readFloatLE(84 + 50 * t + 12 + 12 * k + 4 * a) / STEP)), key = p.join()
      if (!ids.has(key)) { ids.set(key, ids.size); pos.push(...p) }
      return ids.get(key)
    })
    if (new Set(tri).size === 3) idx.push(...tri)
  }
  if (ids.size > 65535 || pos.some(v => Math.abs(v) > 32767)) throw new Error(`${f}: zu groß für 16 Bit`)
  out[f.slice(0, -4)] = Buffer.concat([
    Buffer.from(new Uint32Array([ids.size, idx.length]).buffer), Buffer.from(new Int16Array(pos).buffer), Buffer.from(new Uint16Array(idx).buffer),
  ]).toString('base64')
}
writeFileSync(target, JSON.stringify(out) + '\n')
