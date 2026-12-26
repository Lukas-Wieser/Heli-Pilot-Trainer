import { useEffect, useRef, useState } from 'react'
import { column, GroupId, groups, Hit, spaces, stand } from '../airspace/model'
import { fmtLimit, LonLat } from '../airspace/limits'
import { CEILING, createScene } from '../airspace/scene'
import { useFullscreen } from '../ui/useFullscreen'
import { Rules } from './Rules'
import '../airspace/airspace.css'

const places: [string, number, number, number][] = [
  // Name, lon, lat, Abstand in km
  ['Österreich', 13.35, 47.5, 620], ['Wien', 16.45, 48.1, 160], ['Linz', 14.19, 48.23, 120], ['Salzburg', 13.0, 47.8, 120],
  ['Innsbruck', 11.35, 47.26, 130], ['Graz', 15.44, 47.0, 120], ['Klagenfurt', 14.34, 46.65, 120],
]
const cities = places.slice(1)
const ft = (n: number) => Math.round(n / 100) * 100
const feet = (n: number) => `${n.toLocaleString('de-AT')} ft`
const bandText = ([from, to]: [number, number]) =>
  to >= CEILING ? from === 0 ? 'alle Höhen' : `ab ${feet(from)} MSL` : from === 0 ? `bis ${feet(to)} MSL` : `${feet(from)} bis ${feet(to)} MSL`

// Ausgeblendetes merkt sich das Gerät; ohne Wahl sind alle Arten eingeschaltet
const KEY = 'pilot-trainer:auswahl:luftraum'
function savedGroups(): GroupId[] {
  try {
    const off = JSON.parse(localStorage.getItem(KEY) ?? '[]') as GroupId[]
    return groups.map(g => g.id).filter(id => !off.includes(id))
  } catch { return groups.map(g => g.id) }
}

export function AirspaceView() {
  const host = useRef<HTMLDivElement>(null)
  const labels = useRef<(HTMLSpanElement | null)[]>([])
  const scene = useRef<ReturnType<typeof createScene>>(undefined)
  const [on, setOn] = useState(savedGroups)
  const [exaggeration, setExaggeration] = useState(3)
  const [band, setBand] = useState<[number, number]>([0, CEILING])
  const [point, setPoint] = useState<{ at: LonLat; hits: Hit[] }>()
  const [selected, setSelected] = useState<number | null>(null)
  const [error, setError] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const [full, toggleFull] = useFullscreen(stage)

  const pick = (at: LonLat) => { setPoint({ at, hits: column(at) }); setSelected(null) }

  useEffect(() => {
    try {
      scene.current = createScene(host.current!, () => cities.flatMap(([, lon, lat], i) =>
        labels.current[i] ? [{ el: labels.current[i]!, at: [lon, lat] as LonLat }] : []), pick)
      scene.current.fly([places[0][1], places[0][2]], places[0][3], true)
    } catch { setError(true) }
    return () => { scene.current?.dispose(); scene.current = undefined }
  }, [])
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(groups.map(g => g.id).filter(id => !on.includes(id)))) } catch { /* ohne Speicher gilt die Wahl bis zum Neuladen */ }
  }, [on])
  useEffect(() => scene.current?.set({ on, exaggeration, band, selected }), [on, exaggeration, band, selected])
  useEffect(() => scene.current?.mark(point?.at), [point])

  const go = (name: string) => {
    const [, lon, lat, dist] = places.find(p => p[0] === name)!
    scene.current?.fly([lon, lat], dist)
    if (name === 'Österreich') { setPoint(undefined); setSelected(null) } else pick([lon, lat])
  }

  const pointList = (
    <>
      {point && <div className="panel">
        {full && <button className="air-close" onClick={() => setPoint(undefined)}>Liste schließen</button>}
        <h2>Über diesem Punkt <small>{point.at[1].toFixed(2)}° N, {point.at[0].toFixed(2)}° O</small></h2>
        {point.hits.length === 0 && <p>Für diesen Punkt enthalten die Daten keinen Luftraum.</p>}
        <ul className="air-column">
          {point.hits.map(hit => {
            const i = spaces.indexOf(hit.space)
            return <li key={i}><button aria-pressed={selected === i} style={{ '--c': groups.find(g => g.id === hit.space.group)!.color } as React.CSSProperties}
              onClick={() => setSelected(selected === i ? null : i)}>
              <b>{hit.space.name}</b><span>{hit.space.type}</span>
              <span>{fmtLimit(hit.space.floor)} bis {fmtLimit(hit.space.ceil)}</span>
              {(hit.space.floor.ref === 'agl' && hit.space.floor.ft > 0 || hit.space.floor.min) && <span className="dim">Untergrenze hier etwa {ft(hit.floor).toLocaleString('de-AT')} ft MSL</span>}
            </button></li>
          })}
        </ul>
      </div>}
    </>
  )

  // Im Vollbild liegen die Knöpfe mit im Fenster
  const toolbar = (
    <>
      <div className="air-groups" role="group" aria-label="Luftraumarten">
        {groups.map(g => <button key={g.id} aria-pressed={on.includes(g.id)} style={{ '--c': g.color } as React.CSSProperties}
          onClick={() => setOn(on.includes(g.id) ? on.filter(x => x !== g.id) : [...on, g.id])}>{g.label}</button>)}
      </div>
      <div className="air-groups" role="group" aria-label="Ort">
        {places.map(([name]) => <button key={name} onClick={() => go(name)}>{name}</button>)}
      </div>
    </>
  )

  return (
    <section className="airspace">
      {!full && toolbar}
      <div className={full ? 'air-stage full' : 'air-stage'} ref={stage}>
        <div className="air-host" ref={host}>
          {cities.map(([name], i) => <span key={name} ref={el => { labels.current[i] = el }} className="air-label">{name}</span>)}
          {error && <p className="air-error">Die 3D-Ansicht braucht WebGL und lässt sich hier nicht starten.</p>}
          <button className="air-full" aria-pressed={full} onClick={toggleFull}>{full ? 'Vollbild beenden' : 'Vollbild'}</button>
          <div className="air-sliders">
            <div>Höhenschnitt: <b>{bandText(band)}</b>
              <div className="air-band">
                <input type="range" aria-label="Untergrenze" min={0} max={CEILING} step={500} value={band[0]}
                  onChange={e => setBand([Math.min(+e.target.value, band[1] - 500), band[1]])} />
                <input type="range" aria-label="Obergrenze" min={0} max={CEILING} step={500} value={band[1]}
                  onChange={e => setBand([band[0], Math.max(+e.target.value, band[0] + 500)])} />
              </div>
            </div>
            <label>Überhöhung: <b>{exaggeration === 1 ? 'keine (echt)' : `${exaggeration}-fach`}</b>
              <input type="range" min={1} max={10} value={exaggeration} onChange={e => setExaggeration(+e.target.value)} />
            </label>
          </div>
        </div>
        {full && <div className="air-top">{toolbar}{pointList}</div>}
      </div>
      <p className="air-hint">Ziehen dreht, zwei Finger (oder rechte Maustaste) verschieben und zoomen. Auf das Gelände tippen zeigt alle Lufträume darüber.</p>
      {!full && pointList}
      <div className="row"><Rules of="airspace" /></div>
      <p className="air-hint">Nur zum Lernen, nicht zur Flugplanung. Stand {stand}. Flugflächen sind bei Standarddruck gezeichnet, beim Höhenschnitt zählen Grenzen über Grund mit dem mittleren Gelände.
        Lufträume: <a href="https://www.austrocontrol.at/en/pilots/pre-flight_preparation/aim_products/airspace_structure" target="_blank" rel="noreferrer">Austro Control</a> (nur nicht-kommerzielle Nutzung).
        Gelände: <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noreferrer">Terrain Tiles</a>. Grenze: Natural Earth.</p>
    </section>
  )
}
