import ledger from './content/faktencheck.json'
import { factHash } from './facts-hash.mjs'

const sources = ledger.sources as Record<string, { title: string; url?: string }>
type Beleg = { h: string; src: string; date: string; punkte?: number[] }
const checked = ledger.checked as Record<string, Beleg>
const partial = ((ledger as { teil?: unknown }).teil ?? {}) as Record<string, Beleg>

// Lerntipps (kein prüfbarer Fakt) und Inhalte aus dem Kursskript: gelten nur, solange der Text unverändert ist
const { tipp, skript } = ledger as { tipp?: Record<string, string>; skript?: Record<string, string> }

const Quellen = ({ b }: { b: Beleg }) => <>{b.src.split(',').map((k, i) => {
  const s = sources[k]
  return <span key={k}>{i > 0 && ', '}{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> : s.title}</span>
})} ({b.date.split('-').reverse().join('.')})</>

/** Zeigt, ob ein Inhalt ganz, teilweise oder noch gar nicht gegen eine Quelle geprüft ist. */
export function Fact({ id, item, what }: { id: string; item: Parameters<typeof factHash>[0]; what?: string }) {
  const hash = factHash(item)
  const c = checked[id], t = partial[id]
  const label = what && `${what}: `
  if (c?.h === hash) return <p className="fact">✓ {label}Belegt: <Quellen b={c} /></p>
  if (tipp?.[id] === hash) return <p className="fact">{label}Lerntipp, kein geprüfter Fakt</p>
  if (skript?.[id] === hash) return <p className="fact open">⚠ {label}Laut Kursskript, nicht öffentlich belegt</p>
  if (t?.h !== hash) return <p className="fact open">⚠ {label}Noch nicht durch eine Quelle belegt</p>
  const points = 'points' in item ? item.points as string[] : undefined
  const offen = points?.filter((_, i) => !t.punkte?.includes(i + 1))
  return <div className="fact open">
    <p>◐ {label}Teilweise belegt{points && ` (${t.punkte?.length} von ${points.length} Punkten)`}: <Quellen b={t} /></p>
    {offen ? <details><summary>Noch nicht belegt</summary><ul>{offen.map(p => <li key={p}>{p}</li>)}</ul></details>
      : <p>Nicht jede Aussage darin ist gedeckt.</p>}
  </div>
}
