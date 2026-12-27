import { version } from '../../package.json'
import { news } from '../neuigkeiten'
import { Coffee } from './Coffee'

const repo = 'https://github.com/Lukas-Wieser/Heli-Pilot-Trainer'
const ext = { target: '_blank', rel: 'noreferrer' }

export function About() {
  return (
    <>
      <section className="panel about" data-novoice>
        <h2>Über den Pilot Trainer</h2>
        <p>Lern-App für die Hubschrauber-Theorie (CPL(H)/ATPL(H)): bebilderte Lernkarten mit Zwischenfragen, Schwächentraining, Prüfungssimulation, Flugfunk, Rechen- und Flugtrainer, 3D-Modelle und Sprachbedienung.</p>
        <p>Ich habe die App für meine eigene Ausbildung erstellt.</p>
        <p className="warn"><b>In Entwicklung.</b> Keine Gewährleistung für Richtigkeit, Vollständigkeit oder Aktualität. Die Inhalte sind KI-erstellt und nur teilweise geprüft. Nicht für Flugplanung oder Flugbetrieb verwenden.</p>
        <dl>
          <dt>Version</dt><dd>{version}</dd>
          <dt>Entwickler</dt><dd>Lukas Wieser, Liebenfels, Österreich</dd>
          <dt>Kontakt</dt><dd><a href="mailto:wlts.eu@gmail.com">wlts.eu@gmail.com</a></dd>
          <dt>Support</dt><dd><a href={`${repo}/issues`} {...ext}>Fehler melden auf GitHub</a></dd>
          <dt>Unterstützen</dt><dd><Coffee /></dd>
          <dt>Quellcode</dt><dd><a href={repo} {...ext}>GitHub</a>, Lizenz AGPL-3.0</dd>
          <dt>Bilder</dt><dd>Eigene und KI-generierte Grafiken; Wolkenfotos von Wikimedia Commons und NOAA JetStream (<a href={`${repo}#readme`} {...ext}>Bildnachweis</a>)</dd>
          <dt>Rechtliches</dt><dd><a href="./datenschutz.html" target="_blank">Datenschutz</a> · <a href="./nutzungsbedingungen.html" target="_blank">Nutzungsbedingungen</a></dd>
        </dl>
      </section>
      <section className="panel about" data-novoice>
        <h2>Versionsverlauf</h2>
        {news.map(n => <article key={n.id}>
          <h3>Version {n.version} <small>{n.date}</small></h3>
          <ul>{n.items.map(t => <li key={t}>{t}</li>)}</ul>
        </article>)}
      </section>
    </>
  )
}
