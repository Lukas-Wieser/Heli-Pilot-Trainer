import { useEffect, useRef, useState } from 'react'
import { column, GroupId, groups, Hit, spaces, stand } from '../airspace/model'
import { fmtLimit, LonLat } from '../airspace/openair'
import { createScene } from '../airspace/scene'
import { Rules } from './Rules'
import '../airspace/airspace.css'

const places: [string, number, number, number][] = [
  // Name, lon, lat, Abstand in km
  ['Österreich', 13.35, 47.5, 620], ['Wien', 16.45, 48.1, 160], ['Linz', 14.19, 48.23, 120], ['Salzburg', 13.0, 47.8, 120],
  ['Innsbruck', 11.35, 47.26, 130], ['Graz', 15.44, 47.0, 120], ['Klagenfurt', 14.34, 46.65, 120],
]
const cities = places.slice(1)
const ft = (n: number) => Math.round(n / 100) * 100

export function AirspaceView() {
  const host = useRef<HTMLDivElement>(null)
  const labels = useRef<(HTMLSpanElement | null)[]>([])
  const scene = useRef<ReturnType<typeof createScene>>(undefined)
  const [on, setOn] = useState<GroupId[]>(() => groups.filter(g => g.on).map(g => g.id))
  const [exaggeration, setExaggeration] = useState(10)
  const [cut, setCut] = useState<number | null>(null)
  const [point, setPoint] = useState<{ at: LonLat; hits: Hit[] }>()
  const [selected, setSelected] = useState<number | null>(null)
  const [error, setError] = useState(false)

  const pick = (at: LonLat) => { setPoint({ at, hits: column(at) }); setSelected(null) }

  useEffect(() => {
    try {
      scene.current = createScene(host.current!, () => cities.flatMap(([, lon, lat], i) =>
        labels.current[i] ? [{ el: labels.current[i]!, at: [lon, lat] as LonLat }] : []), pick)
      scene.current.fly([places[0][1], places[0][2]], places[0][3], true)
    } catch { setError(true) }
    return () => { scene.current?.dispose(); scene.current = undefined }
  }, [])
  useEffect(() => scene.current?.set({ on, exaggeration, cut, selected }), [on, exaggeration, cut, selected])
  useEffect(() => scene.current?.mark(point?.at), [point])

  const go = (name: string) => {
    const [, lon, lat, dist] = places.find(p => p[0] === name)!
    scene.current?.fly([lon, lat], dist)
    if (name === 'Österreich') { setPoint(undefined); setSelected(null) } else pick([lon, lat])
  }

  return (
    <section className="airspace">
      <div className="air-groups" role="group" aria-label="Luftraumarten">
        {groups.map(g => <button key={g.id} aria-pressed={on.includes(g.id)} style={{ '--c': g.color } as React.CSSProperties}
          onClick={() => setOn(on.includes(g.id) ? on.filter(x => x !== g.id) : [...on, g.id])}>{g.label}</button>)}
      </div>
      <div className="air-groups" role="group" aria-label="Ort">
        {places.map(([name]) => <button key={name} onClick={() => go(name)}>{name}</button>)}
      </div>
      <div className="air-host" ref={host}>
        {cities.map(([name], i) => <span key={name} ref={el => { labels.current[i] = el }} className="air-label">{name}</span>)}
        {error && <p className="air-error">Die 3D-Ansicht braucht WebGL und lässt sich hier nicht starten.</p>}
      </div>
      <p className="air-hint">Ziehen dreht, zwei Finger (oder rechte Maustaste) verschieben und zoomen. Auf das Gelände tippen zeigt alle Lufträume darüber.</p>
      <div className="air-sliders">
        <label>Höhenschnitt: <b>{cut === null ? 'aus' : `${cut.toLocaleString('de-AT')} ft MSL`}</b>
          <input type="range" min={0} max={19500} step={500} value={cut ?? 0} onChange={e => setCut(+e.target.value || null)} />
        </label>
        <label>Überhöhung: <b>{exaggeration}-fach</b>
          <input type="range" min={1} max={20} value={exaggeration} onChange={e => setExaggeration(+e.target.value)} />
        </label>
      </div>
      {point && <div className="panel">
        <h2>Über diesem Punkt <small>{point.at[1].toFixed(2)}° N, {point.at[0].toFixed(2)}° O</small></h2>
        {point.hits.length === 0 && <p>In den Daten liegt hier kein eigener Luftraum. Es gilt die allgemeine Luftraumstruktur laut AIP.</p>}
        <ul className="air-column">
          {point.hits.map(hit => {
            const i = spaces.indexOf(hit.space)
            return <li key={i}><button aria-pressed={selected === i} style={{ '--c': groups.find(g => g.id === hit.group)!.color } as React.CSSProperties}
              onClick={() => setSelected(selected === i ? null : i)}>
              <b>{hit.space.name}</b><span>Klasse/Art {hit.space.cls}</span>
              <span>{fmtLimit(hit.space.floor)} bis {fmtLimit(hit.space.ceil)}</span>
              {(hit.space.floor.ref === 'agl' && hit.space.floor.ft > 0) && <span className="dim">Untergrenze hier etwa {ft(hit.floor).toLocaleString('de-AT')} ft MSL</span>}
            </button></li>
          })}
        </ul>
      </div>}
      <div className="row"><Rules of="airspace" /></div>
      <p className="air-hint">Nur zum Lernen, nicht zur Flugplanung. Stand {stand}. Flugflächen sind bei Standarddruck gezeichnet, Höhen über Grund beim Höhenschnitt mit dem mittleren Gelände gerechnet.
        Lufträume: <a href="https://www.austrocontrol.at/en/pilots/pre-flight_preparation/aim_products/airspace_structure" target="_blank" rel="noreferrer">Austro Control</a> (kommerzielle Nutzung nur mit deren Genehmigung).
        Gelände: <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noreferrer">Terrain Tiles</a>. Grenze: Natural Earth.</p>
    </section>
  )
}
