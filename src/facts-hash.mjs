// Fingerabdruck eines Inhalts: ändert sich der Text, gilt der Beleg nicht mehr.
export function factHash(item) {
  const parts = item.points ? [item.title, ...item.points, item.tip ?? ''] : [item.q, ...[].concat(item.a), item.e ?? '', ...(item.photo ? [item.photo] : [])]
  let h = 0x811c9dc5
  for (const c of JSON.stringify(parts)) h = Math.imul(h ^ c.codePointAt(0), 0x01000193)
  return (h >>> 0).toString(16).padStart(8, '0')
}
