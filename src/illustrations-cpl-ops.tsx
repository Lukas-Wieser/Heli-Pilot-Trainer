// Grafiken Betriebliche Verfahren (070).
import type { ReactNode } from 'react'
import { Bild, HeliSeite, Label, Leiste, Linie, P, Pfeil, Tafel } from './illustrations-basis'
import { Karte, Tabelle } from './illustrations-cpl-basis'

const K = P.ink, W = P.white, G = '#b9c2c9', SEE = '#9fc3d6'
const Drei = ({ y = 20, h = 150, k }: { y?: number; h?: number; k: [string, string, string[]][] }) => <g>{k.map(([t, c, z], i) => <Karte key={t} x={15 + i * 220} y={y} w={210} h={h} t={t} c={c} z={z} />)}</g>

const annex = (
  <Bild title="ICAO Annex 6 und EU-Regeln für den Flugbetrieb">
    <Drei k={[['Annex 6 Part I', P.blue, ['Flugzeuge im', 'internationalen', 'gewerblichen Verkehr', '(CAT)']], ['Annex 6 Part II', P.ochre, ['internationale', 'Allgemeine Luftfahrt', 'mit Flugzeugen']], ['Annex 6 Part III', P.red, ['Hubschrauber:', 'internationaler CAT', 'und allgemeine Luftfahrt', '(ohne Arbeitsflüge)']]]} />
    <Pfeil from={[340, 176]} to={[340, 214]} w={4} /><rect x="120" y="218" width="440" height="44" rx="10" fill={K} /><Label x={340} y={246} a="middle" b c={W}>EU: Verordnung (EU) Nr. 965/2012 (Air OPS)</Label>
    <Tabelle x={20} y={274} w={640} cols={[16, 626]} sum={false} rows={[['Part-CAT: gewerblicher Transport · Part-ORO: Organisation · Part-SPA: Sondergenehmigungen', ''], ['Part-NCC / NCO: nichtgewerblich · Part-SPO: Arbeitsflüge', '']]} />
    <Leiste>Gewerblich (CAT): Passagiere, Fracht oder Post gegen Entgelt</Leiste>
  </Bild>
)

const begriffe = (
  <Bild title="Flugzeit, Ausweichplätze und Lichter">
    <g transform="translate(170 110)"><circle r="92" fill={W} stroke={K} strokeWidth="2.5" /><g transform="scale(0.8) rotate(0)"><path d="M0 -70 C28 -66 34 -20 30 10 L6 80 H-6 L-30 10 C-34 -20 -28 -66 0 -70 Z" fill={G} stroke={K} strokeWidth="3" /><circle cx="-34" cy="-6" r="11" fill={P.red} stroke={K} strokeWidth="2" /><circle cx="34" cy="-6" r="11" fill={P.moss} stroke={K} strokeWidth="2" /><circle cx="0" cy="94" r="10" fill={W} stroke={K} strokeWidth="2" /></g></g>
    <Label x={170} y={228} a="middle" b s={14}>rot links · grün rechts · weiß hinten</Label><Label x={170} y={248} a="middle" s={13}>dazu rotes Anti-Collision-Licht</Label>
    <Karte x={330} y={20} w={335} h={110} t="Flight time (Hubschrauber)" c={P.blue} z={['ab Drehbeginn der Rotorblätter', 'bis Stillstand nach dem Flug', 'mit stehenden Rotoren']} />
    <Karte x={330} y={140} w={335} h={120} t="Alternate (Ausweichplatz)" c={P.ochre} z={['Start-, Strecken- oder Zielausweichplatz,', 'wenn Weiterflug oder Landung', 'am vorgesehenen Ort nicht ratsam ist']} />
    <Tafel x={20} y={276} w={320} h={66} c={P.moss} t="Maintenance Release" u="Bescheinigung: Arbeiten ordnungsgemäß" /><Tafel x={350} y={276} w={310} h={66} c={P.red} t="Flight Safety Documents" u="geordnetes System aller Betriebsunterlagen" />
    <Leiste>FDA-Programm (Flugdatenauswertung) ist Teil des Sicherheitsmanagements</Leiste>
  </Bild>
)

const aoc = (
  <Bild title="Betreiberzeugnis AOC und Managementsystem">
    <rect x="30" y="20" width="230" height="300" rx="10" fill={W} stroke={K} strokeWidth="3" /><Label x={145} y={54} a="middle" b s={22}>AOC</Label><Label x={145} y={78} a="middle" s={13}>Air Operator Certificate</Label>{[104, 124, 144, 164, 184].map(y => <path key={y} d={`M55 ${y} H235`} stroke={G} strokeWidth="5" />)}<circle cx="190" cy="262" r="34" fill="none" stroke={P.red} strokeWidth="4" /><Label x={190} y={267} a="middle" b c={P.red} s={13}>Behörde</Label>
    <Karte x={280} y={20} w={385} h={90} t="Voraussetzungen" c={P.blue} z={['Organisation, Personal, Handbücher, Flugzeuge,', 'Instandhaltung; Sitz im Mitgliedstaat']} />
    <Karte x={280} y={120} w={385} h={90} t="Operations Specifications" c={P.ochre} z={['Muster, Einsatzgebiet, Betriebsarten,', 'Sondergenehmigungen']} />
    <Karte x={280} y={220} w={385} h={100} t="Managementsystem" c={P.moss} z={['klare Verantwortung, Safety Policy,', 'Gefahren und Risiken, Training,', 'Compliance Monitoring, Meldewesen']} />
    <Leiste y={342} h={40}>Gültig, solange die Bedingungen erfüllt werden; Aufsicht durch die Behörde</Leiste>
  </Bild>
)

const dokumente = (
  <Bild title="Unterlagen an Bord und am Boden" h={420}>
    <Karte x={20} y={20} w={310} h={270} t="An Bord (jeder Flug)" c={P.blue} z={['Flughandbuch (AFM)', 'Eintragungs- und Lufttüchtigkeitszeugnis', 'Lärmzeugnis, Funklizenz', 'AOC-Kopie und Ops Specs', 'Haftpflichtversicherung', 'Bordbuch (journey log)', 'technisches Logbuch', 'Lizenzen und Medicals der Crew', 'Flugplan, NOTAM, Wetter, Karten', 'Masse-und-Schwerpunkt-Unterlagen', 'Betriebshandbuch (relevante Teile)']} />
    <Karte x={350} y={20} w={310} h={190} t="Am Boden aufbewahren" c={P.ochre} z={['Kopie Operational Flight Plan', 'Teile des technischen Logbuchs', 'eigene NOTAM-Zusammenstellung', 'Masse und Schwerpunkt', 'Meldung besonderer Ladung', 'mindestens für die Dauer des Fluges']} />
    <Tafel x={350} y={224} w={310} h={66} c={P.red} t="Nach Unfall: Recorder-Daten" u="60 Tage aufbewahren (oder länger)" />
    <Tafel x={20} y={310} w={640} h={66} c={P.moss} t="Kommandant" u="legt die Unterlagen auf Verlangen einer berechtigten Person in angemessener Zeit vor" />
  </Bild>
)

const vorbereitung = (
  <Bild title="Flugvorbereitung: Aufgaben des Kommandanten" h={420}>
    {([['Wetter', 'Start nur, wenn Vorhersage die Minima erfüllt', P.blue], ['Flugplatz / Heliport', 'nur vom Betreiber zugelassene, mit Minima', P.ochre], ['Masse und Leistung', 'Grenzen, Dokumentation', P.moss], ['Kraftstoff', 'Planung und Überwachung im Flug', P.red], ['Eis und Beläge', 'kein Start mit Eis an kritischen Flächen', P.blue], ['Passagiere', 'Briefing, Sitze, Gurte, Notausgänge', P.ochre]] as const).map(([t, u, c], i) => <g key={t}><circle cx="44" cy={42 + i * 52} r="18" fill={c} /><Label x={44} y={48 + i * 52} a="middle" b c={W}>{i + 1}</Label><Label x={76} y={38 + i * 52} b>{t}</Label><Label x={76} y={58 + i * 52} s={13}>{u}</Label></g>)}
    <Karte x={420} y={20} w={245} h={140} t="Betanken mit Passagieren" c={P.red} z={['nur mit Genehmigung/Verfahren', 'nie mit AVGAS oder Wide-Cut', 'Rotoren: nur mit Verfahren', 'Crew bereit zur Evakuierung']} />
    <Karte x={420} y={170} w={245} h={140} t="Sauerstoff (Crew)" c={P.blue} z={['Kabinenhöhe > 10 000 ft', 'länger als 30 min', 'und immer > 13 000 ft']} />
    <Leiste y={372} h={48}>An Bord: Crew am Platz bei Start und Landung; Rauchverbot nach Anweisung</Leiste>
  </Bild>
)

const minima = (
  <Bild title="Betriebsminima und Anflugkategorien" h={420}>
    <path d="M40 40 L520 250" stroke={P.blue} strokeWidth="5" /><path d="M20 254 H660" stroke={K} strokeWidth="5" /><rect x="520" y="248" width="130" height="12" fill={K} /><HeliSeite x={90} y={44} s={0.45} />
    {([[150, 'NPA: MDA/H', P.ochre], [180, 'CAT I: DH ≥ 200 ft', P.blue], [206, 'CAT II: 100–199 ft', P.moss], [232, 'CAT III: < 100 ft / keine', P.red]] as const).map(([y, t, c]) => <g key={t}><path d={`M40 ${y} H${300 + (y - 150) * 1.6}`} stroke={c} strokeWidth="2.5" strokeDasharray="7 5" /><Label x={44} y={y - 5} b c={c} s={13}>{t}</Label></g>)}
    <Tafel x={360} y={40} w={300} h={66} c={P.red} t="Unter DA/H bzw. MDA/H" u="nur mit der nötigen Sichtreferenz" />
    <Karte x={20} y={280} w={320} h={100} t="Take-off-Minima" c={P.ochre} z={['als Sicht oder RVR angegeben', 'abhängig von Befeuerung und Markierung', 'und Leistungsklasse']} />
    <Karte x={350} y={280} w={310} h={100} t="Präzisionsanflug" c={P.blue} z={['DH und RVR je Kategorie', 'und Ausrüstung', 'LVP: Verfahren bei geringer Sicht']} />
    <Leiste y={390} h={30}>Minima legt der Betreiber je Platz fest</Leiste>
  </Bild>
)

const ausruestung = (
  <Bild title="Ausrüstung: Instrumente, Recorder, Funk" h={420}>
    <Drei h={190} k={[['VFR Tag', P.moss, ['Magnetkompass', 'Uhr (h, min, s)', 'Fahrtmesser', 'Höhenmesser', 'Variometer', 'Wendezeiger/Libelle', 'Außentemperatur']], ['zusätzlich IFR/Nacht', P.blue, ['Horizont + Reserve', 'Kurskreisel', 'Staurohrheizung', 'Ersatzstatik', 'Lichter', 'Funk/Navigation', 'redundant']], ['Funk', P.ochre, ['Senden/Empfangen', 'auch 121,5 MHz', 'Audio-Wahlschalter', 'Transponder', 'Bordsprechanlage', 'Navdatenbank', 'aktuell und geprüft']]]} />
    <Tafel x={20} y={226} w={320} h={66} c={P.red} t="CVR-Pflicht" u="> 7000 kg, oder > 3175 kg ab CofA 1987" /><Tafel x={350} y={226} w={310} h={66} c={P.blue} t="FDR-Pflicht" u="> 3175 kg mit CofA ab 1.8.1999" />
    <Tafel x={20} y={306} w={640} h={66} c={P.moss} t="Recorder" u="beginnen vor der ersten Eigenbewegung, enden danach; absturzsicher" />
    <Leiste y={390} h={30}>Ersatzsicherungen an Bord; was fehlen darf, regelt die MEL</Leiste>
  </Bild>
)

const notausruestung = (
  <Bild title="Notfallausrüstung an Bord" h={420}>
    <g transform="translate(40 30)"><rect x="14" y="20" width="34" height="96" rx="12" fill={P.red} stroke={K} strokeWidth="2.5" /><path d="M22 20 V6 H48" fill="none" stroke={K} strokeWidth="5" /><Label x={31} y={138} a="middle" s={13} b>Löscher</Label></g>
    <g transform="translate(140 50)"><rect width="96" height="70" rx="8" fill={P.moss} stroke={K} strokeWidth="2.5" /><path d="M48 14 V56 M27 35 H69" stroke={W} strokeWidth="12" /><Label x={48} y={118} a="middle" s={13} b>Erste Hilfe</Label></g>
    <g transform="translate(290 40)"><rect x="14" y="18" width="52" height="88" rx="8" fill={P.ochre} stroke={K} strokeWidth="2.5" /><path d="M40 18 V0" stroke={K} strokeWidth="4" /><Label x={40} y={128} a="middle" s={13} b>ELT</Label></g>
    <g transform="translate(400 50)"><ellipse cx="60" cy="48" rx="58" ry="34" fill="#e8a33d" stroke={K} strokeWidth="2.5" /><ellipse cx="60" cy="48" rx="30" ry="14" fill={SEE} stroke={K} strokeWidth="2" /><Label x={60} y={118} a="middle" s={13} b>Life raft</Label></g>
    <g transform="translate(580 40)"><path d="M20 0 L4 40 V104 H36 V60 M44 0 L60 40 V104 H28" fill="#f2c94c" stroke={K} strokeWidth="2.5" /><Label x={32} y={128} a="middle" s={13} b>Weste</Label></g>
    <Karte x={20} y={190} w={205} h={190} t="Basis" c={P.red} z={['mind. 1 Verbandkasten', 'Handfeuerlöscher im', 'Cockpit; Kabine je nach', 'Sitzzahl', 'mind. 1 automatischer', 'ELT (121,5 und 406)', 'Einbruchstellen markiert']} />
    <Karte x={238} y={190} w={205} h={190} t="Über Wasser" c={P.blue} z={['Rettungswesten', 'Life rafts ab > 10 min', '(PC1/2) bzw. > 3 min', '(PC3) Flugzeit vom Land', 'Survival-ELT je Floß', 'Notschwimmer', 'Überlebensanzüge']} />
    <Karte x={456} y={190} w={204} h={190} t="Kabine" c={P.ochre} z={['Gurte, Kindersitze', 'Anschnall-/Rauchzeichen', 'Notbeleuchtung', 'Notausstiege', 'Megafon (große Kabine)', 'Axt / Brechstange', 'je nach Größe']} />
    <Leiste y={390} h={30}>Lage und Bedienung gehören ins Passagierbriefing</Leiste>
  </Bild>
)

const crew = (
  <Bild title="Besatzung: Training, Checks und Flugzeiten" h={420}>
    <path d="M40 70 H640" stroke={K} strokeWidth="5" />
    {([[80, 'Conversion', 'neuer Betreiber/Typ', P.blue], [210, 'Differences', 'andere Variante', P.ochre], [340, 'Line Check', '12 Monate', P.moss], [470, 'OPC', '6 Monate', P.red], [600, 'Recurrent', '12 Monate', P.blue]] as const).map(([x, t, u, c]) => <g key={t}><circle cx={x} cy="70" r="14" fill={c} stroke={W} strokeWidth="3" /><Label x={x} y={44} a="middle" b s={14}>{t}</Label><Label x={x} y={106} a="middle" s={12}>{u}</Label></g>)}
    <Karte x={15} y={130} w={210} h={170} t="Flight Crew" c={P.blue} z={['Kommandant mit voller', 'Verantwortung', 'Recency: 3 Starts und', 'Landungen in 90 Tagen', 'Strecken- und Platz-', 'kenntnis', 'CRM-Training']} />
    <Karte x={235} y={130} w={210} h={170} t="Crew-Mitglieder" c={P.ochre} z={['Cabin Crew: ab MOPSC', 'über 19', 'fit und nüchtern', 'Senior Cabin Crew', 'bei mehreren', 'Task Specialists sind', 'keine Cabin Crew']} />
    <Karte x={455} y={130} w={210} h={170} t="FTL" c={P.red} z={['FDP: Flugdienstzeit', 'Rest: Ruhezeit', 'Standby: Bereitschaft', 'Kommandant darf bei', 'Unvorhergesehenem', 'verlängern/kürzen', 'Hubschrauber: national']} />
    <Tafel x={20} y={316} w={640} h={66} c={P.moss} t="Nachweise" u="Training und Checks werden dokumentiert und aufbewahrt" />
  </Bild>
)

const handbuch = (
  <Bild title="Betriebshandbuch Teile A bis D, MEL und Flugplan">
    {([['A', 'Allgemein / Grundsätze', 'Enteisen, Wetter, Wake, Security, Unfälle, Downwash', P.blue], ['B', 'Typbezogen', 'Normal-/Notverfahren, Leistung, MEL, CDL, Evakuierung', P.red], ['C', 'Strecken und Plätze', 'Minima, Karten, Mindesthöhen', P.ochre], ['D', 'Training', 'Programme und Checks', P.moss]] as const).map(([b, t, u, c], i) => <g key={b}><rect x="20" y={20 + i * 62} width="52" height="52" rx="8" fill={c} stroke={K} strokeWidth="2" /><Label x={46} y={54 + i * 62} a="middle" b c={W} s={24}>{b}</Label><Label x={86} y={42 + i * 62} b>{t}</Label><Label x={86} y={62 + i * 62} s={12}>{u}</Label></g>)}
    <Karte x={456} y={20} w={208} h={110} t="MMEL → MEL" c={P.red} z={['Hersteller-Liste (MMEL)', 'Betreiber-Liste nie', 'weniger streng']} />
    <Karte x={456} y={140} w={208} h={118} t="Journey Log / OFP" c={P.blue} z={['Flug, Zeiten, Crew', 'Flugplan: Kurs, Zeit,', 'Kraftstoff', '3 Monate aufbewahren']} />
    <Tafel x={20} y={274} w={640} h={66} c={P.moss} t="Regeln" u="klar, aktuell, verbindlich; Änderungen genehmigt oder gemeldet; Crew hat jederzeit Zugang" />
    <Leiste>Inoperativ nach Flugbeginn: Verfahren im Handbuch, Kommandant entscheidet</Leiste>
  </Bild>
)

const eis = (
  <Bild title="Vereisung, Enteisen und Holdover">
    <g transform="translate(40 40)"><path d="M10 70 C40 20 160 24 290 70 C160 92 40 98 10 70 Z" fill={G} stroke={K} strokeWidth="3" /><path d="M10 70 C-8 62 0 40 24 40 L22 52 L40 38 L38 50 C24 56 16 62 10 70 Z" fill="#dff1f7" stroke={P.blue} strokeWidth="2.5" /><Pfeil from={[150, 30]} to={[150, -20]} c={P.blue} w={5} /><Label x={162} y={-6} b c={P.blue} s={13}>Auftrieb bis −30 %</Label><Pfeil from={[260, 100]} to={[330, 100]} c={P.red} w={5} /><Label x={200} y={128} b c={P.red} s={13}>Widerstand bis +40 %</Label></g>
    <Karte x={410} y={20} w={255} h={150} t="Clean Aircraft Concept" c={P.red} z={['Kein Start mit Eis, Schnee', 'oder Reif auf kritischen', 'Flächen (außer AFM erlaubt)', 'Pre-take-off check', 'symmetrisch behandeln']} />
    <Tafel x={20} y={190} w={320} h={66} c={P.blue} t="De-icing / Anti-icing" u="entfernen / neue Bildung verhindern" /><Tafel x={350} y={190} w={310} h={66} c={P.ochre} t="Holdover Time" u="Schutzdauer; abgelaufen: neu behandeln" />
    <Tafel x={20} y={270} w={320} h={66} c={P.moss} t="Fluids: Type I bis IV" u="I dünn (enteisen), II–IV verdickt" /><Tafel x={350} y={270} w={310} h={66} c={P.red} t="One-step / Two-step" u="ein oder zwei Arbeitsgänge" />
    <Leiste>Sicherheit geht vor Zeit- und Kostendruck</Leiste>
  </Bild>
)

const voegel = (
  <Bild title="Vogelschlag und Lärm">
    <rect width="680" height="170" fill="#dceaf0" /><HeliSeite x={200} y={80} s={0.75} />{[[380, 50], [430, 72], [465, 40], [500, 85], [420, 108]].map(([x, y]) => <path key={x} d={`M${x} ${y} q10 -10 18 0 q8 -10 18 0`} fill="none" stroke={K} strokeWidth="3.5" />)}
    <Karte x={20} y={186} w={320} h={150} t="Vogelschlag" c={P.red} z={['Info: Flugvorbereitung, AIP ENR 5.6', 'Anziehend: Deponien, Kläranlagen,', 'frisch gepflügte Felder, Gewässer', 'Schäden: Scheiben, Rotor, Sonden', 'Melden: sofort ATS, danach Bericht']} />
    <Karte x={350} y={186} w={310} h={150} t="Lärmminderung" c={P.blue} z={['Verfahren legt der Betreiber fest', 'Details: AIP AD 2 und AD 3', 'Hubschrauber: Höhe, Wohngebiete', 'meiden, Fly-neighbourly-Profile', 'Sicherheit geht immer vor']} />
    <Leiste>Der Kommandant darf ein Lärmverfahren aus Sicherheitsgründen ablehnen</Leiste>
  </Bild>
)

const feuer = (
  <Bild title="Feuerlöscher, Brandklassen und Rauch" h={420}>
    <Tabelle x={20} y={20} w={640} cols={[16, 240, 380, 500, 624]} sum={false} rows={[['Löschmittel', 'Feststoff A', 'Flüssig B', 'elektrisch', 'Metall D'], ['Halon / Ersatz', 'ja', 'ja', 'ja', 'nein'], ['CO₂', 'bedingt', 'ja', 'ja', 'nein'], ['Wasser', 'ja', 'nein', 'nein', 'nein'], ['Pulver', 'ja', 'ja', 'ja', 'nur D-Pulver']]} />
    <Karte x={20} y={170} w={320} h={150} t="Vorsicht" c={P.ochre} z={['Halon und CO₂: Atemgefahr', 'danach lüften', 'Pulver: Sicht und Geräte', 'Wasser nie auf Strom oder Sprit']} />
    <Karte x={350} y={170} w={310} h={150} t="Rauch / Feuer" c={P.red} z={['AFM-Checkliste (typabhängig)', 'Quelle abschalten: Heizung, Strom', 'Lüftung nach Verfahren', 'so rasch wie möglich landen', 'Vergaser-/Triebwerkbrand: AFM']} />
    <Leiste y={340} h={40}>Lithium-Akkus: mit Halon löschen, dann mit viel Wasser kühlen</Leiste>
  </Bild>
)

const security = (
  <Bild title="Security, Transpondercodes und Gefahrgut" h={420}>
    {([['7500', 'unrechtmäßiger Eingriff', P.red], ['7600', 'Funkausfall', P.ochre], ['7700', 'Notfall', P.blue]] as const).map(([c, t, f], i) => <g key={c}><rect x={20 + i * 220} y="20" width="200" height="74" rx="10" fill={f} stroke={K} strokeWidth="2" /><Label x={120 + i * 220} y={58} a="middle" b c={W} s={30}>{c}</Label><Label x={120 + i * 220} y={82} a="middle" c={W} s={13}>{t}</Label></g>)}
    <Karte x={20} y={112} w={320} h={150} t="Security" c={P.blue} z={['ICAO Annex 17, VO (EG) 300/2008', 'Screening, Sicherheitsbereiche', 'unbegleitetes Gepäck nicht mitnehmen', 'Eingriffe: Behörde melden', 'Durchsuchung nach Checkliste']} />
    <Karte x={350} y={112} w={310} h={150} t="Im Fall einer Entführung" c={P.red} z={['ATS informieren, Code 7500', 'Abweichung vom Kurs/Level', 'möglichst melden', 'ATS fragt Code zur Bestätigung:', 'nicht antworten = bestätigt']} />
    {([[70, '3', P.red], [160, '2', P.moss], [250, '6', W], [340, '7', '#f2c94c'], [430, '8', G], [520, '9', W]] as const).map(([x, n, c]) => <g key={n}><path d={`M${x + 35} 280 l34 34 -34 34 -34 -34z`} fill={c} stroke={K} strokeWidth="2.5" /><Label x={x + 35} y={340} a="middle" b>{n}</Label></g>)}
    <Leiste y={360} h={60}>Gefahrgut: 9 Klassen mit UN-Nummer; Annex 18 und ICAO Doc 9284 (Technical Instructions)</Leiste>
  </Bild>
)

const gefahrgut = (
  <Bild title="Gefahrgut: Annahme, Information und Meldung" h={420}>
    {([['Genehmigung', 'Betreiber braucht SPA.DG'], ['Verpackung', 'nach Technical Instructions'], ['Annahme', 'Checkliste, Kennzeichen, Papiere'], ['Kontrolle', 'keine Schäden, Lecks, Verunreinigung'], ['Verladen', 'Trennung unverträglicher Güter'], ['Kommandant', 'schriftlich informiert (NOTOC)']] as const).map(([t, u], i) => <g key={t}><rect x="20" y={18 + i * 54} width="150" height="40" rx="8" fill={P.blue} /><Label x={95} y={43 + i * 54} a="middle" b c={W} s={14}>{t}</Label><Label x={186} y={43 + i * 54} s={13}>{u}</Label>{i < 5 && <Pfeil from={[95, 59 + i * 54]} to={[95, 71 + i * 54]} w={3} />}</g>)}
    <Karte x={440} y={20} w={225} h={140} t="Ausnahmen" c={P.moss} z={['Bordausrüstung', 'Ambulanzflüge', '(z. B. Sauerstoff)', 'bestimmte persönliche', 'Gegenstände']} />
    <Karte x={440} y={170} w={225} h={160} t="Notfall / Meldung" c={P.red} z={['im Notfall: ATC über', 'Gefahrgut informieren', 'Unfälle, Vorfälle und', 'falsch deklarierte', 'Güter an Behörden', 'melden']} />
    <Leiste y={360} h={60}>Manches ist ganz verboten, manches nur in Frachtflugzeugen erlaubt</Leiste>
  </Bild>
)

const wake = (
  <Bild title="Wirbelschleppen: Entstehung, Wind und Abstand">
    <path d="M0 210 H420" stroke={K} strokeWidth="4" /><path d="M10 206 C90 206 130 190 180 130 S300 60 410 50" fill="none" stroke={K} strokeWidth="2.5" strokeDasharray="8 5" />
    {[[210, 112], [260, 88], [310, 72], [360, 62]].map(([x, y]) => <path key={x} d={`M${x} ${y + 24} a14 14 0 1 1 13 -12 a9 9 0 1 1 -9 -8`} fill="none" stroke={P.blue} strokeWidth="2.5" />)}
    <circle cx="150" cy="168" r="6" fill={P.red} /><Label x={144} y={158} a="end" b c={P.red} s={13}>Beginn: Rotation</Label><Label x={300} y={148} b c={P.blue} s={13}>sinken und driften</Label>
    <Karte x={436} y={20} w={230} h={142} t="stärkste Wirbel" c={P.red} z={['schwer', 'langsam', 'clean (ohne Klappen)', 'Hubschrauber: im', 'langsamen Vorwärtsflug']} />
    <Karte x={436} y={170} w={230} h={120} t="Wind" c={P.ochre} z={['Windstille: halten lange', 'leichter Querwind', '(3–5 kt) hält einen', 'Wirbel auf der Piste']} />
    <Tafel x={20} y={230} w={400} h={80} c={P.moss} t="Ausweichen" u="Abstände einhalten; über der Flugbahn bleiben" /><Label x={34} y={294} s={13}>hinter schweren: nach deren Aufsetzpunkt landen</Label>
    <Leiste y={340} h={40}>Bei Bodenkontakt wandern die Wirbel seitlich nach außen</Leiste>
  </Bild>
)

const notlandung = (
  <Bild title="Ditching, Vorsorge- und Notlandung" h={420}>
    <Drei h={130} k={[['Ditching', P.blue, ['beabsichtigte', 'Notwasserung']], ['Precautionary', P.ochre, ['Vorsorgelandung,', 'solange noch Kontrolle', 'und Leistung da sind']], ['Emergency', P.red, ['Notlandung:', 'sofort erforderlich,', 'z. B. Autorotation']]]} />
    <rect x="15" y="164" width="300" height="120" fill={SEE} /><path d="M15 240 q25 -14 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V284 H15 Z" fill="#6f9fb8" /><HeliSeite x={190} y={206} s={0.6} />
    <Karte x={325} y={164} w={340} h={120} t="Entscheidung" c={P.moss} z={['Ursache, Restzeit, Gelände, Wind, Licht', 'Seegang, Rettung, Wassertemperatur', 'Mayday, 7700, Position senden']} />
    <Karte x={20} y={296} w={320} h={84} t="Passagierbriefing" c={P.blue} z={['Gurte, Brace-Position, lose Teile,', 'Westen (erst draußen aufblasen), Ausstieg']} />
    <Karte x={350} y={296} w={310} h={84} t="Danach" c={P.red} z={['Triebwerk aus, Rotor steht, evakuieren,', 'sammeln, Erste Hilfe, ELT, melden']} />
    <Leiste y={390} h={30}>Wasser: gegen den Wind, Fahrt gering, Ausstieg nach Rotorstillstand</Leiste>
  </Bild>
)

const boeen = (
  <Bild title="White-out, starker Wind und Gebirge" h={420}>
    <rect x="15" y="15" width="210" height="150" fill="#e8eef0" stroke={K} strokeWidth="2" /><HeliSeite x={130} y={80} s={0.55} />{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={25 + (i * 53) % 190} cy={100 + (i * 29) % 60} r="3.5" fill={W} stroke={G} />)}
    <rect x="235" y="15" width="210" height="150" fill="#dceaf0" stroke={K} strokeWidth="2" /><HeliSeite x={355} y={100} s={0.55} />{[35, 55, 140].map(y => <Pfeil key={y} from={[248, y]} to={[300, y]} c={P.blue} w={3} />)}
    <rect x="455" y="15" width="210" height="150" fill="#dceaf0" stroke={K} strokeWidth="2" /><path d="M455 165 L540 60 L580 110 L620 80 L665 130 V165 Z" fill="#8d979e" stroke={K} strokeWidth="2" /><Linie d="M462 40 C500 30 530 20 560 45 S600 120 640 130" c={P.red} w={3} /><Pfeil from={[630, 124]} to={[652, 134]} c={P.red} w={3} />
    <Drei y={178} h={196} k={[['White-/Brown-out', P.ochre, ['Rotor wirbelt Schnee,', 'Staub, Sand auf', 'Sichtreferenz weg:', 'Orientierungsverlust', 'Take-off ohne Verweilen,', 'Landung mit Referenz,', 'Go-around bereit']], ['Starker Wind', P.blue, ['Windgrenzen (Envelope)', 'aus dem AFM', 'Blade sailing beim', 'An-/Abstellen', 'Böen: Vertikal-', 'geschwindigkeit und', 'Rotordrehzahl']], ['Gebirge', P.red, ['Dichtehöhe: wenig Reserve', 'Auf-/Abwinde, Rotoren', 'Leeseite meiden', 'Anflug mit Ausweg', 'Kabel, Wetterwechsel', 'flacher Horizont', 'täuscht']]]} />
    <Leiste y={390} h={30}>Immer einen Fluchtweg offenhalten</Leiste>
  </Bild>
)

const downwash = (
  <Bild title="Rotorabwind: Wirkung am Boden">
    <rect y="270" width="680" height="12" fill="#a9b0ab" /><HeliSeite x={340} y={130} s={1.1} />
    {[-1, 1].map(s => <g key={s}>{[40, 90, 140].map(x => <path key={x} d={`M${340 + s * x} 120 C${340 + s * (x + 6)} 220 ${340 + s * (x + 30)} 258 ${340 + s * (x + 130)} 262`} fill="none" stroke={P.blue} strokeWidth="3" />)}<path d={`M${340 + s * 268} 256 c${s * 40} -10 ${s * 30} -90 ${s * -30} -110`} fill="none" stroke={P.ochre} strokeWidth="3" strokeDasharray="7 5" /></g>)}
    {[70, 96, 590, 616, 120].map((x, i) => <rect key={x} x={x} y={240 - (i % 3) * 22} width="12" height="9" fill={P.red} transform={`rotate(${i * 40} ${x} ${240 - (i % 3) * 22})`} />)}
    <Label x={80} y={40} b c={P.ochre}>Rezirkulation</Label><Label x={600} y={40} a="end" b>lose Gegenstände, Gischt, Erde</Label>
    <Tafel x={20} y={292} w={640} h={60} c={P.red} t="Gefahren" u="Sachschäden, Verletzte, Bodenerosion, Sichtverlust, Teile im Rotor" />
    <Leiste>Im Schwebeflug am stärksten: Abstand zu Personen und leichten Flugzeugen</Leiste>
  </Bild>
)

const pisten = (
  <Bild title="Pistenzustand, SNOWTAM und Aquaplaning">
    <Tabelle x={20} y={20} w={320} cols={[14, 306]} sum={false} rows={[['Runway Condition Code', ''], ['6  trocken', 'dry'], ['5  gut (z. B. nass)', 'good'], ['4  mittel bis gut', ''], ['3  mittel', 'medium'], ['2  mittel bis schlecht', ''], ['1  schlecht', 'poor'], ['0  sehr schlecht', 'less than poor']]} />
    <Karte x={360} y={20} w={305} h={120} t="SNOWTAM" c={P.blue} z={['Belag je Pistendrittel: Art,', 'Bedeckung, Tiefe, Code', 'auch Rollwege und Vorfeld', 'Gefahr: Schneefontänen, Gleiten']} />
    <Karte x={360} y={152} w={305} h={130} t="Aquaplaning (Radfahrwerk)" c={P.red} z={['dynamisch, viskos,', 'reverted rubber', 'rollendes Rad: 9 × √psi kt', 'stehendes Rad: 7,7 × √psi kt', '(gilt beim Aufsetzen)']} />
    <Tafel x={20} y={246} w={320} h={80} c={P.ochre} t="Special Air-Report" u="wenn die Bremswirkung" /><Label x={34} y={308} s={14}>schlechter ist als gemeldet</Label>
    <Leiste y={342} h={40}>Hubschrauber mit Kufen: auf Eis, Schnee und Schlamm auf Anfrieren achten</Leiste>
  </Bild>
)

const spo = (
  <Bild title="Arbeitsflüge: Außenlast und Personen am Haken">
    <HeliSeite x={200} y={70} s={0.9} /><path d="M196 110 V230" stroke={K} strokeWidth="3" /><path d="M170 230 H222 L232 280 H160 Z" fill="#d9a35c" stroke={K} strokeWidth="2.5" /><rect y="300" width="340" height="12" fill="#a9b0ab" />
    <Label x={196} y={296} a="middle" b s={13}>HESLO</Label>
    <Karte x={360} y={20} w={305} h={100} t="HESLO (Außenlast)" c={P.ochre} z={['Betriebsverfahren und Ausrüstung:', 'Lasthaken mit Notabwurf,', 'Wiegen, Briefing, Bodenpersonal']} />
    <Karte x={360} y={130} w={305} h={100} t="HEC (Personen außen)" c={P.red} z={['redundante Aufhängung,', 'Leistung mit Reserve,', 'Funk/Zeichen, Training']} />
    <Karte x={360} y={240} w={305} h={100} t="Task Specialist" c={P.blue} z={['Aufgaben am/vom Hubschrauber', 'befolgt Anweisungen und SOP,', 'meldet Gefahren dem Kommandanten']} />
    <Leiste y={350} h={32}>Gewerbliche SPO: wiederkehrende Checks (OPC)</Leiste>
  </Bild>
)

export const opsBilder: Record<string, ReactNode> = { ops_annex: annex, ops_begriffe: begriffe, ops_aoc: aoc, ops_dokumente: dokumente, ops_vorbereitung: vorbereitung, ops_minima: minima, ops_ausruestung: ausruestung, ops_notausruestung: notausruestung, ops_crew: crew, ops_handbuch: handbuch, ops_eis: eis, ops_voegel: voegel, ops_feuer: feuer, ops_security: security, ops_gefahrgut: gefahrgut, ops_wake: wake, ops_notlandung: notlandung, ops_wetter: boeen, ops_downwash: downwash, ops_pisten: pisten, ops_spo: spo }
