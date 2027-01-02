// Grafiken Luftrecht (010): Lizenzen, Höhenmesser, ATS/ATM, Flugplätze.
import type { ReactNode } from 'react'
import { Bild, HeliSeite, Label, Leiste, Linie, P, Pfeil, Tafel } from './illustrations-basis'
import { Karte, Tabelle } from './illustrations-cpl-basis'

const K = P.ink, W = P.white, G = '#b9c2c9', GELB = '#f2c94c', HIMMEL = '#dceaf0'
const Drei = ({ y = 20, h = 150, k }: { y?: number; h?: number; k: [string, string, string[]][] }) => <g>{k.map(([t, c, z], i) => <Karte key={t} x={15 + i * 220} y={y} w={210} h={h} t={t} c={c} z={z} />)}</g>
const Stufen = ({ k }: { k: [string, string, string][] }) => <g>{k.map(([t, u, c], i) => <g key={t}><rect x="20" y={20 + i * 62} width="200" height="50" rx="8" fill={c} stroke={K} strokeWidth="2" /><Label x={120} y={51 + i * 62} a="middle" b c={W}>{t}</Label><Label x={236} y={51 + i * 62} s={13}>{u}</Label></g>)}</g>

const definitionen = (
  <Bild title="Part-FCL: wichtige Begriffe" h={420}>
    <Drei h={180} k={[['Flugzeiten', P.blue, ['solo: Schüler allein', 'dual: mit Lehrer', 'SPIC: Schüler als PIC,', 'Lehrer beobachtet', 'instrument time =', 'Flug- + Bodenzeit']], ['Prüfungen', P.ochre, ['Skill Test: Erteilung', 'Proficiency Check:', 'Verlängern/Erneuern', 'Revalidation: vor Ablauf', 'Renewal: nach Ablauf']], ['Luftfahrzeuge', P.moss, ['Category: z. B.', 'Hubschrauber', 'Class / Type: Klasse,', 'Muster', 'Multi-pilot: für', 'mind. 2 Piloten']]]} />
    <Tafel x={20} y={216} w={320} h={66} c={P.red} t="Night" u="Ende bis Beginn der bürgerl. Dämmerung" /><Tafel x={350} y={216} w={310} h={66} c={P.blue} t="MCC · Rating" u="Crew-Zusammenarbeit · Berechtigung" />
    <Tafel x={20} y={296} w={640} h={66} c={P.moss} t="Cross-country" u="Flug zwischen Start- und Zielpunkt auf geplanter Route mit Navigation" />
    <Leiste y={390} h={30}>Lizenz berechtigt, Rating erweitert, Medical hält gültig</Leiste>
  </Bild>
)

const lizenzen = (
  <Bild title="Lizenzstufen vom LAPL zum ATPL" h={420}>
    <Stufen k={[['LAPL(H)', 'Freizeit, einmotorig bis 2000 kg', P.soft], ['PPL(H)', 'ab 17 Jahren, ohne Entgelt', P.moss], ['CPL(H)', 'ab 18, Class 1 Medical', P.blue], ['ATPL(H)', 'ab 21, 1000 h Flugzeit', P.red]]} />
    <Karte x={20} y={272} w={320} h={110} t="CPL(H) darf" c={P.blue} z={['alle PPL-Rechte; PIC/Copilot außerhalb CAT', 'PIC in Single-Pilot-CAT', 'Copilot in CAT']} />
    <Karte x={350} y={272} w={310} h={110} t="ATPL(H) darf" c={P.red} z={['zusätzlich PIC in', 'Multi-Pilot-Betrieb', 'des gewerblichen Transports']} />
    <Leiste y={390} h={30}>MPL gibt es nur für Flugzeuge</Leiste>
  </Bild>
)

const ratings = (
  <Bild title="Berechtigungen, Gültigkeit, Alter und Sprache" h={420}>
    <Tabelle x={20} y={20} w={640} cols={[16, 624]} sum={false} rows={[['Berechtigung', 'Gültigkeit'], ['Type Rating Hubschrauber (je Muster)', '12 Monate'], ['Instrument Rating / Basic IR', '12 Monate'], ['Klassenberechtigung SEP (Flugzeug)', '24 Monate'], ['Night, Mountain u. a.', 'unbefristet bzw. eigene Regeln']]} />
    <Karte x={20} y={170} w={320} h={130} t="Alter (gewerblich)" c={P.red} z={['ab 60: CAT nur in Multi-Pilot-Crew', 'ab 65: kein gewerblicher', 'Luftverkehr (CAT) mehr']} />
    <Karte x={350} y={170} w={310} h={130} t="Language Proficiency" c={P.blue} z={['für Sprechfunk nötig', 'Level 4: 4 Jahre', 'Level 5: 6 Jahre', 'Level 6: unbefristet']} />
    <Tafel x={20} y={316} w={640} h={62} c={P.moss} t="Mitführen" u="Lizenz, gültiges Medical, Lichtbildausweis; auf Verlangen der zuständigen Behörde vorzeigen" />
    <Leiste y={390} h={30}>Competent authority: Behörde, die die Lizenz ausstellt und führt</Leiste>
  </Bild>
)

const medical = (
  <Bild title="Medical: Klasse 1 und Tauglichkeit" h={420}>
    <g transform="translate(110 130)"><circle r="92" fill={W} stroke={P.red} strokeWidth="6" /><path d="M-18 -56 H18 V-18 H56 V18 H18 V56 H-18 V18 H-56 V-18 H-18 Z" fill={P.red} /></g><Label x={110} y={250} a="middle" b>Class 1: CPL, MPL, ATPL</Label>
    <Karte x={240} y={20} w={420} h={110} t="Gültigkeit Class 1" c={P.blue} z={['12 Monate', '6 Monate: Single-Pilot-CAT mit Passagieren ab 40,', 'und für alle ab 60']} />
    <Karte x={240} y={140} w={420} h={130} t="Nicht fliegen und AeMC/AME fragen bei" c={P.red} z={['Krankheit oder Verletzung mit Funktionseinschränkung', 'Operation, Klinikaufenthalt, neuem Medikament', 'Schwangerschaft, erstmals Sehhilfe', 'jeder Zweifel an der Tauglichkeit']} />
    <Tafel x={20} y={290} w={640} h={62} c={P.moss} t="Ausstellung" u="nach Untersuchung durch AeMC (Erstuntersuchung Class 1) bzw. AME" />
    <Leiste y={390} h={30}>Rechte ruhen, sobald die Tauglichkeit eingeschränkt ist</Leiste>
  </Bild>
)

const hoehe = (
  <Bild title="QNH, Standardeinstellung und Übergangsschicht" h={420}>
    <rect width="680" height="330" fill={HIMMEL} /><path d="M0 330 C120 260 200 320 320 300 S520 250 680 300 V330 Z" fill="#b7c890" />
    {([[70, 'FL: 1013,2 hPa', P.blue], [130, 'Transition Level (TRL)', P.blue], [200, 'Transition Altitude (TA)', P.red], [260, 'Altitude: QNH', P.red]] as const).map(([y, t, c]) => <g key={t}><path d={`M0 ${y} H680`} stroke={c} strokeWidth="3" strokeDasharray={y === 130 || y === 200 ? '0' : '6 6'} /><Label x={14} y={y - 8} b c={c}>{t}</Label></g>)}
    <rect y="131" width="680" height="68" fill={P.ochre} opacity="0.2" /><Label x={14} y={172} b s={14}>Transition Layer</Label>
    <Linie d="M250 290 L420 60" c={P.moss} w={4} /><Label x={300} y={120} b c={P.moss} s={13}>Steigen: bei TA auf 1013</Label><Linie d="M460 60 L650 270" c={P.ochre} w={4} /><Label x={500} y={224} b c={P.ochre} s={13}>Sinken: bei TRL auf QNH</Label><HeliSeite x={420} y={56} s={0.4} />
    <Tafel x={20} y={346} w={320} h={62} c={P.red} t="QNH: Höhe über MSL" u="QFE: Höhe über Platz (am Boden 0)" /><Tafel x={350} y={346} w={310} h={62} c={P.blue} t="FL: in 100 ft über 1013,2" u="Abstand mind. 500 ft" />
  </Bild>
)

const ats = (
  <Bild title="Flugverkehrsdienste und Lufträume" h={420}>
    <Drei h={130} k={[['ATC', P.blue, ['Area Control (ACC)', 'Approach (APP)', 'Aerodrome (TWR)', 'Klassen A bis E']], ['FIS', P.moss, ['Information und Rat', 'für sicheren,', 'effizienten Flug']], ['Alerting', P.red, ['SAR alarmieren', 'und unterstützen']]]} />
    <rect x="20" y="300" width="640" height="10" fill="#a9b0ab" /><path d="M200 300 V240 H480 V300" fill="#25678c" opacity="0.25" stroke={P.blue} strokeWidth="3" /><path d="M90 240 V185 H590 V240 H480 H200 Z" fill="#c9820f" opacity="0.2" stroke={P.ochre} strokeWidth="3" />
    <Label x={340} y={278} a="middle" b>CTR: ab Boden, mind. 5 NM in Anflugrichtung</Label><Label x={340} y={218} a="middle" b>CTA: Untergrenze mind. 700 ft AGL</Label><Label x={640} y={176} a="end" b s={14}>FIR / UIR</Label>
    <Tafel x={20} y={320} w={640} h={60} c={P.moss} t="Ziele der ATS" u="Kollisionen verhüten, Verkehr ordnen, informieren, SAR alarmieren" />
    <Leiste y={390} h={30}>Notfall: auf der benutzten Frequenz oder 121,5 MHz</Leiste>
  </Bild>
)

const atis = (
  <Bild title="FIS und ATIS" h={420}>
    <path d="M110 300 V90" stroke={K} strokeWidth="8" /><path d="M80 300 L110 160 L140 300" fill="none" stroke={K} strokeWidth="3" />{[26, 48, 70].map(r => <path key={r} d={`M${110 + r} ${90 - r} Q${110 + r * 1.6} 90 ${110 + r} ${90 + r}`} fill="none" stroke={P.blue} strokeWidth="3" />)}
    <Karte x={210} y={16} w={225} h={200} t="ATIS-Inhalt" c={P.blue} z={['Platz, Kennbuchstabe, Zeit', 'Anflugart, Piste', 'Pistenzustand, TRL', 'Wind, Sicht/RVR, Wetter', 'Wolken, Temp., Taupunkt', 'QNH, Trend', 'Hinweise']} />
    <Karte x={445} y={16} w={220} h={200} t="FIS gibt" c={P.moss} z={['SIGMET, AIRMET', 'Vulkanasche', 'Navigationsanlagen', 'Platzzustand', 'Ballone', 'Wetter auf der Strecke', 'Kollisionsgefahren']} />
    <Tafel x={210} y={232} w={455} h={66} c={P.red} t="Neue ATIS" u="bei jeder wesentlichen Änderung, neuer Buchstabe" />
    <Tafel x={20} y={316} w={640} h={62} c={P.ochre} t="Empfang bestätigen" u="Kennbuchstaben nennen; Sendung auf VHF oder VOR-Sprachkanal" />
    <Leiste y={390} h={30}>ATIS = Automatic Terminal Information Service</Leiste>
  </Bild>
)

const alarm = (
  <Bild title="Alarmphasen und Routenkennungen" h={420}>
    <Stufen k={[['INCERFA', 'Ungewissheit: z. B. 30 min keine Verbindung / überfällig', P.ochre], ['ALERFA', 'Bereitschaft: Nachfragen erfolglos, Sicherheit fraglich', '#d9632b'], ['DETRESFA', 'Notlage: Gefahr ernst und unmittelbar, z. B. Sprit leer', P.red]]} />
    <Karte x={20} y={214} w={320} h={140} t="Alerting Service" c={P.blue} z={['durch FIC oder ACC, Meldung an RCC', 'für: kontrollierte Flüge, Flüge mit', 'Flugplan oder sonst bekannt,', 'und bei unrechtmäßigem Eingriff', 'Verkehr in der Nähe wird informiert']} />
    <Karte x={350} y={214} w={310} h={140} t="RNP und Routen" c={P.moss} z={['Required Navigation Performance:', 'Genauigkeit, Integrität, Kontinuität', 'Kennung: Buchstabe + Zahl, z. B. L610', 'Vorsatz K: Hubschrauberroute', 'Vorsatz U: oberer Luftraum']} />
    <Leiste y={390} h={30}>Notlage erkannt: die ATS-Stelle verständigt sofort das RCC</Leiste>
  </Bild>
)

const clearance = (
  <Bild title="ATC-Freigabe: Bestandteile und Wiederholen" h={420}>
    {(['Rufzeichen', 'Clearance Limit', 'Route', 'Level', 'Weiteres'] as const).map((t, i) => <g key={t}><rect x={15 + i * 132} y="20" width="118" height="54" rx="8" fill={[P.blue, P.red, P.ochre, P.moss, P.soft][i]} stroke={K} strokeWidth="2" /><Label x={74 + i * 132} y={52} a="middle" b c={W} s={13}>{t}</Label>{i < 4 && <Pfeil from={[135 + i * 132, 47]} to={[146 + i * 132, 47]} w={2} />}</g>)}
    <Karte x={20} y={90} w={320} h={180} t="immer zurücklesen" c={P.red} z={['Streckenfreigaben', 'Piste: betreten, landen, starten,', 'kreuzen, halten, zurückrollen', 'Piste in Betrieb, QNH', 'SSR-Code, Frequenz', 'Level, Steuerkurs, Speed', 'Transition Level']} />
    <Karte x={350} y={90} w={310} h={180} t="Grundsätze" c={P.blue} z={['beruht nur auf bekanntem Verkehr', 'Ziel: Staffeln und Fluss ordnen', 'früh genug erteilt', 'unpassend? Neue verlangen', 'Verantwortung für Regeln bleibt', 'beim PIC', 'kein Geländeschutz (außer Vektor)']} />
    <Tafel x={20} y={286} w={320} h={70} c={P.ochre} t="Speed Control" u="nicht innerhalb 4 NM vor der Schwelle" /><Tafel x={350} y={286} w={310} h={70} c={P.moss} t="IFR → VFR" u="PIC: cancelling my IFR flight" />
    <Leiste y={390} h={30}>ATFM: wenn die Nachfrage die Kapazität übersteigt</Leiste>
  </Bild>
)

const wakecat = (
  <Bild title="Wirbelschleppenkategorien und Positionsmeldung" h={420}>
    <Tabelle x={20} y={20} w={320} cols={[14, 306]} sum={false} rows={[['Kategorie', 'MTOM'], ['J  Super', 'A380'], ['H  Heavy', '≥ 136 000 kg'], ['M  Medium', '> 7000 bis < 136 000'], ['L  Light', '≤ 7000 kg']]} />
    <Tabelle x={350} y={20} w={310} cols={[14, 296]} sum={false} rows={[['Zeitstaffelung (ohne Radar)', ''], ['M hinter H, Landung', '2 min'], ['L hinter H oder M, Landung', '3 min'], ['L/M hinter H, Start', '2 min'], ['„Heavy" beim Erstanruf nennen', '']]} />
    <Karte x={20} y={170} w={640} h={110} t="Position Report" c={P.blue} z={['Rufzeichen · Position · Zeit · FL/Höhe · nächster Punkt und Zeit · übernächster Punkt', 'nach Frequenzwechsel: Rufzeichen und Level; bei Mode C darf das Level entfallen', 'Speed nur, wenn zugewiesen oder verlangt']} />
    <Tafel x={20} y={296} w={640} h={62} c={P.red} t="Special Air-Report" u="starke Turbulenz/Vereisung, Vulkanasche, Gewitter, Leewellen, Bremswirkung" />
    <Leiste y={390} h={30}>FL-Angabe mit dem Wort „Flight Level"; ADS: automatische Positionsmeldung</Leiste>
  </Bild>
)

const staffel = (
  <Bild title="Staffelung: vertikal, lateral, longitudinal" h={420}>
    <rect width="680" height="210" fill={HIMMEL} /><HeliSeite x={130} y={56} s={0.4} /><HeliSeite x={130} y={166} s={0.4} /><Pfeil from={[130, 92]} to={[130, 134]} c={P.red} w={3} both /><Label x={142} y={118} b c={P.red} s={13}>1000 ft</Label>
    <HeliSeite x={330} y={70} s={0.4} /><HeliSeite x={400} y={150} s={0.4} /><Pfeil from={[330, 106]} to={[390, 124]} c={P.blue} w={3} both /><HeliSeite x={520} y={110} s={0.4} /><HeliSeite x={620} y={110} s={0.4} /><Pfeil from={[522, 146]} to={[620, 146]} c={P.moss} w={3} both />
    <Label x={110} y={196} a="middle" b>vertikal</Label><Label x={365} y={196} a="middle" b>lateral</Label><Label x={570} y={196} a="middle" b>longitudinal</Label>
    <Karte x={20} y={222} w={205} h={150} t="vertikal" c={P.red} z={['1000 ft bis FL290,', 'darüber 2000 ft', '(RVSM: 1000 ft', 'bis FL410)']} />
    <Karte x={238} y={222} w={205} h={150} t="lateral" c={P.blue} z={['verschiedene Orte,', 'Tracks oder', 'geografische Punkte']} />
    <Karte x={456} y={222} w={204} h={150} t="longitudinal" c={P.moss} z={['Zeit, Distanz oder', 'Mach-Technik', 'Radar: meist 5 NM', '(auch 3 NM)']} />
    <Leiste y={390} h={30}>VFR in VMC: Ausweichen ist Sache der Piloten</Leiste>
  </Bild>
)

const platzverkehr = (
  <Bild title="An- und Abflug, Platzkontrolle" h={420}>
    <rect x="40" y="150" width="600" height="40" fill="#5c6b78" /><path d="M60 170 H620" stroke={W} strokeWidth="3" strokeDasharray="22 16" /><Label x={62} y={140} b s={13}>RWY in use: meist gegen den Wind</Label><HeliSeite x={520} y={70} s={0.5} />
    <Karte x={15} y={206} w={210} h={170} t="früh beim Anflug" c={P.blue} z={['Anflugart und Piste', 'Wind, Sicht, Wolken', 'Temperatur, Taupunkt', 'QNH, Pistenzustand', 'EAT bei Warten']} />
    <Karte x={235} y={206} w={210} h={170} t="Rangfolge" c={P.red} z={['Notfälle zuerst', 'Landende vor', 'Startenden', 'Ambulanz bevorzugt', 'Wetterwarten: PIC', 'darf holden']} />
    <Karte x={455} y={206} w={210} h={170} t="TWR meldet" c={P.moss} z={['Ausfall von Anlagen', 'überfällige Ankünfte', 'Wind: magnetisch', '„RWY vacated": ganz', 'hinter der Haltelinie']} />
    <Tafel x={20} y={20} w={440} h={66} c={P.ochre} t="Visual Approach (IFR)" u="Sicht zu Gelände bzw. Platz; ATC staffelt weiter" />
    <Leiste y={390} h={30}>Der PIC darf eine ungeeignete Piste ablehnen</Leiste>
  </Bild>
)

const radar = (
  <Bild title="Radardienst, Notfälle und Funkausfall" h={420}>
    <g transform="translate(130 150)"><circle r="110" fill="#14342c" stroke={K} strokeWidth="3" />{[35, 70, 105].map(r => <circle key={r} r={r} fill="none" stroke="#3f8a6d" />)}<path d="M0 0 L76 -76" stroke="#9fe0b8" strokeWidth="3" />{[[40, -30], [-55, 25], [20, 62]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="5" fill="#d6ffe6" /><path d={`M${x} ${y} l14 -12 h20`} fill="none" stroke="#9fe0b8" /></g>)}</g>
    <Karte x={270} y={16} w={395} h={116} t="Radar" c={P.blue} z={['PSR: Echo; SSR: Transponder', 'Identifizieren: Position, Kursänderung, Code, Ident', 'Vectoring: Staffelung, Wetter umgehen; Ende mit', '„resume own navigation" · SRA: Radaranflug']} />
    <Karte x={270} y={142} w={395} h={126} t="Notfall" c={P.red} z={['7700, 7500; Vorrang', 'Emergency-Descent-Rundruf: Umgebung frei halten', 'Fuel dumping mind. 6000 ft', 'Rufzeichen bei Verwechslung ändern']} />
    <Tafel x={20} y={284} w={320} h={88} c={P.ochre} t="Funkausfall (ATS)" u="prüft Empfang durch Manöver" /><Label x={34} y={346} s={14}>sendet auf Frequenz, 121,5, Navaids</Label>
    <Tafel x={350} y={284} w={310} h={88} c={P.moss} t="AIRPROX" u="Beinahe-Zusammenstoß: Meldung" /><Label x={364} y={346} s={14}>Strayed: abgekommen; Unidentified</Label>
    <Leiste y={390} h={30}>Advisory Service: Rat ohne Freigaben</Leiste>
  </Bild>
)

const plan = (
  <Bild title="Flugplatzdaten und erklärte Strecken" h={420}>
    <rect x="130" y="90" width="380" height="34" fill="#5c6b78" /><rect x="510" y="90" width="60" height="34" fill={GELB} stroke={K} /><rect x="510" y="70" width="130" height="74" fill="none" stroke={P.blue} strokeWidth="2.5" strokeDasharray="8 5" /><Label x={540} y={112} a="middle" b s={12}>SWY</Label><Label x={606} y={64} a="middle" b s={13} c={P.blue}>CWY</Label>
    {([['TORA', 510, 160, K], ['ASDA = TORA + SWY', 570, 192, P.ochre], ['TODA = TORA + CWY', 640, 224, P.blue]] as const).map(([t, x, y, c]) => <g key={t}><Pfeil from={[130, y]} to={[x, y]} c={c} w={3} both /><Label x={136} y={y - 7} b c={c} s={13}>{t}</Label></g>)}
    <Pfeil from={[170, 60]} to={[510, 60]} c={P.red} w={3} both /><Label x={340} y={52} a="middle" b c={P.red} s={13}>LDA (ab versetzter Schwelle)</Label>
    <Karte x={20} y={244} w={320} h={132} t="Kennzahlen" c={P.blue} z={['Referenzcode: Zahl (Länge)', 'und Buchstabe (Spannweite)', 'ARP: Bezugspunkt nahe Mitte', 'Tragfähigkeit: ACN/PCN (neu ACR/PCR)', 'bis 5700 kg: Masse und Reifendruck']} />
    <Karte x={350} y={244} w={310} h={132} t="Zustand melden" c={P.red} z={['an AIS und ATS: Arbeiten, Schäden,', 'Wasser, Schnee, Eis, Schlamm,', 'Lichtausfälle', 'Runway Condition Code 6 bis 0']} />
    <Leiste y={390} h={30}>Schwelle normalerweise am Pistenende, versetzt wegen Hindernissen</Leiste>
  </Bild>
)

const flaechen = (
  <Bild title="Streifen, Sicherheitsflächen und Rollwege" h={420}>
    <rect x="30" y="40" width="620" height="170" fill="#cfd9ae" stroke={K} strokeDasharray="7 5" /><rect x="110" y="100" width="440" height="46" fill="#5c6b78" /><path d="M130 123 H530" stroke={W} strokeWidth="3" strokeDasharray="22 16" />
    <rect x="30" y="92" width="80" height="62" fill="#b7c890" stroke={K} /><rect x="550" y="92" width="80" height="62" fill="#b7c890" stroke={K} /><Label x={70} y={128} a="middle" b s={12}>RESA</Label><Label x={590} y={128} a="middle" b s={12}>RESA</Label>
    <path d="M360 146 L430 250 H650" fill="none" stroke="#8d979e" strokeWidth="26" /><path d="M360 146 L430 250 H650" fill="none" stroke={GELB} strokeWidth="3" /><Label x={40} y={62} b s={13}>Runway strip</Label>
    <Karte x={20} y={226} w={320} h={150} t="Flächen" c={P.moss} z={['Strip: schützt beim Abkommen', 'RESA: bei Zu-kurz oder Overrun', 'Clearway: Steigflugfläche', 'Stopway: Bremsfläche bei Abbruch']} />
    <Karte x={350} y={266} w={310} h={110} t="Taxiways" c={P.blue} z={['Rapid exit: Piste schneller frei', 'in Kurven breiter', 'Holding bays, Haltepositionen']} />
    <Leiste y={390} h={30}>Runway holding position: vor jeder Einmündung in die Piste</Leiste>
  </Bild>
)

const signale = (
  <Bild title="Signale und Anzeiger am Boden" h={420}>
    {([[20, 'Landeverbot'], [190, 'besondere Vorsicht']] as const).map(([x, t], i) => <g key={t}><rect x={x} y="24" width="110" height="110" fill={P.red} stroke={K} strokeWidth="2" /><path d={i ? `M${x} 24 L${x + 110} 134` : `M${x} 24 L${x + 110} 134 M${x + 110} 24 L${x} 134`} stroke={GELB} strokeWidth="14" /><Label x={x + 55} y={158} a="middle" b s={13}>{t}</Label></g>)}
    <g transform="translate(415 80)" fill={W} stroke={K} strokeWidth="2.5"><rect x="-40" y="-8" width="80" height="16" /><circle cx="-46" r="22" /><circle cx="46" r="22" /></g><Label x={415} y={158} a="middle" b s={13}>nur Pisten und Rollwege</Label>
    <g transform="translate(590 80)"><path d="M-40 -44 H40 V-24 H10 V48 H-10 V-24 H-40 Z" fill={W} stroke={K} strokeWidth="2.5" /></g><Label x={590} y={158} a="middle" b s={13}>Landerichtung (T)</Label>
    <g transform="translate(70 240)"><rect x="-44" y="-44" width="88" height="88" fill="#5c6b78" /><Label x={0} y={18} a="middle" b c={W} s={52}>H</Label></g><Label x={70} y={308} a="middle" b s={13}>Hubschrauber</Label>
    <g transform="translate(200 240)"><path d="M0 40 V-44" stroke={K} strokeWidth="5" /><path d="M2 -44 L90 -30 L90 -16 L2 -14 Z" fill="#e8632b" stroke={K} strokeWidth="2" /><path d="M24 -41 V-14 M54 -36 V-15" stroke={W} strokeWidth="11" /></g><Label x={234} y={308} a="middle" b s={13}>Windsack</Label>
    <Karte x={340} y={184} w={325} h={136} t="Signalscheinwerfer und Signalfeld" c={P.blue} z={['rot, grün, weiß; dauernd oder blinkend', 'Signalfeld: gut sichtbar, quadratisch', 'Doppelkreuz: Segelflugbetrieb', 'Pfeil: Rechtsplatzrunde']} />
    <Tafel x={20} y={330} w={640} h={50} c={P.moss} t="Mindestens ein Windrichtungsanzeiger an jedem Flugplatz" u="" />
    <Leiste y={390} h={30}>Weißes Kreuz: geschlossene Piste · gelbes: Rollweg</Leiste>
  </Bild>
)

const markierungen = (
  <Bild title="Markierungen und Schilder" h={420}>
    <rect x="20" y="20" width="400" height="130" fill="#5c6b78" />{[32, 48, 64, 98, 114, 130].map(y => <rect key={y} x="34" y={y} width="60" height="9" fill={W} />)}<g transform="translate(140 85) rotate(90)"><Label x={0} y={14} a="middle" b c={W} s={40}>09</Label></g><path d="M180 85 H410" stroke={W} strokeWidth="5" strokeDasharray="28 18" /><rect x="260" y="44" width="56" height="12" fill={W} /><rect x="260" y="114" width="56" height="12" fill={W} />
    <path d="M420 85 C500 85 520 160 520 200" fill="none" stroke="#8d979e" strokeWidth="44" /><path d="M420 85 C500 85 520 160 520 200" fill="none" stroke={GELB} strokeWidth="4" /><path d="M498 150 H546 M498 158 H546" stroke={GELB} strokeWidth="4" /><path d="M498 167 H546 M498 175 H546" stroke={GELB} strokeWidth="4" strokeDasharray="8 6" />
    <rect x="40" y="176" width="120" height="44" rx="5" fill={P.red} /><Label x={100} y={206} a="middle" b c={W} s={22}>09-27</Label><rect x="180" y="176" width="120" height="44" rx="5" fill={K} stroke={GELB} strokeWidth="3" /><Label x={240} y={206} a="middle" b c={GELB} s={22}>A</Label><rect x="320" y="176" width="120" height="44" rx="5" fill={GELB} /><Label x={380} y={206} a="middle" b s={22}>B →</Label>
    <Label x={100} y={242} a="middle" b s={13}>Gebot</Label><Label x={240} y={242} a="middle" b s={13}>Standort</Label><Label x={380} y={242} a="middle" b s={13}>Richtung</Label>
    <Karte x={20} y={258} w={320} h={118} t="Farben" c={P.ochre} z={['Piste: weiß', 'Rollweg, Vorfeld-Führung: gelb', 'Sicherheitslinien: Kontrastfarbe']} />
    <Karte x={350} y={258} w={310} h={118} t="Pistenmarkierungen" c={P.blue} z={['Kennung: mw. Richtung / 10, L C R', 'Mittellinie, Schwelle, Aufsetzzone,', 'Randstreifen']} />
    <Leiste y={390} h={30}>Gebotsschild: weiß auf rot</Leiste>
  </Bild>
)

const feuer = (
  <Bild title="Befeuerung: Farben und PAPI" h={420}>
    <rect width="680" height="260" fill="#14202e" /><path d="M250 240 L320 60 H360 L430 240 Z" fill="#2b3a4d" />
    {[0, 1, 2, 3, 4, 5].map(i => <g key={i}><circle cx={252 + i * 12} cy={236 - i * 34} r="5" fill={i > 3 ? GELB : '#fff'} /><circle cx={428 - i * 12} cy={236 - i * 34} r="5" fill={i > 3 ? GELB : '#fff'} /><circle cx="340" cy={226 - i * 32} r="3.5" fill={i > 3 ? '#ff5a4a' : '#fff'} /></g>)}
    {[262, 288, 314, 340, 366, 392, 418].map(x => <g key={x}><circle cx={x} cy="246" r="5" fill="#5be06a" /><circle cx={(x - 340) * 0.25 + 340} cy="54" r="3" fill="#ff5a4a" /></g>)}
    {[0, 1, 2, 3].map(i => <circle key={i} cx={130 + i * 26} cy="160" r="10" fill={i < 2 ? '#fff' : '#ff5a4a'} />)}<Label x={170} y={192} a="middle" b c={W} s={13}>PAPI: auf dem Gleitpfad</Label><Label x={170} y={210} a="middle" c={W} s={12}>2 weiß, 2 rot</Label>
    <Label x={460} y={80} b c={W} s={13}>Ende: rot</Label><Label x={460} y={110} b c={GELB} s={13}>Rand: letzte 600 m gelb</Label><Label x={460} y={240} b c="#5be06a" s={13}>Schwelle: grün</Label><Label x={460} y={180} c={W} s={13}>Taxiway: Mitte grün,</Label><Label x={460} y={198} c={W} s={13}>Rand blau · Stopway rot</Label>
    <Karte x={20} y={272} w={320} h={106} t="Anflug und Bake" c={P.blue} z={['Aerodrome beacon bei Nachtbetrieb', 'einfache oder Präzisions-Anflugbefeuerung', 'Überflurfeuer: zerbrechlich gebaut']} />
    <Karte x={350} y={272} w={310} h={106} t="Rollen" c={P.red} z={['Stop bars: rot', 'Runway guard lights: gelb blinkend', 'nie über rote Stop bar rollen']} />
    <Leiste y={390} h={30}>Viel weiß: zu hoch · viel rot: zu tief</Leiste>
  </Bild>
)

const hindernis = (
  <Bild title="Hindernisse, gesperrte Flächen und Rettungsdienst" h={420}>
    <rect width="680" height="190" fill={HIMMEL} /><rect y="180" width="680" height="14" fill="#a9b0ab" />
    <g>{[0, 1, 2, 3, 4].map(i => <rect key={i} x={86 - i * 0} y={140 - i * 28} width="34" height="28" fill={i % 2 ? W : '#e8632b'} stroke={K} />)}<path d="M86 180 V168" stroke={K} /><circle cx="103" cy="22" r="8" fill={P.red} stroke={W} strokeWidth="2" /></g>
    <g transform="translate(300 130)"><path d="M-40 -30 L40 30 M40 -30 L-40 30" stroke={W} strokeWidth="14" /></g><Label x={300} y={186} a="middle" b s={13}>gesperrt</Label>
    <g transform="translate(470 110)"><rect x="-70" y="10" width="110" height="50" rx="8" fill={P.red} stroke={K} strokeWidth="2.5" /><path d="M40 24 H68 L80 42 V60 H40 Z" fill={P.red} stroke={K} strokeWidth="2.5" /><circle cx="-40" cy="64" r="12" fill={K} /><circle cx="52" cy="64" r="12" fill={K} /><path d="M-60 6 H30" stroke={G} strokeWidth="7" /></g>
    <Karte x={15} y={208} w={210} h={168} t="Hindernisse" c={P.ochre} z={['Anstrich orange/rot', 'und weiß, Marker', 'Feuer: niedrig (rot),', 'mittel, hoch', 'nach Höhe', 'und Lage']} />
    <Karte x={235} y={208} w={210} h={168} t="Sperrflächen" c={P.red} z={['weißes X: Piste', 'gelbes X: Rollweg', 'Flaggen, Kegel,', 'Lichter', 'gelbe Pfeilspitzen', 'vor der Schwelle:', 'nicht nutzbar']} />
    <Karte x={455} y={208} w={210} h={168} t="Dienste" c={P.blue} z={['Rettung und Brandschutz', 'Kategorie nach Größe', 'der Luftfahrzeuge', 'Ziel: Einsatz in', 'höchstens 3 min', 'Vorfeld-, Vogel-', 'management']} />
    <Leiste y={390} h={30}>Markierte Hindernisse trotzdem mit Abstand umfliegen</Leiste>
  </Bild>
)

const organisation = (
  <Bild title="Organisationen, Lufttüchtigkeit, Kennzeichen" h={420}>
    <Drei h={180} k={[['ICAO', P.blue, ['UN-Organisation', 'Assembly, Council', '(36 Staaten), Sekretariat', 'Air Navigation', 'Commission', 'SARPs in 19 Annexes']], ['Europa', P.red, ['EASA: Regeln und', 'Zulassungen der EU', 'EUROCONTROL: ATM', 'ECAC: Konferenz', 'Behörden: Vollzug']], ['Weitere', P.moss, ['IATA: Verband der', 'Fluggesellschaften', 'Abkommen: Transit,', 'Tokio, Haag, Montreal']]]} />
    <rect x="20" y="220" width="320" height="86" rx="10" fill={W} stroke={K} strokeWidth="3" /><Label x={180} y={274} a="middle" b s={42}>OE - XYZ</Label>
    <Karte x={350} y={216} w={310} h={116} t="Annex 7" c={P.ochre} z={['Nationalität + Eintragungszeichen', 'Österreich OE, Deutschland D', 'nie wie Notsignale (SOS, PAN)', 'feuerfestes Kennschild']} />
    <Tafel x={20} y={322} w={320} h={60} c={P.blue} t="CofA (Annex 8)" u="vom Eintragungsstaat, anerkannt" /><Label x={364} y={362} s={13}>ARC: Nachprüfung, 1 Jahr gültig</Label>
    <Leiste y={390} h={30}>Ein Luftfahrzeug hat nur eine Eintragung</Leiste>
  </Bild>
)

const sar = (
  <Bild title="SAR-Organisation, Security und Unfalluntersuchung" h={420}>
    <Drei h={180} k={[['SAR (Annex 12)', P.red, ['SRR: Gebiet', 'RCC: Leitstelle', 'RSC: Nebenstelle', 'SRU: Rettungseinheit', '24 h bereit', 'Staaten kooperieren']], ['Security (Annex 17)', P.blue, ['Schutz von Passagieren,', 'Crew, Boden, Öffentlichkeit', 'nationales Programm,', 'eine zuständige Behörde', 'Kontrollen vor Zutritt', 'Cockpittür gesichert']], ['Unfall (Annex 13)', P.moss, ['Ziel: Verhütung,', 'nicht Schuld', 'Unfall, schwere Störung,', 'Störung', 'unabhängige Stelle', 'EU: VO 996/2010']]]} />
    <HeliSeite x={130} y={270} s={0.7} /><Tafel x={250} y={216} w={410} h={66} c={P.red} t="Unfall" u="Tod, schwere Verletzung, Schaden oder vermisst" /><Tafel x={250} y={296} w={410} h={66} c={P.ochre} t="Meldung" u="unverzüglich; Wrack und Daten sichern" />
    <Leiste y={390} h={30}>Security-Maßnahmen stehen auch im Programm jedes Betreibers</Leiste>
  </Bild>
)

const ais = (
  <Bild title="Flugberatungsdienst: Produkte" h={420}>
    <Drei h={190} k={[['AIP', P.blue, ['GEN: Allgemeines', 'ENR: Strecke', 'AD: Flugplätze', 'Amendments', 'AIP Supplements:', 'befristete Änderungen']], ['NOTAM', P.red, ['kurzfristig, dringend', 'Qualifier, A Ort,', 'B von, C bis,', 'E Klartext', 'SNOWTAM, ASHTAM', 'Vorflug-Bulletin']], ['AIC / AIRAC', P.ochre, ['AIC: Hinweise, die', 'nicht in AIP/NOTAM', 'gehören', 'AIRAC: feste Termine', 'alle 28 Tage,', 'Vorlauf für Updates']]]} />
    <Tafel x={20} y={230} w={640} h={66} c={P.moss} t="Aeronautical Information Service" u="sammelt, prüft und verteilt die für den Flugbetrieb nötigen Daten" />
    <Tafel x={20} y={312} w={640} h={62} c={P.blue} t="Vor und nach dem Flug" u="Briefing holen; Mängel an Anlagen danach an AIS melden (post-flight)" />
    <Leiste y={390} h={30}>Jeder Staat ist für seine Daten verantwortlich</Leiste>
  </Bild>
)

export const lawBilder: Record<string, ReactNode> = { law_defs: definitionen, law_lizenzen: lizenzen, law_ratings: ratings, law_medical: medical, law_hoehe: hoehe, law_ats: ats, law_atis: atis, law_alarm: alarm, law_clearance: clearance, law_wakecat: wakecat, law_staffel: staffel, law_platzverkehr: platzverkehr, law_radar: radar, law_plan: plan, law_flaechen: flaechen, law_signale: signale, law_markierung: markierungen, law_feuer: feuer, law_hindernis: hindernis, law_organisation: organisation, law_sar: sar, law_ais: ais }
