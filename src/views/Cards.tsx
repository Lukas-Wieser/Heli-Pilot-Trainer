import { en } from '../en'
import type { Ctx } from '../App'
import { cards } from '../data'
import type { Card } from '../types'
import { answer, learned, unlearned, pick, mastery } from '../store'
import { Fact } from '../facts'
import { Nav, useHistory } from './history'
import { Learned } from './Learned'
import { Nr } from './Nr'
import { useKeys } from './useKeys'
import { useStored } from './useStored'

const topics = [...new Set(cards.map(c => c.t))]

export function Cards({ state, update }: Ctx) {
  const [topic, setTopic] = useStored('cards-topic', 'all', ['all', ...topics])
  const pool = cards.filter(c => topic === 'all' || c.t === topic)
  const history = useHistory<{ card: Card; open: boolean; rated?: boolean }>('cards', () => ({ card: pick(unlearned(pool, state), state, 1)[0], open: false }),
    e => e.rated !== undefined)
  const { card, open, rated } = history.entry

  const draw = (from: Card[], s = state) => {
    const rest = unlearned(from, s)
    return { card: pick(rest.length > 1 ? rest.filter(c => c.id !== card.id) : rest, s, 1)[0], open: false }
  }
  const changeTopic = (t: string) => {
    setTopic(t)
    history.reset(draw(cards.filter(c => t === 'all' || c.t === t)))
  }
  const show = () => history.patch({ open: true })
  const forward = () => history.forward(() => draw(pool))
  const rate = (ok: boolean) => {
    if (rated !== undefined) return
    const next = answer(state, card.id, ok)
    update(() => next)
    history.forward(() => draw(pool, next), { rated: ok })
  }
  useKeys(k => {
    if (k === 'ArrowLeft') history.back()
    else if (k === 'ArrowRight') forward()
    else if (!open && (k === ' ' || k === 'Enter')) show()
    else if (open && k === '1') rate(false)
    else if (open && k === '2') rate(true)
  })

  return (
    <>
      <select value={topic} onChange={e => changeTopic(e.target.value)}>
        <option value="all">Alle Flugfunk-Karten</option>
        {topics.map(t => <option key={t}>{t}</option>)}
      </select>
      <section className="panel" key={history.i}>
        <div className="meta"><span>Flugfunk · {card.t}</span><span>{mastery(pool, state)} % sitzt</span></div>
        {learned(state, card.id) && <Learned />}
        <Nr of={card.id.toUpperCase()} />
        <h2>{en(card.q)}</h2>
        {!open ? <button className="primary" onClick={show}>Antwort zeigen</button> : (
          <>
            <p className="answer">{card.en ? card.a : en(card.a)}</p>
            {card.en && <div className="answer-en" lang="en"><b>EN</b> {card.en}</div>}
            <Fact id={card.id} item={card} />
            {rated === undefined ? (
              <div className="row">
                <button className="bad" onClick={() => rate(false)}><kbd>1</kbd>Nicht gewusst</button>
                <button className="good" onClick={() => rate(true)}><kbd>2</kbd>Gewusst</button>
              </div>
            ) : <p className={rated ? 'pass' : 'fail'}>Bewertet: {rated ? 'Gewusst' : 'Nicht gewusst'}</p>}
          </>
        )}
        <p className="fact">Fragen: <a href="https://www.fb.gv.at/Pruefungen/fragenkataloge.html" target="_blank" rel="noreferrer">Fragenkataloge des Fernmeldebüros</a>. Antworten mit KI erstellt.</p>
        <Nav first={history.i === 0} done={rated !== undefined} back={history.back} forward={forward} />
      </section>
    </>
  )
}
