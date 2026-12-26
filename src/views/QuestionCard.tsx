import { en } from '../en'
import { cloud } from '../data'
import { Fact } from '../facts'
import { Learned } from './Learned'
import { Nr } from './Nr'
import type { Shuffled } from '../store'

export function QuestionCard({ q, chosen, reveal, onChoose, learned }: {
  q: Shuffled; learned?: boolean; chosen?: string; reveal: boolean; onChoose: (o: string) => void
}) {
  return (
    <>
      {learned && <Learned />}
      <Nr of={`F-${q.nr}`} />
      <h2>{en(q.q)}</h2>
      {q.photo && <div className="figure"><img className="cloud" src={cloud(q.photo)} alt="Wolkenbild zur Frage" /></div>}
      {q.options.map((o, i) => {
        const cls = reveal ? (o === q.a[0] ? 'right' : o === chosen ? 'wrong' : '') : (o === chosen ? 'chosen' : '')
        return (
          <button key={o} className={`option ${cls}`} disabled={reveal} onClick={() => onChoose(o)}>
            <kbd>{i + 1}</kbd>{en(o)}
          </button>
        )
      })}
      {reveal && <Fact id={q.id} item={q} />}
    </>
  )
}
