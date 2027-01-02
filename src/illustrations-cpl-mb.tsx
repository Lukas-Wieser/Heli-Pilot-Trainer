// Grafiken Masse und Schwerpunkt (031).
import type { ReactNode } from 'react'
import { Bild, HeliSeite, Label, Leiste, Linie, P, Pfeil, Tafel } from './illustrations-basis'
import { Balken, Haengend, Karte, Tabelle } from './illustrations-cpl-basis'

const K = P.ink, W = P.white, G = '#b9c2c9'

const struktur = (
  <Bild title="Lastvielfaches: Struktur trägt Masse mal Lastfaktor">
    <HeliSeite x={200} y={130} s={1.1} />
    <Pfeil from={[196, 58]} to={[196, 14]} c={P.blue} w={6} /><Label x={208} y={28} b c={P.blue}>Rotorschub</Label>
    <Pfeil from={[196, 212]} to={[196, 272]} c={P.red} w={6} /><Label x={208} y={258} b c={P.red}>Masse × g × n</Label>
    <Tabelle x={410} y={36} w={250} cols={[14, 150, 236]} sum={false} rows={[['Querneigung', 'n', '2000 kg'], ['0°', '1,0', '2000 kg'], ['30°', '1,15', '2300 kg'], ['45°', '1,41', '2830 kg'], ['60°', '2,0', '4000 kg']]} />
    <Label x={535} y={206} a="middle" s={13}>scheinbare Last im Kurvenflug</Label>
    <Tafel x={20} y={300} w={320} h={66} c={P.red} t="Überladung" u="Verformung, Bruch, Ermüdung" /><Tafel x={350} y={300} w={310} h={66} c={P.moss} t="Reserve" u="für Böen und Manöver" />
    <Leiste>n = 1 / cos(Querneigung)</Leiste>
  </Bild>
)

const leistung = (
  <Bild title="Mehr Masse: mehr Leistungsbedarf, weniger Reserve">
    <path d="M60 30 V300 H470" fill="none" stroke={K} strokeWidth="2.5" /><Label x={466} y={322} a="end" b>Fluggeschwindigkeit</Label><Label x={70} y={36} b>Leistung</Label>
    <path d="M60 80 H460" stroke={P.moss} strokeWidth="4" /><Label x={466} y={76} c={P.moss} b s={13}>verfügbar</Label>
    <Linie d="M70 150 C150 240 220 270 280 260 S400 200 455 110" c={P.blue} w={4} /><Linie d="M70 98 C150 200 220 232 280 222 S390 160 440 70" c={P.red} w={4} />
    <Label x={474} y={114} c={P.blue} b s={13}>leicht</Label><Label x={446} y={64} c={P.red} b s={13}>schwer</Label>
    <Karte x={500} y={140} w={164} h={170} t="schwerer heißt" c={P.red} z={['Schwebehöhe sinkt', 'Steigrate sinkt', 'Reichweite sinkt', 'Autorotation: höhere', 'Sinkrate und Rotor-', 'drehzahl']} />
    <Leiste>Masse begrenzen, damit die Leistung für alle Flugphasen reicht</Leiste>
  </Bild>
)

const lage = (
  <Bild title="Schwerpunktlage und Rumpfneigung im Schwebeflug">
    <Haengend x={130} y={130} dx={28} grad={9} t="zu weit vorne" c={P.red} /><Haengend x={345} y={130} dx={0} grad={0} t="unter dem Mast" c={P.moss} /><Haengend x={560} y={130} dx={-28} grad={-9} t="zu weit hinten" c={P.red} />
    <Tafel x={10} y={268} w={215} h={88} c={P.red} t="Nase tief" u="Stick weit gezogen" /><Label x={24} y={334} s={13}>Weg nach hinten fehlt</Label>
    <Tafel x={232} y={268} w={215} h={88} c={P.moss} t="Rumpf waagrecht" u="Stick nahe Mitte" /><Label x={246} y={334} s={13}>Reserve in alle Richtungen</Label>
    <Tafel x={454} y={268} w={216} h={88} c={P.red} t="Heck tief" u="Stick weit gedrückt" /><Label x={468} y={334} s={13}>Höchstfahrt begrenzt</Label>
    <Leiste>Der Rumpf hängt wie ein Pendel unter dem Rotorkopf</Leiste>
  </Bild>
)

const masseleiter = (
  <Bild title="Massenbegriffe vom Leergewicht bis zur Rampenmasse" h={420}>
    {([['Basic Empty Mass', 60, P.soft, 'leer, mit Öl, Hydraulik, nicht ausfliegbarem Kraftstoff'], ['Dry Operating Mass', 100, P.blue, '+ Crew mit Gepäck, Einsatzausrüstung'], ['Operating Mass', 170, P.ochre, '= DOM + Take-off-Kraftstoff'], ['Take-off Mass', 250, P.red, '= Operating Mass + Verkehrslast'], ['Ramp / Taxi Mass', 270, P.redDark, '= TOM + Rollkraftstoff']] as const).map(([t, w, c, u], i) => <g key={t} transform={`translate(0 ${290 - i * 64})`}><rect x="20" width={w} height="46" rx="6" fill={c} stroke={K} strokeWidth="2" /><Label x={310} y={20} b>{t}</Label><Label x={310} y={40} s={13}>{u}</Label></g>)}
    <Tafel x={20} y={346} w={640} h={58} c={P.moss} t="Zero Fuel Mass = DOM + Verkehrslast" u="Landing Mass = TOM − Trip-Kraftstoff · In-flight Mass = aktuelle Masse im Flug" />
  </Bild>
)

const beladung = (
  <Bild title="Verkehrslast und Kraftstoffanteile">
    <Karte x={20} y={20} w={200} h={200} t="Traffic Load (Payload)" c={P.blue} z={['Passagiere', 'Gepäck', 'Fracht', 'nicht-gewerbliche', 'Spezialausrüstung', 'Ballast']} />
    <g>{([['Rollen (taxi)', P.soft, 30], ['Reise (trip)', P.blue, 90], ['Contingency', P.ochre, 26], ['Alternate', P.moss, 40], ['Final Reserve', P.red, 34], ['Additional / Extra', P.redDark, 24]] as const).reduce<{ y: number; e: ReactNode[] }>((a, [t, c, h]) => { a.e.push(<g key={t}><rect x="260" y={a.y} width="110" height={h} fill={c} stroke={W} strokeWidth="1.5" /><Label x={384} y={a.y + h / 2 + 5} s={14}>{t}</Label></g>); a.y += h; return a }, { y: 20, e: [] }).e}</g>
    <path d="M536 20 h14 v244 h-14" fill="none" stroke={K} strokeWidth="2.5" /><Label x={560} y={138} b>Block Fuel</Label><path d="M506 50 h10 v214 h-10" fill="none" stroke={P.red} strokeWidth="2" /><Label x={560} y={165} c={P.red} b s={13}>Take-off Fuel</Label><Label x={560} y={182} c={P.red} s={12}>= Block − Taxi</Label>
    <Tafel x={20} y={288} w={320} h={66} c={P.blue} t="Liter → kg" u="400 l Jet A-1 × 0,80 = 320 kg" /><Tafel x={350} y={288} w={310} h={66} c={P.ochre} t="1 US gal = 3,785 l" u="1 lb = 0,4536 kg" />
    <Leiste>Dichte: Jet A-1 rund 0,80 kg/l, AVGAS rund 0,72 kg/l</Leiste>
  </Bild>
)

const grenzen = (
  <Bild title="Höchstmassen: die kleinste Grenze zählt" h={420}>
    <Karte x={15} y={16} w={210} h={130} t="aus der Struktur" c={P.blue} z={['Max. Ramp / Taxi Mass', 'Max. Take-off Mass', 'Max. Landing Mass', 'Max. Zero Fuel Mass']} />
    <Karte x={235} y={16} w={210} h={130} t="aus der Leistung" c={P.ochre} z={['Platzhöhe und Temperatur', 'Wind, Hindernisse', 'Startverfahren', 'Performance Class']} />
    <Karte x={455} y={16} w={210} h={130} t="mit Außenlast" c={P.moss} z={['eigene, höhere', 'maximale Fluggesamt-', 'masse laut AFM', '(external load)']} />
    <Pfeil from={[120, 150]} to={[270, 196]} w={3} /><Pfeil from={[340, 150]} to={[340, 196]} w={3} />
    <rect x="170" y="200" width="340" height="50" rx="10" fill={P.red} /><Label x={340} y={231} a="middle" c={W} b>Regulated Mass = kleinere der beiden</Label>
    <Tabelle x={110} y={268} w={460} cols={[16, 444]} sum={false} rows={[['Beispiel Start', ''], ['Struktur MTOM', '2800 kg'], ['leistungsbegrenzt', '2700 kg'], ['Regulated Take-off Mass', '2700 kg']]} />
    <Leiste>Start und Landung getrennt prüfen</Leiste>
  </Bild>
)

const rechnung = (
  <Bild title="Zulässige Verkehrslast und Underload berechnen">
    <Tabelle x={20} y={20} w={320} cols={[14, 306]} sum={false} rows={[['Startmasse', ''], ['zulässige Take-off Mass', '2700 kg'], ['− Dry Operating Mass', '1800 kg'], ['− Take-off Fuel', '400 kg'], ['= zulässige Verkehrslast', '500 kg'], ['− tatsächliche Verkehrslast', '440 kg'], ['= Underload', '60 kg']]} />
    <Tabelle x={360} y={20} w={300} cols={[14, 286]} sum={false} rows={[['Gegenprobe Landung', ''], ['MLM', '2500 kg'], ['+ Trip Fuel', '300 kg'], ['= erlaubt beim Start', '2800 kg'], ['Regulated TOM', '2700 kg'], ['Minimum gilt', '2700 kg']]} />
    <Karte x={20} y={220} w={640} h={92} t="Allowed Mass for Take-off" c={P.red} z={['kleinster Wert aus: regulated TOM · regulated LM + Trip Fuel', 'und (falls festgelegt) MZFM + Take-off Fuel']} />
    <Leiste y={340}>Underload positiv: noch Platz. Negativ: Overload, ausladen!</Leiste>
  </Bild>
)

const standard = (
  <Bild title="Standardmassen nach Sitzplatzzahl" h={420}>
    <Tabelle x={20} y={20} w={640} cols={[16, 330, 430, 530, 624]} sum={false} rows={[['Passagiersitze', '1–5', '6–9', '10–19', '≥ 20'], ['Mann', '104 kg', '96 kg', '92 kg', '88 kg'], ['Frau', '86 kg', '78 kg', '74 kg', '70 kg'], ['Kind', '35 kg', '35 kg', '35 kg', '35 kg']]} />
    <Karte x={20} y={150} w={205} h={140} t="Crew (inkl. Handgepäck)" c={P.blue} z={['Flight / Technical Crew', '85 kg', 'Cabin Crew', '75 kg']} />
    <Karte x={238} y={150} w={205} h={140} t="Hubschrauber" c={P.ochre} z={['ohne Handgepäck: −6 kg', 'Überlebensanzug: +3 kg', 'Gepäck ab 20 Sitzen: 13 kg', 'darunter: wiegen']} />
    <Karte x={456} y={150} w={204} h={140} t="unter 6 Sitzen" c={P.moss} z={['Angabe des Passagiers', 'plus mind. 4 kg Kleidung', 'und 6 kg Handgepäck', '(Hubschrauber)']} />
    <Tafel x={20} y={306} w={640} h={60} c={P.red} t="Auffällig schwere Gruppe?" u="Dann wiegen oder Zuschlag ansetzen" />
    <Leiste>Werte: AMC zu CAT.POL.MAB.100</Leiste>
  </Bild>
)

const wiegen = (
  <Bild title="Wiegen auf Aufbockpunkten und Schwerpunkt aus den Auflagekräften">
    <HeliSeite x={300} y={130} s={1} />
    {([[360, '500 kg', 'vorne 1,50 m'], [216, '2 × 400 kg', 'hinten 3,90 m']] as const).map(([x, m, a]) => <g key={x}><path d={`M${x} 162 L${x - 14} 200 H${x + 14} Z`} fill={P.ochre} stroke={K} strokeWidth="2" /><rect x={x - 34} y="200" width="68" height="16" fill={G} stroke={K} strokeWidth="2" /><Label x={x} y={238} a="middle" b>{m}</Label><Label x={x} y={256} a="middle" s={13}>{a}</Label></g>)}
    <path d="M600 40 V260" stroke={K} strokeWidth="2.5" strokeDasharray="9 6" /><Label x={594} y={36} a="end" b s={13}>Bezugsebene</Label><Label x={20} y={28} b>Nase rechts, Arme nach hinten positiv</Label>
    <Tabelle x={90} y={272} w={500} cols={[16, 250, 360, 484]} rows={[['Auflage', 'Kraft', 'Arm', 'Moment'], ['vorne', '500 kg', '1,50 m', '750 kg·m'], ['hinten', '800 kg', '3,90 m', '3120 kg·m'], ['Summe → 2,98 m', '1300 kg', '', '3870 kg·m']]} />
  </Bild>
)

const unterlagen = (
  <Bild title="Wo die Daten für die Beladerechnung stehen">
    <Karte x={15} y={20} w={210} h={150} t="Wiegebericht" c={P.blue} z={['Leermasse (BEM)', 'Schwerpunkt / Moment', 'Datum der Wägung', 'Ausrüstungsliste']} />
    <Karte x={235} y={20} w={210} h={150} t="Flughandbuch (AFM)" c={P.red} z={['Bezugsebene', 'Massen- und CG-Grenzen', 'längs und quer', 'Ladediagramme, Arme']} />
    <Karte x={455} y={20} w={210} h={150} t="Betriebshandbuch (OM)" c={P.ochre} z={['Dry Operating Mass', 'Standardmassen', 'Ladeverfahren', 'Formblätter']} />
    <path d="M60 290 H620" stroke={K} strokeWidth="6" /><path d="M110 210 V300" stroke={K} strokeWidth="2.5" strokeDasharray="8 5" /><Label x={110} y={202} a="middle" b s={13}>Datum (Bezugsebene)</Label>
    <circle cx="380" cy="290" r="12" fill={W} stroke={K} strokeWidth="3" /><Pfeil from={[110, 250]} to={[380, 250]} c={P.red} w={3} both /><Label x={245} y={242} a="middle" b c={P.red}>CG-Arm = Abstand vom Datum</Label>
    <Label x={340} y={344} a="middle" b>Moment = Masse × Arm · CG = Σ Moment / Σ Masse</Label>
    <Leiste>Vor dem Datum negativ, dahinter positiv (übliche Vorzeichen)</Leiste>
  </Bild>
)

const index = (
  <Bild title="Indexmethode: große Momente werden kleine Zahlen">
    <Karte x={20} y={20} w={300} h={110} t="Moment" c={P.soft} z={['1800 kg × 3,50 m', '= 6300 kg·m', 'große Zahlen, fehleranfällig']} />
    <Pfeil from={[326, 76]} to={[354, 76]} w={4} />
    <Karte x={360} y={20} w={300} h={110} t="Index" c={P.moss} z={['1800 × (3,50 − 3,40) / 100 + 50', '= 51,8', 'kleine Zahlen, schnell addiert']} />
    <Tafel x={20} y={150} w={640} h={62} c={P.blue} t="Index = Masse × (Arm − Referenzarm) / C + K" u="C verkleinert die Zahl, K vermeidet negative Werte (Formel steht in den Unterlagen)" />
    <Tabelle x={120} y={232} w={440} cols={[16, 300, 424]} rows={[['Posten', 'Masse', 'Index'], ['Dry Operating Index (DOI)', '1800 kg', '51,8'], ['Passagiere bei 2,90 m', '200 kg', '−1,0'], ['Kraftstoff bei 3,60 m', '300 kg', '+0,6'], ['Take-off', '2300 kg', '51,4']]} />
    <Leiste>DOI = Index der Dry Operating Mass</Leiste>
  </Bild>
)

const grafisch = (
  <Bild title="Ladeblatt und Hüllkurve des Hubschraubers" h={420}>
    <path d="M80 30 V320 H640" fill="none" stroke={K} strokeWidth="2.5" /><Label x={636} y={362} a="end" b s={14}>Schwerpunktarm (m)</Label><Label x={90} y={32} b>Masse (kg)</Label>
    {[3.2, 3.3, 3.4, 3.5, 3.6].map((v, i) => <Label key={v} x={140 + i * 110} y={338} a="middle" s={12}>{v.toFixed(2).replace('.', ',')}</Label>)}
    {[[1600, 290], [2000, 220], [2400, 150], [2800, 80]].map(([m, y]) => <g key={m}><Label x={72} y={y + 4} a="end" s={12}>{m}</Label><path d={`M80 ${y} H630`} stroke={G} /></g>)}
    <path d="M195 300 V160 L272 80 H470 L525 150 V300 Z" fill={P.moss} opacity="0.25" stroke={P.moss} strokeWidth="3" />
    <Linie d="M380 97 L338 167" c={P.red} w={3} dash="8 5" />
    <circle cx="380" cy="97" r="8" fill={P.red} /><Label x={394} y={102} b c={P.red}>Take-off</Label><circle cx="338" cy="167" r="8" fill={P.blue} /><Label x={324} y={172} a="end" b c={P.blue}>Zero Fuel</Label>
    <Label x={330} y={280} a="middle" b c={P.moss}>zulässiger Bereich</Label>
    <Leiste>Take-off, Zero Fuel und Landung müssen innen liegen, auch quer</Leiste>
  </Bild>
)

const schieben = (
  <Bild title="Schwerpunkt durch Verschieben einer Last verlegen">
    <Balken y={110} dreh={360} massen={[[150, '33 kg', 'Arm 2,00 m', P.moss], [560, '33 kg', 'Arm 5,00 m', P.soft]]} />
    <Pfeil from={[510, 40]} to={[200, 40]} c={P.red} w={4} /><Label x={355} y={30} a="middle" b c={P.red}>3,00 m nach vorne</Label>
    <Tafel x={20} y={190} w={640} h={62} c={P.red} t="verschobene Masse / Gesamtmasse = ΔCG / Verschiebeweg" u="m × d = M × ΔCG" />
    <Tabelle x={110} y={268} w={460} cols={[16, 444]} sum={false} rows={[['2000 kg, CG 3,45 m, Grenze 3,40 m', ''], ['m = 2000 × 0,05 / 3,00', '= 33 kg']]} />
    <Label x={340} y={352} a="middle" s={13}>Die Gesamtmasse bleibt beim Verschieben gleich.</Label>
    <Leiste>Auch nach dem Weg auflösbar: d = M × ΔCG / m</Leiste>
  </Bild>
)

const ballast = (
  <Bild title="Ballast zuladen oder Last entfernen">
    <Karte x={20} y={20} w={315} h={190} t="Zuladen bei Arm 1,00 m" c={P.moss} z={['2000 kg · CG 3,45 → 3,40 m', '', 'm = M × ΔCG / (CG neu − Arm)', 'm = 2000 × 0,05 / 2,40', 'm = 41,7 kg', 'Gesamtmasse steigt: MTOM prüfen']} />
    <Karte x={345} y={20} w={315} h={190} t="Entfernen bei Arm 5,00 m" c={P.red} z={['2000 kg · CG 3,45 → 3,40 m', '', 'm = M × ΔCG / (Arm − CG neu)', 'm = 2000 × 0,05 / 1,60', 'm = 62,5 kg', 'Gesamtmasse sinkt']} />
    <Balken y={290} dreh={374} massen={[[130, '+41,7 kg', 'Ballast', P.moss], [580, '−62,5 kg', 'Gepäck', P.red]]} />
    <Leiste>Arm der neuen Last: (M + m) × CG neu = M × CG alt + m × Arm</Leiste>
  </Bild>
)

const boden = (
  <Bild title="Flächenlast und Streckenlast im Frachtraum">
    <path d="M40 210 L130 150 H520 L430 210 Z" fill={G} stroke={K} strokeWidth="2.5" /><path d="M40 210 H430 V228 H40 Z M430 210 L520 150 V168 L430 228 Z" fill="#8d979e" stroke={K} strokeWidth="2" />
    <path d="M190 190 L230 162 H340 L300 190 Z M190 190 V120 H300 V190 M300 120 L340 92 V162 M190 120 L230 92 H340" fill="#d9a35c" stroke={K} strokeWidth="2.5" />
    <Label x={245} y={162} a="middle" b>300 kg</Label><Pfeil from={[190, 248]} to={[300, 248]} c={P.red} w={3} both /><Label x={245} y={270} a="middle" b c={P.red}>0,80 m lang</Label><Label x={360} y={130} b c={P.blue}>0,50 m breit</Label>
    <Tafel x={20} y={290} w={320} h={66} c={P.blue} t="Flächenlast: 750 kg/m²" u="300 kg / (0,80 × 0,50 m²)" /><Tafel x={350} y={290} w={310} h={66} c={P.red} t="Streckenlast: 375 kg/m" u="300 kg / 0,80 m" />
    <Label x={600} y={60} a="middle" b>Grenze 600 kg/m²?</Label><Label x={600} y={82} a="middle" s={13}>min. 0,50 m² Fläche:</Label><Label x={600} y={100} a="middle" s={13}>Lastverteilerplatte</Label>
    <Leiste>Beide Grenzen einzeln einhalten</Leiste>
  </Bild>
)

const sichern = (
  <Bild title="Fracht sichern: Netze, Gurte, Container">
    <rect x="20" y="230" width="640" height="16" fill={G} stroke={K} strokeWidth="2" />
    <g><rect x="45" y="150" width="70" height="80" fill="#d9a35c" stroke={K} strokeWidth="2" /><rect x="118" y="180" width="55" height="50" fill="#c98a45" stroke={K} strokeWidth="2" />
      <path d="M30 230 L80 135 H140 L195 230 M55 183 H170 M42 207 H182 M80 135 L120 230 M140 135 L100 230" fill="none" stroke={K} strokeWidth="1.8" /><Label x={112} y={270} a="middle" b>Bulk unter Netz</Label></g>
    <g><rect x="255" y="210" width="160" height="12" fill="#a1753f" stroke={K} strokeWidth="2" /><rect x="275" y="140" width="120" height="70" fill="#d9a35c" stroke={K} strokeWidth="2" /><path d="M250 232 L290 140 H380 L420 232" fill="none" stroke={P.red} strokeWidth="5" /><Label x={335} y={270} a="middle" b>Palette mit Gurten</Label></g>
    <g><path d="M490 220 V130 L520 105 H630 V220 Z" fill={G} stroke={K} strokeWidth="3" /><path d="M520 105 V220" stroke={K} strokeWidth="2" />{[495, 535, 575, 615].map(x => <circle key={x} cx={x} cy="226" r="5" fill={K} />)}<Label x={560} y={270} a="middle" b>Container mit Riegeln</Label></g>
    <Tafel x={20} y={290} w={640} h={66} c={P.red} t="Warum sichern?" u="Verrutschen verlegt den CG, blockiert Steuerung oder Ausgänge und verletzt Insassen" />
    <Label x={340} y={50} a="middle" b>Gesichert wird an Zurrpunkten (tie-down points) oder Rollbahn-Riegeln</Label>
  </Bild>
)

export const mbBilder: Record<string, ReactNode> = { mb_struktur: struktur, mb_leistung: leistung, mb_lage: lage, mb_massen: masseleiter, mb_last: beladung, mb_grenzen: grenzen, mb_rechnung: rechnung, mb_standard: standard, mb_wiegen: wiegen, mb_unterlagen: unterlagen, mb_index: index, mb_blatt: grafisch, mb_schieben: schieben, mb_ballast: ballast, mb_boden: boden, mb_sichern: sichern }
