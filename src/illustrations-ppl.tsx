// Grafiken zu den Ergänzungen für PPL(H): Wetter, Navigation, Funk, Mensch, Instrumente, Verfahren.
import type { ReactNode } from 'react'
import { Bild, Bogen, HeliSeite, Label, Leiste, Linie, P, Pfeil, polar, Tafel, Wolke } from './illustrations-basis'

const K = P.ink, W = P.white
const Spalte = ({ x, t, zeilen, w = 210 }: { x: number; t: string; zeilen: string[]; w?: number }) => (
  <g><rect x={x - w / 2} y="18" width={w} height="344" rx="12" fill={W} stroke={K} strokeWidth="2" /><Label x={x} y={46} a="middle" b s={t.length > 14 ? 14 : 16}>{t}</Label>
    {zeilen.map((z, i) => <Label key={z} x={x} y={292 + i * 20} a="middle" s={13}>{z}</Label>)}</g>
)
const Kasten = ({ x, y, w, h, t, u, f = W }: { x: number; y: number; w: number; h: number; t: string; u?: string; f?: string }) => (
  <g><rect x={x} y={y} width={w} height={h} rx="8" fill={f} stroke={K} strokeWidth="2.5" /><Label x={x + w / 2} y={y + (u ? 22 : h / 2 + 5)} a="middle" b s={15}>{t}</Label>{u && <Label x={x + w / 2} y={y + 42} a="middle" s={13}>{u}</Label>}</g>
)

const niederschlag = (
  <Bild title="Niederschlagsarten: Sprühregen aus Stratus, Regen aus Nimbostratus, Hagel aus Cumulonimbus, gefrierender Regen durch Inversion">
    <Spalte x={90} w={158} t="Sprühregen" zeilen={['sehr kleine Tropfen', 'unter 0,5 mm', 'aus Stratus']} />
    <Spalte x={256} w={158} t="Regen, Schnee" zeilen={['größere Tropfen', 'bzw. Eiskristalle', 'Dauer: Ns']} />
    <Spalte x={422} w={158} t="Hagel" zeilen={['Eiskörner, mehrfach', 'im Aufwind getragen', 'nur aus Cb']} />
    <Spalte x={589} w={158} t="Gefrierender Regen" zeilen={['Schnee schmilzt oben,', 'Regen gefriert', 'beim Aufprall']} />
    <Wolke x={90} y={100} s={0.9} />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={46 + (i % 6) * 17 + (i % 2) * 5} cy={140 + Math.floor(i / 6) * 26} r="1.6" fill={P.blue} />)}
    <Wolke x={256} y={100} s={1} c="#cfd6db" u="#aab4bc" />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${218 + (i % 4) * 24} ${140 + Math.floor(i / 4) * 32} l-7 17`} stroke={P.blue} strokeWidth="3" strokeLinecap="round" />)}
    <path d="M370 130 C350 110 372 92 392 98 C396 62 448 58 458 92 C486 92 488 128 462 134 Z" fill="#8d99a3" /><Pfeil from={[400, 200]} to={[400, 126]} c={P.red} w={4} />{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={425 + (i % 3) * 20} cy={155 + Math.floor(i / 3) * 34} r="6" fill={W} stroke={K} strokeWidth="2" />)}
    <Wolke x={589} y={92} s={0.8} /><rect x="516" y="150" width="146" height="34" fill="#f6cabf" /><Label x={589} y={172} a="middle" s={13} b>warm, über 0 °C</Label><rect x="516" y="184" width="146" height="50" fill="#cfe0e4" /><Label x={589} y={212} a="middle" s={13} b>kalt, unter 0 °C</Label>
    {[540, 570, 600, 630].map(x => <g key={x}><circle cx={x} cy="139" r="3" fill={W} stroke={K} /><circle cx={x} cy="194" r="3.500" fill={P.blue} /></g>)}<path d="M516 240 H662" stroke="#7fb4c8" strokeWidth="9" />
    <Leiste>Gefrierender Regen: sofort raus, er vereist den Hubschrauber in Minuten</Leiste>
  </Bild>
)

const drucksysteme = (
  <Bild title="Isobarenkarte mit Hoch, Tief, Rücken, Trog und Sattel auf der Nordhalbkugel">
    <rect width="680" height="380" fill="#e7efe9" />
    <g fill="none" stroke={K} strokeWidth="2">{[34, 64, 96].map(r => <ellipse key={r} cx="150" cy="190" rx={r * 1.15} ry={r} />)}{[34, 64, 96].map(r => <ellipse key={r} cx="520" cy="190" rx={r} ry={r * 1.05} />)}
      <path d="M262 190 Q300 90 318 36 M408 190 Q370 90 352 36 M262 200 Q300 290 318 360 M408 200 Q370 290 352 360" /></g>
    <Label x={150} y={203} a="middle" b s={38} c={P.blue}>H</Label><Label x={520} y={203} a="middle" b s={38} c={P.red}>T</Label>
    <Bogen x={150} y={190} r={80} a={20} b={120} c={P.blue} w={4} /><Bogen x={150} y={190} r={80} a={200} b={300} c={P.blue} w={4} />
    <Bogen x={520} y={190} r={80} a={120} b={20} c={P.red} w={4} /><Bogen x={520} y={190} r={80} a={300} b={200} c={P.red} w={4} />
    <circle cx="335" cy="195" r="7" fill={P.ochre} stroke={K} strokeWidth="2" /><Label x={335} y={172} a="middle" b s={14}>Sattel</Label>
    <Tafel x={14} y={14} w={222} h={52} c={P.blue} t="Hoch: Absinken" u="meist ruhig, auch Dunst" />
    <Tafel x={444} y={14} w={222} h={52} c={P.red} t="Tief: Aufsteigen" u="Wolken und Niederschlag" />
    <Tafel x={14} y={310} w={222} h={52} c={P.blue} t="Rücken (ridge)" u="Ausläufer hohen Drucks" />
    <Tafel x={444} y={310} w={222} h={52} c={P.red} t="Trog (trough)" u="Ausläufer tiefen Drucks" />
    <Leiste>Nordhalbkugel: um das Hoch im Uhrzeigersinn, um das Tief dagegen</Leiste>
  </Bild>
)

const karten = (
  <Bild title="Kartenprojektionen: Lambert-Kegelprojektion und Mercator-Zylinderprojektion">
    {[175, 505].map((x, i) => <g key={x}><rect x={x - 155} y="18" width="310" height="344" rx="12" fill={W} stroke={K} strokeWidth="2" /><Label x={x} y={46} a="middle" b>{['Lambert (Kegel)', 'Mercator (Zylinder)'][i]}</Label></g>)}
    <circle cx="175" cy="180" r="70" fill="#cfe0e4" stroke={K} strokeWidth="2" /><path d="M175 62 L62 224 M175 62 L288 224" stroke={P.ochre} strokeWidth="3" fill="none" /><ellipse cx="175" cy="146" rx="59" ry="11" fill="none" stroke={P.red} strokeWidth="2.5" /><ellipse cx="175" cy="196" rx="94" ry="16" fill="none" stroke={P.red} strokeWidth="2.5" />
    <rect x="435" y="68" width="140" height="190" fill="none" stroke={P.ochre} strokeWidth="3" /><circle cx="505" cy="163" r="70" fill="#cfe0e4" stroke={K} strokeWidth="2" /><ellipse cx="505" cy="163" rx="70" ry="14" fill="none" stroke={P.red} strokeWidth="2.5" />
    {['winkeltreu (conformal)', 'Maßstab nahezu gleich', 'Gerade ≈ Großkreis', 'VFR-Karte ICAO 1:500 000'].map((t, i) => <Label key={t} x={175} y={290 + i * 20} a="middle" s={14}>{t}</Label>)}
    {['winkeltreu (conformal)', 'Maßstab wächst zu den Polen', 'Gerade = Kursgleiche', '(rhumb line)'].map((t, i) => <Label key={t} x={505} y={290 + i * 20} a="middle" s={14}>{t}</Label>)}
    <Leiste>1:500 000 heißt: 1 cm auf der Karte sind 5 km in der Natur</Leiste>
  </Bild>
)

const zeit = (
  <Bild title="Erde mit Breite und Länge sowie Umrechnung von UTC in Ortszeit">
    <circle cx="180" cy="190" r="140" fill="#cfe0e4" stroke={K} strokeWidth="3" />
    {[-90, -45, 45, 90].map(d => <ellipse key={d} cx="180" cy="190" rx={140 * Math.abs(Math.sin(d * Math.PI / 180))} ry="140" fill="none" stroke={P.soft} />)}
    {[-70, 70].map(y => <path key={y} d={`M${180 - 121} ${190 + y} H${180 + 121}`} stroke={P.soft} />)}
    <path d="M40 190 H320" stroke={P.red} strokeWidth="4" /><path d="M180 50 V330" stroke={P.blue} strokeWidth="4" />
    <Label x={326} y={195} b s={13} c={P.red}>0°</Label><Label x={180} y={40} a="middle" b s={13} c={P.blue}>Greenwich 0°</Label>
    <Tafel x={360} y={28} w={300} h={52} c={P.red} t="Breite (latitude)" u="0° bis 90° N/S, 1' = 1 NM" />
    <Tafel x={360} y={92} w={300} h={52} c={P.blue} t="Länge (longitude)" u="0° bis 180° E/W ab Greenwich" />
    <Tafel x={360} y={156} w={300} h={52} c={P.ochre} t="Erddrehung" u="15° je Stunde, 1° = 4 Minuten" />
    <Tafel x={360} y={220} w={300} h={52} c={P.moss} t="Österreich" u="MEZ = UTC + 1 h, Sommer UTC + 2 h" />
    <Label x={360} y={310} s={15} b>Im Flugbetrieb gilt immer UTC.</Label><Label x={360} y={334} s={13}>Beispiel Winter: 10:00 Ortszeit = 09:00 UTC</Label>
    <Leiste>Östlich ist die Sonne früher da: Ortszeit größer als UTC</Leiste>
  </Bild>
)

const wellen = (
  <Bild title="Funkwellen: Bodenwelle, Raumwelle und quasioptische Ausbreitung von VHF">
    <rect width="680" height="300" fill="#dceaf0" /><path d="M0 24 Q340 -6 680 24" stroke={P.blue} strokeWidth="3" strokeDasharray="10 7" fill="none" /><Label x={12} y={46} s={14} c={P.blue} b>Ionosphäre</Label>
    <path d="M0 330 Q340 220 680 330 V380 H0 Z" fill={P.moss} />
    <Linie d="M70 296 V258" w={6} /><circle cx="70" cy="254" r="7" fill={P.red} />
    <Linie d="M70 284 Q340 222 620 290" c={P.ochre} w={5} /><Label x={340} y={298} a="middle" b s={14} c={W}>Bodenwelle: LF, MF (NDB)</Label>
    <Linie d="M70 250 L300 16 L600 286" c={P.blue} w={3} dash="4 6" /><Label x={306} y={52} s={14} b c={P.blue}>Raumwelle: v. a. HF, nachts MF</Label>
    <Linie d="M70 250 L520 214" c={P.red} w={3} /><g transform="translate(548 205)"><HeliSeite x={0} y={0} s={0.26} /></g><Label x={356} y={196} s={14} b c={P.red}>VHF: Sichtlinie</Label>
    <Tafel x={20} y={328} w={320} h={52} c={P.red} t="VHF-Reichweite in NM" u="≈ 1,23 × (√h Sender + √h Empfänger) in ft" />
    <Tafel x={356} y={328} w={304} h={52} c={P.blue} t="Sprechfunk: 118 bis 137 MHz" u="Notfrequenz 121,500 MHz" />
    <Leiste>Höher fliegen heißt weiter funken; Berge schatten ab</Leiste>
  </Bild>
)

const radar = (
  <Bild title="Primärradar empfängt das Echo, Sekundärradar fragt den Transponder ab">
    <rect width="680" height="300" fill="#dceaf0" /><rect y="300" width="680" height="80" fill={P.moss} />
    <g transform="translate(560 90)"><HeliSeite x={0} y={0} s={0.5} /></g>
    <path d="M70 300 V250 M40 250 Q70 205 110 232 Z" stroke={K} strokeWidth="6" fill={W} />
    <Pfeil from={[108, 205]} to={[470, 70]} c={P.blue} w={4} /><Label x={180} y={130} b s={14} c={P.blue}>Abfrage 1030 MHz</Label>
    <Pfeil from={[488, 112]} to={[124, 250]} c={P.red} w={4} /><Label x={300} y={222} b s={14} c={P.red}>Antwort 1090 MHz: Code, Höhe</Label>
    <Tafel x={20} y={20} w={300} h={52} c={K} t="Primärradar" u="Echo: Richtung und Entfernung" />
    <Tafel x={20} y={312} w={310} h={52} c={P.red} t="Squawk 7700 / 7600 / 7500" u="Notfall / Funkausfall / Entführung" />
    <Tafel x={350} y={312} w={310} h={52} c={P.blue} t="VFR ohne Anweisung: 7000" u="Mode C meldet die Druckhöhe" />
    <Leiste>Mode S sendet zusätzlich eine eindeutige Adresse (24 bit)</Leiste>
  </Bild>
)

const vorgeraet = (
  <Bild title="VOR mit Radialen und Kursanzeige, DME misst die Schrägentfernung">
    <g transform="translate(170 190)">{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 0 L${polar(0, 0, 130, i * 30)}`} stroke={i === 3 ? P.red : P.soft} strokeWidth={i === 3 ? 4 : 1.5} />)}
      {[0, 90, 180, 270].map(a => { const [x, y] = polar(0, 0, 148, a).split(' ').map(Number); return <Label key={a} x={x} y={y + 5} a="middle" b s={13}>{String(a).padStart(3, '0')}</Label> })}
      <path d="M-16 0 L-8 -14 H8 L16 0 L8 14 H-8 Z" fill={W} stroke={K} strokeWidth="3" /><circle r="3" fill={K} /></g>
    <g transform="translate(262 190)"><HeliSeite x={0} y={0} s={0.24} /></g><Label x={216} y={232} b s={13} c={P.red}>Radial 090</Label>
    <Tafel x={360} y={28} w={300} h={52} c={P.red} t="Radial" u="missweisend VON der Station" />
    <Tafel x={360} y={92} w={300} h={52} c={P.blue} t="VOR: 108,00 bis 117,95 MHz" u="VHF, also nur in Sichtlinie" />
    <Tafel x={360} y={156} w={300} h={52} c={P.ochre} t="Kennung abhören (Morse)" u="erst dann benutzen" />
    <Tafel x={360} y={220} w={300} h={52} c={P.moss} t="DME: Schrägentfernung" u="UHF, Laufzeit Frage und Antwort" />
    <Label x={360} y={310} s={14}>Voller Zeigerausschlag am VOR: 10° oder mehr</Label><Label x={360} y={332} s={14}>TO/FROM zeigt, auf welcher Seite du bist</Label>
    <Leiste>Die VOR-Anzeige hängt nicht vom Steuerkurs ab, sondern vom Standort</Leiste>
  </Bild>
)

const gnss = (
  <Bild title="Satellitennavigation: vier Satelliten bestimmen Position und Zeit">
    <rect width="680" height="380" fill="#24384c" />
    {([[90, 60], [260, 34], [430, 44], [590, 80]] as const).map(([x, y], i) => <g key={i}><Linie d={`M${x} ${y} L330 228`} c={P.ochre} w={2} dash="5 6" /><g transform={`translate(${x} ${y})`}><rect x="-10" y="-9" width="20" height="18" fill={W} /><rect x="-40" y="-6" width="26" height="12" fill={P.blue} /><rect x="14" y="-6" width="26" height="12" fill={P.blue} /></g></g>)}
    <path d="M0 380 V310 Q340 230 680 310 V380 Z" fill={P.moss} /><g transform="translate(330 240)"><HeliSeite x={0} y={0} s={0.4} /></g>
    <Tafel x={16} y={130} w={222} h={52} c={P.ochre} t="4 Satelliten: 3D" u="3 Raumachsen + Uhrzeit" />
    <Tafel x={420} y={130} w={248} h={52} c={P.red} t="RAIM: ab 5 Satelliten" u="Fehler finden, ab 6 ausschließen" />
    <Tafel x={16} y={310} w={320} h={52} c={P.blue} t="Störungen" u="Abschattung, Jamming, Spoofing" />
    <Tafel x={344} y={310} w={320} h={52} c={K} t="VFR: nur Hilfsmittel" u="Karte und Außensicht bleiben Basis" />
    <Leiste y={380} h={40}>GPS, GLONASS, Galileo, BeiDou · Datenbank aktuell halten</Leiste>
  </Bild>
)

const Schritt = ({ n, y, t, u }: { n: number; y: number; t: string; u: string }) => (
  <g><circle cx="44" cy={y + 24} r="20" fill={P.red} /><Label x={44} y={y + 30} a="middle" c={W} b>{n}</Label><Kasten x={78} y={y} w={380} h={52} t={t} u={u} /></g>
)
const funkausfall = (
  <Bild title="Verhalten bei Funkausfall im Sichtflug">
    <Schritt n={1} y={18} t="Fehler suchen" u="Lautstärke, Frequenz, Headset, Stecker, Sicherung" />
    <Schritt n={2} y={86} t="Transponder 7600" u="Funkausfall anzeigen" />
    <Schritt n={3} y={154} t="Blind senden" u="Position und Absicht („transmitting blind“)" />
    <Schritt n={4} y={222} t="In Sichtwetter bleiben" u="nächsten geeigneten Platz anfliegen und landen" />
    <Schritt n={5} y={290} t="Ankunft melden" u="so rasch wie möglich an die Flugsicherung" />
    <g transform="translate(575 110)"><circle r="56" fill={K} /><Label x={0} y={12} a="middle" b s={34} c={P.ochre}>7600</Label></g>
    <g transform="translate(575 250)"><circle r="42" fill={W} stroke={K} strokeWidth="3" /><circle r="16" fill="#3fa45a" /><Label x={0} y={68} a="middle" s={13}>Lichtsignale vom Turm</Label><Label x={0} y={86} a="middle" s={13}>beachten</Label></g>
    <Leiste>Zuerst fliegen, dann funken: kein Funk ist kein Notfall an sich</Leiste>
  </Bild>
)

const gedaechtnis = (
  <Bild title="Informationsverarbeitung: Sinne, Wahrnehmung, Arbeitsgedächtnis, Entscheidung, Handlung und Langzeitgedächtnis">
    {([['Sinne', 'sensorischer Speicher', 'unter 1 s bis Sekunden'], ['Wahrnehmung', 'Filtern und Deuten', 'Erwartung färbt'], ['Arbeitsgedächtnis', 'wenige Einheiten', 'ohne Üben ≈ 20 s'], ['Handlung', 'entscheiden, tun', 'Rückmeldung prüfen']] as const).map(([t, u, v], i) => <g key={t}><rect x={14 + i * 168} y="70" width="148" height="92" rx="10" fill={i === 2 ? '#f4dfb4' : W} stroke={K} strokeWidth="2.5" /><Label x={88 + i * 168} y={96} a="middle" b s={14}>{t}</Label><Label x={88 + i * 168} y={122} a="middle" s={12}>{u}</Label><Label x={88 + i * 168} y={144} a="middle" s={12}>{v}</Label>{i < 3 && <Pfeil from={[163 + i * 168, 116]} to={[181 + i * 168, 116]} w={4} />}</g>)}
    <Kasten x={190} y={236} w={300} h={62} t="Langzeitgedächtnis" u="Wissen, Erlebnisse, Fertigkeiten (motorisch)" f="#cfe0e4" />
    <Pfeil from={[380, 166]} to={[380, 232]} c={P.blue} w={4} both /><Label x={392} y={204} s={13}>speichern, abrufen</Label>
    <Tafel x={20} y={14} w={420} h={44} c={P.red} t="Aufmerksamkeit ist begrenzt" u="" />
    <Label x={340} y={340} a="middle" s={14}>Checklisten, Notizen und Zurücklesen entlasten das Arbeitsgedächtnis.</Label>
    <Leiste>Selektiv: eines genau. Geteilt: mehreres, aber jedes schlechter</Leiste>
  </Bild>
)

const gifte = (
  <Bild title="Alkohol, Medikamente und Schlaf: Grenzen für Piloten">
    <Spalte x={120} t="Alkohol" zeilen={['gewerblich: 8 h Abstand,', 'höchstens 0,2 ‰;', 'nie unter Einfluss fliegen']} />
    <Spalte x={340} t="Medikamente" zeilen={['auch rezeptfreie können', 'müde machen: erst', 'Fliegerarzt fragen']} />
    <Spalte x={560} t="Schlaf" zeilen={['Schlafdefizit summiert sich;', 'Tief am frühen Morgen', '(ca. 2 bis 6 Uhr)']} />
    <g transform="translate(120 170)"><path d="M-34 -60 H34 L28 -10 Q24 12 0 14 Q-24 12 -28 -10 Z" fill={W} stroke={K} strokeWidth="4" /><path d="M-30 -30 H30 L28 -10 Q24 12 0 14 Q-24 12 -28 -10 Z" fill="#8e2f3a" /><path d="M0 14 V60 M-26 62 H26" stroke={K} strokeWidth="5" /><path d="M-60 -70 L60 70" stroke={P.red} strokeWidth="9" strokeLinecap="round" /></g>
    <g transform="translate(340 170) rotate(-35)"><rect x="-70" y="-28" width="140" height="56" rx="28" fill={W} stroke={K} strokeWidth="4" /><path d="M0 -28 H42 A28 28 0 0 1 42 28 H0 Z" fill={P.ochre} stroke={K} strokeWidth="4" /></g>
    <g transform="translate(560 170)"><circle r="64" fill="#24384c" /><path d="M14 -40 A42 42 0 1 0 40 22 A34 34 0 0 1 14 -40 Z" fill="#fff3d2" /><Label x={30} y={-14} c={W} b s={18}>z z</Label></g>
    <Leiste>IMSAFE: Bist du nicht fit, fliegst du nicht</Leiste>
  </Bild>
)

const vibrationen = (
  <Bild title="Vibrationen nach Frequenz: niedrig vom Hauptrotor, mittel und hoch von Heckrotor, Antrieb und Triebwerk">
    {([['Niedrig', 'Hauptrotor', 'Spurlauf, Unwucht', 2, P.blue], ['Mittel', 'Rotor, lose Teile', 'oft in der Zelle spürbar', 6, P.ochre], ['Hoch', 'Heckrotor, Triebwerk', 'Summen, Kribbeln in Pedalen', 18, P.red]] as const).map(([t, u, v, n, c], i) => <g key={t}><rect x="16" y={20 + i * 112} width="648" height="98" rx="10" fill={W} stroke={K} strokeWidth="2" /><Label x={32} y={52 + i * 112} b c={c}>{t}</Label><Label x={32} y={76 + i * 112} s={14}>{u}</Label><Label x={32} y={98 + i * 112} s={13}>{v}</Label>
      <Linie d={`M300 ${69 + i * 112} ` + Array.from({ length: 340 }, (_, x) => `L${300 + x} ${69 + i * 112 + Math.sin(x / 340 * n * 2 * Math.PI) * (32 - i * 8)}`).join(' ')} c={c} w={3} /></g>)}
    <Leiste>Neue oder stärkere Vibration: landen und prüfen lassen</Leiste>
  </Bild>
)

const warnungen = (
  <Bild title="Warnpanel mit roten Warnungen und gelben Vorsichtsmeldungen">
    <rect x="30" y="20" width="620" height="230" rx="12" fill="#141b22" />
    {([['LOW RPM', 1], ['ENG OUT', 1], ['ENG FIRE', 1], ['XMSN OIL P', 1], ['CHIP MGB', 0], ['FUEL LOW', 0], ['HYD', 0], ['GEN', 0]] as const).map(([t, rot], i) => <g key={t}><rect x={48 + (i % 4) * 150} y={rot ? 44 : 144} width="136" height="70" rx="6" fill={rot ? P.red : '#e8b923'} /><Label x={116 + (i % 4) * 150} y={(rot ? 44 : 144) + 42} a="middle" b s={17} c={rot ? W : K}>{t}</Label></g>)}
    <Tafel x={30} y={268} w={300} h={52} c={P.red} t="Rot: Warnung (warning)" u="sofort handeln" />
    <Tafel x={350} y={268} w={300} h={52} c="#e8b923" t="Gelb: Vorsicht (caution)" u="bald handeln, Checkliste" />
    <Label x={340} y={348} a="middle" s={14}>Master Caution lenkt den Blick aufs Panel. Namen der Lampen sind Beispiele.</Label>
    <Leiste>Radarhöhenmesser (radio altimeter) warnt vor zu geringer Höhe über Grund</Leiste>
  </Bild>
)

const Rund = ({ x, y, t, u, a, c = '#3fa45a' }: { x: number; y: number; t: string; u: string; a: number; c?: string }) => (
  <g><circle cx={x} cy={y} r="66" fill={K} /><circle cx={x} cy={y} r="59" fill="#141b22" /><path d={`M${polar(x, y, 50, -120)} A50 50 0 0 1 ${polar(x, y, 50, 60)}`} stroke={c} strokeWidth="8" fill="none" /><path d={`M${x} ${y} L${polar(x, y, 46, a)}`} stroke={W} strokeWidth="4" strokeLinecap="round" /><circle cx={x} cy={y} r="5" fill={W} /><Label x={x} y={y + 36} a="middle" c={W} b s={13}>{t}</Label><Label x={x} y={y + 88} a="middle" s={13}>{u}</Label></g>
)
const triebwerkinstr = (
  <Bild title="Triebwerks- und Rotorinstrumente: Doppeldrehzahlmesser, Drehmoment, Temperatur, Öl und Ladedruck">
    <Rund x={116} y={96} t="N2 / NR" u="Triebwerk und Rotor" a={30} /><Rund x={340} y={96} t="TRQ" u="Drehmoment zum Getriebe" a={-10} /><Rund x={564} y={96} t="TOT" u="Turbinentemperatur" a={0} />
    <Rund x={116} y={270} t="N1" u="Gaserzeuger" a={20} /><Rund x={340} y={270} t="OIL P/T" u="Öldruck und -temperatur" a={-30} /><Rund x={564} y={270} t="MAP" u="Ladedruck (Kolben)" a={-45} />
    <Leiste>Zwei Zeiger, eine Skala: Gehen N2 und NR auseinander, treibt das Triebwerk nicht</Leiste>
  </Bild>
)

const leistungsdiagramm = (
  <Bild title="Schwebeflugdiagramm lesen: mit Druckhöhe beginnen, zur Temperatur, dann zur Höchstmasse">
    <rect x="80" y="30" width="400" height="290" fill={W} stroke={K} strokeWidth="2.5" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${80 + (i + 1) * 50} 30 V320`} stroke="#cdd5d8" />)}{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M80 ${30 + (i + 1) * 48} H480`} stroke="#cdd5d8" />)}
    {([[0, '+20 °C'], [50, '0 °C'], [100, '-20 °C']] as const).map(([d, t]) => <g key={t}><Linie d={`M${250 + d * 1.2 - 40} 44 L${400 + d * 0.5} 300`} c={P.blue} w={2.5} /><Label x={204 + d * 1.2} y={62} a="end" s={12} c={P.blue}>{t}</Label></g>)}
    <Pfeil from={[80, 175]} to={[349, 175]} c={P.red} w={4} /><Pfeil from={[349, 175]} to={[349, 320]} c={P.red} w={4} /><circle cx="349" cy="175" r="6" fill={P.red} />
    <Label x={66} y={180} a="end" b s={13}>6000</Label><Label x={349} y={340} a="middle" b s={13} c={P.red}>1180 kg</Label><Label x={20} y={24} b s={13}>Druckhöhe ft</Label><Label x={480} y={356} a="end" b s={13}>höchste Masse</Label>
    <Tafel x={494} y={56} w={176} h={52} c={P.red} t="1. Druckhöhe" u="waagrecht nach rechts" /><Tafel x={494} y={122} w={176} h={52} c={P.blue} t="2. Temperatur" u="bis zur Kurve (OAT)" /><Tafel x={494} y={188} w={176} h={52} c={P.red} t="3. Masse ablesen" u="senkrecht nach unten" />
    <Label x={582} y={272} a="middle" s={13}>Fantasiewerte,</Label><Label x={582} y={290} a="middle" s={13}>nur zum Üben</Label>
    <Leiste>IGE und OGE haben getrennte Diagramme: das richtige wählen</Leiste>
  </Bild>
)

const annex6 = (
  <Bild title="Regelwerk für den Flugbetrieb: ICAO Annex 6, EU-Verordnung 965/2012 und Betriebshandbuch">
    <Kasten x={150} y={20} w={380} h={60} t="ICAO Annex 6, Teil III" u="Betrieb von Hubschraubern (weltweite Standards)" f="#cfe0e4" />
    <Pfeil from={[340, 82]} to={[340, 112]} w={4} />
    <Kasten x={150} y={114} w={380} h={60} t="VO (EU) 965/2012 (Air OPS)" u="in der EU unmittelbar geltendes Recht" f="#f4dfb4" />
    <Pfeil from={[240, 176]} to={[120, 216]} w={4} /><Pfeil from={[340, 176]} to={[340, 216]} w={4} /><Pfeil from={[440, 176]} to={[560, 216]} w={4} />
    <Kasten x={20} y={220} w={200} h={62} t="Part-NCO" u="nicht gewerblich, einfach" /><Kasten x={240} y={220} w={200} h={62} t="Part-CAT" u="gewerblicher Transport" /><Kasten x={460} y={220} w={200} h={62} t="Part-SPO" u="Spezialbetrieb (Arbeit)" />
    <Label x={340} y={324} a="middle" s={15} b>Privatflug mit PPL(H) im leichten Hubschrauber: meist Part-NCO</Label><Label x={340} y={348} a="middle" s={13}>Gewerbliche Betreiber brauchen zusätzlich ein Betriebshandbuch (operations manual).</Label>
    <Leiste>PIC: verantwortlich für Sicherheit, Vorbereitung und Entscheidung</Leiste>
  </Bild>
)

const laerm = (
  <Bild title="Lärmarm fliegen: hoch bleiben, steil an- und abfliegen, Wohngebiete umfliegen">
    <rect width="680" height="300" fill="#dceaf0" /><rect y="300" width="680" height="80" fill={P.moss} />
    {[300, 340, 380].map(x => <g key={x}><rect x={x} y="272" width="28" height="28" fill={W} stroke={K} strokeWidth="2" /><path d={`M${x - 4} 272 L${x + 14} 254 L${x + 32} 272 Z`} fill={P.red} stroke={K} strokeWidth="2" /></g>)}
    <Linie d="M40 292 C90 140 180 90 354 80 S560 150 640 292" c={P.blue} w={4} dash="9 7" />
    <g transform="translate(354 62)"><HeliSeite x={0} y={0} s={0.42} /></g>
    <Label x={24} y={64} b s={14}>steil steigen</Label><Label x={656} y={64} a="end" b s={14}>steil anfliegen</Label><Pfeil from={[354, 100]} to={[354, 246]} c={P.ochre} w={3} both /><Label x={366} y={180} b s={14}>Höhe</Label>
    <Tafel x={16} y={310} w={210} h={52} c={P.ochre} t="Abstand" u="Wohngebiete meiden" /><Tafel x={234} y={310} w={212} h={52} c={P.blue} t="Blattschlagen" u="(BVI) im Sinkflug meiden" /><Tafel x={454} y={310} w={210} h={52} c={P.red} t="Sanft steuern" u="wenig Schräglage, ruhig" />
    <Leiste>Veröffentlichte Lärmverfahren und An-/Abflugrouten des Platzes befolgen</Leiste>
  </Bild>
)

const windscherung = (
  <Bild title="Microburst: erst Gegenwind, dann Abwind, dann Rückenwind">
    <rect width="680" height="310" fill="#dceaf0" /><path d="M250 70 C220 40 270 16 310 26 C330 -4 420 0 430 34 C480 30 490 76 450 82 Z" fill="#6f7d88" /><rect y="310" width="680" height="70" fill={P.moss} />
    {[310, 340, 370].map(x => <Pfeil key={x} from={[x, 90]} to={[x, 220]} c={P.blue} w={5} />)}
    <Linie d="M310 230 C290 290 200 296 110 290" c={P.blue} w={5} /><Pfeil from={[140, 291]} to={[96, 289]} c={P.blue} w={5} /><Linie d="M370 230 C390 290 480 296 570 290" c={P.blue} w={5} /><Pfeil from={[540, 291]} to={[584, 289]} c={P.blue} w={5} />
    {([[110, '1', 'Gegenwind:', 'Fahrt steigt'], [340, '2', 'Abwind:', 'du sinkst'], [570, '3', 'Rückenwind:', 'Fahrt fällt']] as const).map(([x, n, t, u]) => <g key={n}><circle cx={x} cy={n === '2' ? 244 : 150} r="16" fill={P.red} /><Label x={x} y={n === '2' ? 250 : 156} a="middle" c={W} b>{n}</Label><Label x={x} y={n === '2' ? 280 : 192} a="middle" b s={14}>{t}</Label><Label x={x} y={n === '2' ? 298 : 210} a="middle" s={14}>{u}</Label></g>)}
    <Label x={340} y={340} a="middle" b c={W} s={15}>Durchmesser oft nur wenige km, Dauer 5 bis 15 Minuten</Label><Label x={340} y={364} a="middle" c={W} s={14}>Warnzeichen: Virga, Regenschacht, Staubring, Gewitter in der Nähe</Label>
    <Leiste>Am besten gar nicht hinein: warten oder ausweichen</Leiste>
  </Bild>
)

const landung = (
  <Bild title="Außenlandung: Platz erkunden mit hoher Erkundung, niedriger Erkundung und Anflug gegen den Wind">
    <rect width="680" height="320" fill="#dceaf0" /><rect y="320" width="680" height="60" fill={P.moss} />
    <ellipse cx="480" cy="330" rx="80" ry="13" fill="#d8c48a" stroke={K} strokeWidth="2" /><Label x={480} y={336} a="middle" b s={14}>H</Label>
    {[600, 628, 654].map(x => <path key={x} d={`M${x} 320 L${x + 14} 262 L${x + 28} 320 Z`} fill="#4f7048" />)}<Linie d="M560 320 V250" w={3} /><Linie d="M540 254 H590" w={2} /><Label x={565} y={240} a="middle" s={12}>Leitungen</Label>
    <Linie d="M40 86 H620 Q660 130 600 150 H300" c={P.blue} w={3} dash="9 7" /><Linie d="M300 150 Q60 170 90 230 L140 236" c={P.ochre} w={3} dash="9 7" /><Pfeil from={[140, 236]} to={[440, 318]} c={P.red} w={4} />
    <g transform="translate(180 70)"><HeliSeite x={0} y={0} s={0.3} /></g>
    <Label x={300} y={76} b s={14} c={P.blue}>1. hohe Erkundung</Label><Label x={320} y={140} b s={14} c="#8a5a00">2. niedrige Erkundung</Label><Label x={230} y={246} b s={14} c={P.red}>3. Anflug gegen den Wind</Label>
    <Pfeil from={[130, 28]} to={[50, 28]} c={P.soft} w={6} /><Label x={140} y={33} s={14}>Wind</Label>
    <Label x={340} y={362} a="middle" c={W} b s={14}>Größe, Neigung, Oberfläche, Hindernisse, Ein- und Ausflug, Staub oder Schnee</Label>
    <Leiste>Immer einen Fluchtweg offen halten</Leiste>
  </Bild>
)

export const pplBilder: Record<string, ReactNode> = { niederschlag, drucksysteme, karten, zeit, wellen, radar, vorgeraet, gnss, funkausfall, gedaechtnis, gifte, vibrationen, warnungen, triebwerkinstr, leistungsdiagramm, annex6, laerm, windscherung, landung }
