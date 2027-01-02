import { useCallback, useEffect, useMemo, useState } from 'react'
import { version } from '../package.json'
import { subjects, questions, cards, CLOUD_QUIZ } from './data'
import { load, save, State } from './store'
import { stamp } from './sync/merge'
import { Sync, useSync } from './sync/useSync'
import { useBackNavigation } from './ui/useBackNavigation'
import { useStored } from './views/useStored'
import { useUpdate } from './update'
import { Training } from './views/Training'
import { Exam } from './views/Exam'
import { Cards } from './views/Cards'
import { Calc } from './views/Calc'
import { Pattern } from './views/Pattern'
import { QCodes } from './views/QCodes'
import { Translate } from './views/Translate'
import { texts } from './translate/translate'
import { Semi } from './views/Semi'
import { RadioNav } from './views/RadioNav'
import { Weak } from './views/Weak'
import { Remote } from './remote/Remote'
import { Voice } from './voice/Voice'
import { Welcome, welcomeSeen } from './views/Welcome'
import { News } from './views/News'
import { About } from './views/About'
import { lastSeenNews, news } from './neuigkeiten'
import { Path } from './views/Path'
import { Audiobook } from './views/Audiobook'
import { Home } from './views/Home'
import { ChapterView } from './views/Chapter'
import { Models } from './views/Models'
import { AirspaceView } from './views/Airspace'
import type { HeadType } from './models/rotorhead/content'
import { Stats } from './views/Stats'
import { Coverage } from './views/Coverage'
import { LicenceSelect } from './views/LicenceSelect'
import { filters, type Filter } from './coverage'
import { Settings } from './views/Settings'
import { Coffee } from './views/Coffee'
import logo from '../public/logo.svg?inline'

const views = { home: 'Start', learn: 'Lernpfad', audiobook: 'Hörbuch', models: '3D-Modelle', airspace: 'Lufträume 3D', train: 'Wiederholen', weak: 'Schwächen', exam: 'Prüfung', cards: 'Fragenkarten', translate: 'Übersetzen', qcodes: 'Q-Gruppen', calc: 'Rechnen', pattern: 'Platzrunde', semi: 'Halbkreisflug', radionav: 'VOR / NDB', clouds: 'Wolkenquiz', stats: 'Statistik', coverage: 'Abdeckung', settings: 'Einstellungen', about: 'Über' } as const
// Gliederung des Menüs; Statistik, Einstellungen und Über stehen ohne Überschrift abgesetzt am Ende
const groups: [string, (keyof typeof views)[]][] = [
  ['', ['home']],
  ['Lernen', ['learn', 'audiobook', 'models', 'airspace', 'qcodes', 'calc', 'pattern', 'semi', 'radionav', 'clouds']],
  ['Abfragen', ['train', 'weak', 'exam']],
  ['Flugfunk', ['cards', 'translate']],
  ['', ['stats', 'coverage', 'settings', 'about']],
]
export type View = keyof typeof views | 'chapter'
export interface Ctx { state: State; update: (f: (s: State) => State) => void; subject: string; go: (v: View, subject?: string) => void; chapter: string; model?: HeadType; showModel: (type: HeadType) => void; open: (id: string) => void; showWelcome: () => void; showNews: () => void; sync: Sync; /** „Lernen für“: nur Stoff dieser Lizenz */ licence: Filter; setLicence: (l: Filter) => void }

export default function App() {
  const [state, setState] = useState(load)
  const [view, setView] = useState<View>('home')
  const [chapter, setChapter] = useState('')
  const [model, setModel] = useState<HeadType>()
  const [subject, setSubject] = useStored('fach', 'all', ['all', ...subjects.map(s => s.id)])
  const [licence, setLicence] = useStored('lizenz', 'all' as Filter, filters as unknown as Filter[])
  const [menu, setMenu] = useState(false)
  const [welcome, setWelcome] = useState(() => !welcomeSeen())
  // id des zuletzt gesehenen Versionshinweises, solange das Fenster offen ist
  const [newsSeen, setNewsSeen] = useState(() => welcomeSeen() && lastSeenNews() < news[0].id ? lastSeenNews() : null)
  useEffect(() => save(state), [state])
  // Neuladen landet auf der Startseite, deshalb nur dort
  useUpdate(view === 'home' && !menu && !welcome && newsSeen === null)
  const sync = useSync(state, setState)
  useBackNavigation({ view, chapter, model: model ?? null }, useCallback(p => {
    setView(p.view); setChapter(p.chapter); setModel(p.model ?? undefined); setMenu(false)
  }, []))
  useEffect(() => setMenu(false), [view])
  useEffect(() => {
    if (!menu) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])
  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      setChapter(id); setView(id === CLOUD_QUIZ ? 'clouds' : 'chapter')
    }
    window.addEventListener('pilot:open', onOpen)
    return () => window.removeEventListener('pilot:open', onOpen)
  }, [])

  const ctx: Ctx = useMemo(() => ({
    state, subject, chapter, model,
    showModel: type => { setModel(type); setView('models'); window.scrollTo(0, 0) },
    showWelcome: () => setWelcome(true),
    showNews: () => setNewsSeen(lastSeenNews()),
    open: id => { setChapter(id); setView(id === CLOUD_QUIZ ? 'clouds' : 'chapter'); window.scrollTo(0, 0) },
    update: f => setState(s => stamp(s, f(s), Date.now())),
    sync, licence, setLicence,
    go: (v, s) => { if (s) setSubject(s); setModel(undefined); setView(v); window.scrollTo(0, 0) },
  }), [state, subject, chapter, model, sync, licence])

  return (
    <>
      <header>
        <button className="menu" aria-expanded={menu} aria-controls="hauptmenue" title="Menü" onClick={() => setMenu(!menu)}>Menü</button>
        <button className="brand" onClick={() => ctx.go('home')}><img src={logo} alt="" />Pilot Trainer</button>
        <span className="where">{view === 'chapter' ? '' : views[view]}</span>
        {sync.enabled && sync.needsLogin && <button className="sync" title="Mit Google Drive synchronisieren" onClick={sync.now}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.9M4 13a8 8 0 0 0 14.3 4.9M5 2v4.5h4.5M19 22v-4.5h-4.5" /></svg>
          <span>Synchronisieren</span>
        </button>}
        <Voice />
        <Remote state={state} view={view} chapter={chapter} />
        {menu && <div className="backdrop" onClick={() => setMenu(false)} />}
        {/* bleibt im DOM, damit Sprache und Fernsteuerung die Menüpunkte auch bei geschlossenem Menü finden */}
        <nav id="hauptmenue" className={menu ? 'open' : ''}>
          {groups.map(([title, items]) =>
            <div key={items[0]} role="group" aria-label={title || undefined}>
              {title && <span aria-hidden="true">{title}</span>}
              {items.filter(v => v !== 'translate' || texts.length).map(v =>
                <button key={v} className={v === view ? 'active' : ''} onClick={() => { setMenu(false); ctx.go(v) }}>{views[v]}</button>)}
            </div>)}
        </nav>
      </header>
      <main>
        {(view === 'train' || view === 'exam') &&
          <select value={subject} onChange={e => setSubject(e.target.value)}>
            <option value="all">Alle Fächer</option>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.id} {s.name}</option>)}
          </select>}
        {(view === 'train' || view === 'exam' || view === 'weak') && <LicenceSelect {...ctx} />}
        {view === 'home' && <Home {...ctx} />}
        {view === 'learn' && <Path {...ctx} />}
        {view === 'audiobook' && <Audiobook {...ctx} />}
        {view === 'chapter' && <ChapterView key={`${chapter}:${licence}`} {...ctx} />}
        {view === 'models' && <Models {...ctx} />}
        {view === 'airspace' && <AirspaceView />}
        {view === 'weak' && <Weak key={licence} {...ctx} />}
        {view === 'train' && <Training key={`${subject}:${licence}`} {...ctx} />}
        {view === 'exam' && <Exam key={`${subject}:${licence}`} {...ctx} />}
        {view === 'cards' && <Cards {...ctx} />}
        {view === 'translate' && <Translate {...ctx} />}
        {view === 'calc' && <Calc {...ctx} />}
        {view === 'pattern' && <Pattern {...ctx} />}
        {view === 'semi' && <Semi {...ctx} />}
        {view === 'radionav' && <RadioNav {...ctx} />}
        {view === 'clouds' && <ChapterView key={CLOUD_QUIZ} {...ctx} chapter={CLOUD_QUIZ} />}
        {view === 'qcodes' && <QCodes {...ctx} />}
        {view === 'stats' && <Stats {...ctx} />}
        {view === 'coverage' && <Coverage {...ctx} />}
        {view === 'settings' && <Settings {...ctx} />}
        {view === 'about' && <About />}
        <p className="disclaimer">Fragen und Lernstoff sind KI-erstellt und ungeprüft. Vor der Prüfung gegen offizielle Quellen prüfen. · Version {version} · <a href="https://github.com/Lukas-Wieser/Heli-Pilot-Trainer/issues" target="_blank" rel="noreferrer">Support auf GitHub</a> · <a href="https://github.com/Lukas-Wieser/Heli-Pilot-Trainer" target="_blank" rel="noreferrer">Quellcode (AGPL-3.0)</a> · <a href="./datenschutz.html" target="_blank">Datenschutz</a> · <a href="./nutzungsbedingungen.html" target="_blank">Nutzungsbedingungen</a></p>
        <p className="support"><Coffee /></p>
      </main>
      {welcome && <Welcome close={() => setWelcome(false)} sync={sync} />}
      {newsSeen !== null && <News seen={newsSeen} close={() => setNewsSeen(null)} />}
    </>
  )
}

