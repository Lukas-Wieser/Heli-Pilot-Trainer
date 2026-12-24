import ledger from './content/faktencheck.json'
import { factHash } from './facts-hash.mjs'

const sources = ledger.sources as Record<string, { title: string; url?: string }>
const checked = ledger.checked as Record<string, { h: string; src: string; date: string }>

/** Zeigt, ob ein Inhalt gegen eine Quelle geprüft ist. */
export function Fact({ id, item, what }: { id: string; item: Parameters<typeof factHash>[0]; what?: string }) {
  const c = checked[id]
  if (!c || c.h !== factHash(item)) return <p className="fact open">⚠ {what && `${what}: `}Noch nicht durch eine Quelle belegt</p>
  return <p className="fact">✓ {what && `${what}: `}Belegt: {c.src.split(',').map((k, i) => {
    const s = sources[k]
    return <span key={k}>{i > 0 && ', '}{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> : s.title}</span>
  })} ({c.date.split('-').reverse().join('.')})</p>
}
