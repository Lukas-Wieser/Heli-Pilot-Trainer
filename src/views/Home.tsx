import type { Ctx, View } from '../App'
import { en } from '../en'
import { cards, cloud, pathChapters, questions } from '../data'
import { illustrations } from '../illustrations'
import { weakest } from '../store'
import { texts } from '../translate/translate'
import buch from '../assets/start-buch.webp'

type Tile = [View, string, string, string]
const groups: [string, Tile[]][] = [
  ['Lernen', [
    ['learn', 'Lernpfad', 'Lernkarten mit Bildern, dazwischen passende Fragen.', 'kraefte'],
    ['audiobook', 'Hörbuch', 'Themen anhören, mit Zwischenzusammenfassungen.', 'schichten'],
    ['models', '3D-Modelle', 'Rotorköpfe zum Drehen, Zerlegen und Steuern.', 'rotorkopf'],
    ['airspace', 'Lufträume 3D', 'Österreichs Lufträume zum Drehen und Antippen.', 'klassen'],
    ['qcodes', 'Q-Gruppen', 'QNH, QDM & Co. sicher erkennen.', 'peilung'],
    ['calc', 'Rechnen', 'Kopfrechnen: Zeit, Strecke, Sprit, Höhe.', 'winddreieck'],
    ['pattern', 'Platzrunde', 'Anflug und Einflug in die Platzrunde üben.', 'platzrunde-winkel'],
    ['semi', 'Halbkreisflug', 'Die richtige Reiseflughöhe zum Kurs finden.', 'halbkreis'],
    ['radionav', 'VOR / NDB', 'Funknavigation im Simulator fliegen.', 'funknav-vor'],
    ['clouds', 'Wolkenquiz', 'Wolkengattungen auf Fotos erkennen.', ''],
  ]],
  ['Abfragen', [
    ['train', 'Wiederholen', 'Gemischte Fragen aus einem oder allen Fächern.', 'kreisel'],
    ['weak', 'Schwächen', 'Gezielt üben, was noch nicht sitzt.', 'vrs'],
    ['exam', 'Prüfung', 'Probeprüfung mit Zeitlimit.', 'dokumente'],
  ]],
  ['Flugfunk', [
    ['cards', 'Fragenkarten', 'Flugfunk-Fragen als Karteikarten.', 'funk'],
    ['translate', 'Übersetzen', 'Flugfunktexte zwischen Deutsch und Englisch.', 'ue-woerter'],
  ]],
]

/** Startseite: alle Funktionen auf einen Blick. */
export function Home({ state, go, open }: Ctx) {
  const done = pathChapters.filter(c => state.done[c.id]).length
  const next = pathChapters.filter(c => !c.short).find(c => !state.done[c.id])
  const weak = weakest(questions, state).length
  const status: Partial<Record<View, string>> = {
    learn: `${done} von ${pathChapters.length} Kapiteln geschafft`,
    train: `${questions.length} Fragen`,
    weak: weak ? `${weak} Schwachstellen` : '',
    cards: `${cards.length} Karten`,
  }
  return (
    <div className="start">
      <section className="hero" data-novoice>
        <div className="herotext">
          <h1>Pilot Trainer</h1>
          <p>Lern-App für die Hubschrauber-Theorie. Womit willst du anfangen?</p>
          {next && <button className="primary" onClick={() => open(next.id)}>Weiterlernen: {en(next.title)}</button>}
          {weak > 0 && <button onClick={() => go('weak')}>{weak} Schwachstellen üben</button>}
        </div>
        <img src={buch} alt="" />
      </section>
      {groups.map(([title, tiles]) => (
        <section key={title} className="subject">
          <h2>{title}</h2>
          <div className="grid">
            {tiles.filter(([v]) => v !== 'translate' || texts.length).map(([v, name, about, fig]) => (
              <button key={v} className="tile" onClick={() => go(v)}>
                <span className="vorschau" aria-hidden="true">{fig ? illustrations[fig] : <img src={cloud('cumulonimbus')} alt="" />}</span>
                <strong>{name}</strong>
                <small>{about}</small>
                {status[v] && <span className="code">{status[v]}</span>}
              </button>
            ))}
          </div>
        </section>
      ))}
      <div className="row mid">
        <button onClick={() => go('stats')}>Statistik</button>
        <button onClick={() => go('coverage')}>Abdeckung</button>
        <button onClick={() => go('settings')}>Einstellungen</button>
      </div>
    </div>
  )
}
