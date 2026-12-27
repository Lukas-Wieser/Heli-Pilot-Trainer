// Grafiken zur Ergänzung Luftrecht (010): SERA, Flugverkehrsdienste, Flugplätze, Sicherheit.
import type { ReactNode } from 'react'
import { Bild, HeliOben, HeliSeite, Label, Leiste, Linie, P, Pfeil, polar, Tafel, Wolke } from './illustrations-basis'

const K = P.ink, W = P.white, ASPH = '#5d6670', GELB = '#e8b923'
const Heli = ({ x, y, s = 0.3 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y})`}><HeliSeite x={0} y={0} s={s} /></g>
const Draufsicht = ({ x, y, a = 0 }: { x: number; y: number; a?: number }) => <g transform={`translate(${x} ${y}) rotate(${a})`}><HeliOben x={0} y={0} s={0.42} /></g>
const Flieger = ({ x, y, a = 0, c = P.ochre, s = 1 }: { x: number; y: number; a?: number; c?: string; s?: number }) => <path transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} d="M0 -30 L5 -10 L32 4 V10 L5 4 L3 20 L12 27 V31 L0 27 L-12 31 V27 L-3 20 L-5 4 L-32 10 V4 L-5 -10 Z" fill={c} stroke={K} strokeWidth="2" />
const Karte = ({ x, y, w, h, t, zeilen, c = W }: { x: number; y: number; w: number; h: number; t: string; zeilen: string[]; c?: string }) => <g><rect x={x} y={y} width={w} height={h} rx="10" fill={c} stroke={K} strokeWidth="2" /><Label x={x + w / 2} y={y + 24} a="middle" b s={15}>{t}</Label>{zeilen.map((z, i) => <Label key={z} x={x + w / 2} y={y + 46 + i * 18} a="middle" s={13}>{z}</Label>)}</g>

const vmc = (
  <Bild title="VMC-Mindestwerte nach Höhe und Luftraum laut SERA">
    <rect width="680" height="96" fill="#cfe0e4" /><rect y="96" width="680" height="96" fill="#dceaf0" /><rect y="192" width="680" height="96" fill="#eaf3f0" /><path d="M0 288 Q200 262 340 288 T680 288 V310 H0 Z" fill={P.moss} />
    <path d="M0 96 H680 M0 192 H680" stroke={K} strokeDasharray="9 7" /><Label x={10} y={90} b s={13}>FL 100 (10 000 ft)</Label><Label x={10} y={186} b s={13}>3000 ft AMSL bzw. 1000 ft AGL</Label>
    <Label x={340} y={40} a="middle" b>Sicht 8 km</Label><Label x={340} y={62} a="middle" s={14}>Wolken: 1500 m waagrecht, 1000 ft senkrecht</Label>
    <Label x={340} y={136} a="middle" b>Sicht 5 km</Label><Label x={340} y={158} a="middle" s={14}>Wolken: 1500 m waagrecht, 1000 ft senkrecht</Label>
    <Label x={340} y={222} a="middle" b>A bis E: wie darüber</Label><Label x={340} y={244} a="middle" s={14}>F und G: 5 km, frei von Wolken, Erdsicht</Label><Label x={340} y={266} a="middle" s={13}>Hubschrauber in F/G: unter Bedingungen ab 800 m möglich</Label>
    <Wolke x={580} y={40} s={0.55} /><Wolke x={96} y={136} s={0.5} /><Heli x={590} y={232} s={0.34} />
    <Tafel x={20} y={318} w={640} h={50} c={P.red} t="Klasse der Höhe: immer der höhere Wert aus 3000 ft AMSL und 1000 ft über Grund" u="" />
    <Leiste>Klasse A lässt kein VFR zu; die Werte dienen dort nur als Orientierung</Leiste>
  </Bild>
)

const mindesthoehe = (
  <Bild title="VFR-Mindesthöhen über dicht besiedeltem Gebiet und sonst">
    <rect width="680" height="300" fill="#dceaf0" /><rect y="300" width="680" height="80" fill={P.moss} />
    {[40, 78, 116, 154, 192].map((x, i) => <g key={x}><rect x={x} y={300 - 46 - (i % 3) * 18} width="30" height={46 + (i % 3) * 18} fill={W} stroke={K} strokeWidth="2" /><path d={`M${x + 8} ${268} h14 M${x + 8} ${282} h14`} stroke={P.blue} strokeWidth="5" /></g>)}
    <path d="M470 300 l22 -52 22 52z M520 300 l18 -40 18 40z" fill="#4f7048" />
    <Heli x={130} y={66} s={0.36} /><Heli x={520} y={170} s={0.36} />
    <Pfeil from={[130, 96]} to={[130, 234]} c={P.red} w={3} both /><Pfeil from={[520, 200]} to={[520, 258]} c={P.blue} w={3} both />
    <Label x={146} y={150} b c={P.red}>1000 ft (300 m)</Label><Label x={146} y={170} s={13}>über höchstem Hindernis</Label><Label x={146} y={188} s={13}>im Umkreis von 600 m</Label>
    <Label x={536} y={232} b c={P.blue}>500 ft (150 m)</Label>
    <Tafel x={16} y={312} w={320} h={54} c={P.red} t="Städte, Ortschaften, Menschenmengen" u="Notlandung muss gefahrlos möglich sein" />
    <Tafel x={344} y={312} w={320} h={54} c={P.blue} t="Sonst: 500 ft über Grund/Wasser" u="ausgenommen Start und Landung" />
    <Leiste>Ausnahmen nur mit Genehmigung der Behörde</Leiste>
  </Bild>
)

const lichter = (
  <Bild title="Navigationslichter eines Luftfahrzeugs mit Abdeckwinkeln: rot links, grün rechts, weiß hinten">
    <rect width="680" height="380" fill="#24384c" />
    <path d={`M250 190 L250 40 A150 150 0 0 0 ${polar(250, 190, 150, -110)} Z`} fill={P.red} opacity=".75" /><path d={`M250 190 L250 40 A150 150 0 0 1 ${polar(250, 190, 150, 110)} Z`} fill="#3fa45a" opacity=".75" /><path d={`M250 190 L${polar(250, 190, 130, 110)} A130 130 0 0 1 ${polar(250, 190, 130, 250)} Z`} fill={W} opacity=".75" />
    <Draufsicht x={250} y={190} />
    <Label x={126} y={70} a="middle" c={W} b>rot 110°</Label><Label x={374} y={70} a="middle" c={W} b>grün 110°</Label><Label x={250} y={356} a="middle" c={W} b>weiß 140° (Heck)</Label>
    <Tafel x={430} y={40} w={236} h={66} c={P.red} t="Anti-Collision" u="bei Nacht und, wenn da, am Tag" />
    <Tafel x={430} y={120} w={236} h={66} c={P.blue} t="Am Boden, Nacht" u="Umrisse, Motor läuft" />
    <Tafel x={430} y={200} w={236} h={66} c={P.ochre} t="Blendung" u="Blitzlichter dürfen aus/gedimmt" />
    <Label x={430} y={296} c={W} s={14}>Siehst du Rot und Grün zugleich,</Label><Label x={430} y={316} c={W} s={14}>kommt er auf dich zu.</Label>
  </Bild>
)

const flugplanfristen = (
  <Bild title="Fristen für Abgabe, Verspätung und Abschluss eines Flugplans">
    <Linie d="M40 150 H640" w={5} />{[[70, '120 h', 'frühestens'], [190, '3 h', 'bei ATFM'], [320, '60 min', 'sonst'], [450, 'EOBT', 'Abflugzeit'], [590, 'Landung', 'melden']].map(([x, t, u]) => <g key={t}><circle cx={x as number} cy="150" r="11" fill={t === 'EOBT' ? P.red : W} stroke={K} strokeWidth="4" /><Label x={x as number} y={120} a="middle" b>{t as string}</Label><Label x={x as number} y={186} a="middle" s={13}>{u as string}</Label></g>)}
    <Label x={260} y={60} a="middle" b s={15}>Abgabe vor Abflug (Ausland oder mit ATC-Dienst)</Label>
    <Tafel x={20} y={216} w={310} h={66} c={P.blue} t="Im Flug aufgeben" u="min. 10 min vor Einflug in CTA / Airway" />
    <Tafel x={350} y={216} w={310} h={66} c={P.red} t="Verspätung melden" u="kontrolliert 30 min, sonst 1 h" />
    <Tafel x={20} y={296} w={310} h={66} c={P.moss} t="Ankunftsmeldung" u="entfällt, wenn ATS die Landung sieht" />
    <Tafel x={350} y={296} w={310} h={66} c={P.ochre} t="Pflicht u. a." u="Ausland, ATC-Dienst, Nacht-Streckenflug" />
    <Leiste>Kein Flugplan geschlossen heißt: Die Suche läuft an</Leiste>
  </Bild>
)

const abfangen = (
  <Bild title="Abfangsignale: Abfangendes Luftfahrzeug wackelt, Abgefangener folgt">
    <rect width="680" height="280" fill="#dceaf0" /><Flieger x={190} y={90} a={90} c={P.soft} s={1.6} /><Draufsicht x={330} y={190} a={90} />
    <path d="M150 50 q-18 16 0 34 M140 40 q-30 26 0 54" fill="none" stroke={P.blue} strokeWidth="4" />
    <Label x={250} y={40} b s={14}>Abfangjäger: links voraus und höher</Label><Label x={250} y={60} s={13}>bei Hubschraubern: rechts voraus</Label><Label x={250} y={250} s={14} b>Du: wackeln, Lichter blinken, folgen</Label>
    <Tafel x={16} y={296} w={160} h={66} c={P.red} t="121,500 MHz" u="rufen, dann 243" />
    <Tafel x={182} y={296} w={160} h={66} c={P.ochre} t="Squawk 7700" u="Mode A" />
    <Tafel x={348} y={296} w={150} h={66} c={P.blue} t="ATS informieren" u="falls möglich" />
    <Tafel x={504} y={296} w={160} h={66} c={P.moss} t="Sofort folgen" u="Anweisungen" />
    <Label x={520} y={120} s={13} b>Fahrwerk und Licht:</Label><Label x={520} y={138} s={13}>„hier landen“</Label><Label x={520} y={166} s={13} b>Steigende Kurve weg:</Label><Label x={520} y={184} s={13}>„du darfst weiter“</Label>
    <Leiste>Bei widersprüchlichem Funk: den Sichtzeichen folgen und rückfragen</Leiste>
  </Bild>
)

const transpondercodes = (
  <Bild title="Transpondercodes: 7500, 7600, 7700, 7000 und 2000">
    {([['7700', 'Notfall', P.red], ['7600', 'Funkausfall', P.ochre], ['7500', 'widerrechtlicher Eingriff', '#8e2f3a'], ['7000', 'ohne Flugverkehrsdienst', P.blue], ['2000', 'ohne Codeanweisung', P.moss]] as const).map(([c, t, f], i) => <g key={c}><rect x="30" y={22 + i * 62} width="150" height="50" rx="8" fill={K} /><Label x={105} y={57 + i * 62} a="middle" b s={28} c="#ffd24a">{c}</Label><rect x="196" y={22 + i * 62} width="12" height="50" fill={f} /><Label x={224} y={53 + i * 62} b>{t}</Label></g>)}
    <Tafel x={440} y={22} w={226} h={66} c={P.blue} t="Immer eingeschaltet" u="wenn an Bord und betriebsbereit" />
    <Tafel x={440} y={100} w={226} h={66} c={P.red} t="IDENT" u="nur auf Aufforderung" />
    <Tafel x={440} y={178} w={226} h={66} c={P.ochre} t="Zugewiesener Code" u="hat Vorrang" />
    <Label x={440} y={280} s={13}>7700 darf man trotz zugewiesenem</Label><Label x={440} y={298} s={13}>Code wählen, wenn es das Beste ist.</Label>
    <Leiste>Codewechsel nicht über 7500, 7600, 7700 hinwegdrehen</Leiste>
  </Bild>
)

const freigabe = (
  <Bild title="Flugverkehrsfreigabe, Rücklesen, Positionsmeldung und Abweichungen">
    <rect x="30" y="30" width="150" height="110" rx="10" fill="#cfe0e4" stroke={K} strokeWidth="3" /><Label x={105} y={92} a="middle" b>ATC</Label><Heli x={556} y={84} s={0.48} />
    <Pfeil from={[190, 56]} to={[470, 56]} c={P.blue} w={5} /><Label x={330} y={44} a="middle" b s={14}>Freigabe (clearance)</Label>
    <Pfeil from={[470, 100]} to={[190, 100]} c={P.red} w={5} /><Label x={330} y={124} a="middle" b s={14}>Zurücklesen (readback)</Label>
    <Karte x={20} y={162} w={206} h={120} t="Zurücklesen" zeilen={['Strecke, Piste,', 'Höhe, Kurs, Fahrt,', 'QNH, Squawk, Frequenz']} />
    <Karte x={237} y={162} w={206} h={120} t="Positionsmeldung" zeilen={['Kennung, Position,', 'Zeit, (Höhe),', 'Fahrt falls zugewiesen']} />
    <Karte x={454} y={162} w={206} h={120} t="Abweichung melden" zeilen={['Zeitschätzung > 2 min', 'Fahrt ± 10 kt (TAS)', 'nach Notfall sofort']} />
    <Label x={340} y={316} a="middle" s={14} b>Passt die Freigabe nicht: ablehnen und eine Änderung verlangen.</Label><Label x={340} y={340} a="middle" s={13}>Die Verantwortung für Hindernisse und Sicherheit bleibt beim PIC.</Label>
    <Leiste>Eine Freigabe ist keine Aufforderung, Regeln zu brechen</Leiste>
  </Bild>
)

const staffelung = (
  <Bild title="Vertikale, seitliche und Längsstaffelung durch die Flugverkehrskontrolle">
    <Label x={115} y={30} a="middle" b>Vertikal</Label><Flieger x={115} y={80} c={P.blue} /><Flieger x={115} y={220} c={P.ochre} /><Pfeil from={[115, 118]} to={[115, 186]} c={P.red} w={3} both /><Label x={130} y={156} b s={14}>1000 ft</Label><Label x={115} y={272} a="middle" s={13}>unter FL 290</Label>
    <Label x={340} y={30} a="middle" b>Seitlich</Label><Flieger x={285} y={150} c={P.blue} /><Flieger x={395} y={150} c={P.ochre} /><Pfeil from={[316, 150]} to={[364, 150]} c={P.red} w={3} both /><Label x={340} y={218} a="middle" s={13}>Routen, Radiale,</Label><Label x={340} y={236} a="middle" s={13}>Standorte</Label>
    <Label x={565} y={30} a="middle" b>Längs</Label><Flieger x={565} y={76} c={P.blue} /><Flieger x={565} y={224} c={P.ochre} /><Pfeil from={[565, 112]} to={[565, 190]} c={P.red} w={3} both /><Label x={578} y={156} b s={14}>Zeit / NM</Label><Label x={565} y={272} a="middle" s={13}>auf derselben Strecke</Label>
    <Tafel x={20} y={294} w={310} h={66} c={P.blue} t="Radar: typisch 5 NM" u="unter Bedingungen 3 NM" />
    <Tafel x={350} y={294} w={310} h={66} c={P.moss} t="Sichtstaffelung" u="wenn Sichtkontakt möglich ist" />
    <Leiste>VFR wird nur in Klasse B und C von IFR gestaffelt (B auch von VFR)</Leiste>
  </Bild>
)

const radardienst = (
  <Bild title="ATS-Überwachungsdienst: Identifizierung, Radarführung, Verkehrsinformation">
    <circle cx="190" cy="190" r="170" fill="#10231c" />{[55, 110, 165].map(r => <circle key={r} cx="190" cy="190" r={r} fill="none" stroke="#3fa45a" opacity=".6" />)}<path d="M20 190 H360 M190 20 V360" stroke="#3fa45a" opacity=".4" /><path d={`M190 190 L${polar(190, 190, 170, 40)} A170 170 0 0 0 ${polar(190, 190, 170, 10)} Z`} fill="#3fa45a" opacity=".3" />
    <rect x="240" y="100" width="9" height="9" fill="#ffd24a" /><Label x={254} y={98} c="#ffd24a" s={13}>OE-XYZ</Label><Label x={254} y={114} c="#ffd24a" s={13}>A025</Label><rect x="120" y="250" width="9" height="9" fill="#9fe0b0" />
    <Tafel x={390} y={24} w={276} h={66} c={P.blue} t="Identifizieren" u="Squawk, IDENT, Position, Kurve" />
    <Tafel x={390} y={102} w={276} h={66} c={P.ochre} t="Vectoring" u="zugewiesene Steuerkurse" />
    <Tafel x={390} y={180} w={276} h={66} c={P.red} t="Traffic: 2 o’clock, 4 miles" u="Richtung als Uhrzeit" />
    <Tafel x={390} y={258} w={276} h={66} c={P.moss} t="Ende: „radar service terminated“" u="dann wieder selbst melden" />
    <Label x={390} y={352} s={13}>Schema eines Radarschirms</Label>
  </Bild>
)

const atis = (
  <Bild title="ATIS, Fluginformationsdienst und Alarmdienst">
    <rect x="40" y="50" width="90" height="190" fill="#c9cfd4" stroke={K} strokeWidth="3" /><rect x="22" y="20" width="126" height="46" rx="8" fill="#2d3e4f" />{[0, 1, 2, 3].map(i => <rect key={i} x={32 + i * 28} y="30" width="22" height="24" fill="#cfe0e4" />)}
    {[0, 1, 2].map(i => <path key={i} d={`M158 ${20 - i * 0 + 0} m${i * 16} 0 q18 24 0 48`} fill="none" stroke={P.blue} strokeWidth="4" />)}
    <rect x="240" y="24" width="420" height="120" rx="10" fill="#141b22" />{['INFORMATION C · 0950Z · RWY 16', 'WIND 150/8 · VIS 10 KM', 'FEW 035 · T 04 / DP 01', 'QNH 1021 · TL 70'].map((z, i) => <Label key={z} x={258} y={52 + i * 24} c="#9fe0b0" s={15}>{z}</Label>)}
    <Karte x={180} y={170} w={150} h={100} t="ATIS" zeilen={['Platzinfo,', 'Kennbuchstabe']} />
    <Karte x={345} y={170} w={150} h={100} t="FIS" zeilen={['Wetter, NOTAM,', 'Verkehrshinweise']} />
    <Karte x={510} y={170} w={150} h={100} t="ALRS" zeilen={['alarmiert die', 'Rettung (SAR)']} />
    <Label x={340} y={310} a="middle" s={14} b>Beim ersten Anruf den ATIS-Buchstaben nennen.</Label><Label x={340} y={334} a="middle" s={13}>FIS staffelt nicht: Ausweichen bleibt deine Aufgabe.</Label>
    <Leiste>Beispielmeldung, frei erfunden</Leiste>
  </Bild>
)

const wirbel = (
  <Bild title="Wirbelschleppen: hinter schweren Luftfahrzeugen sinken zwei Randwirbel">
    <rect width="680" height="290" fill="#dceaf0" /><rect y="290" width="680" height="90" fill={P.moss} />
    <Flieger x={130} y={80} a={90} c={P.soft} s={2.2} />{[0, 1, 2, 3, 4].map(i => <g key={i}><circle cx={240 + i * 90} cy={96 + i * 26} r={14 + i * 6} fill="none" stroke={P.red} strokeWidth="4" strokeDasharray="30 12" /></g>)}
    <Heli x={580} y={262} s={0.36} />
    <Label x={240} y={56} b s={14}>Wirbel sinken und treiben mit dem Wind</Label>
    <Tafel x={16} y={298} w={214} h={66} c={P.red} t="Stärkste Wirbel" u="schwer, langsam, clean" />
    <Tafel x={236} y={298} w={208} h={66} c={P.ochre} t="Auch Hubschrauber" u="Abwind beim Schweben" />
    <Tafel x={450} y={298} w={214} h={66} c={P.blue} t="Abstand halten" u="ca. 3 Rotordurchmesser" />
  </Bild>
)

const hoehenmesser = (
  <Bild title="Höhenmessereinstellung: QNH unterhalb der Übergangshöhe, 1013,25 hPa darüber">
    <rect width="680" height="110" fill="#cfe0e4" /><rect y="110" width="680" height="60" fill="#f4dfb4" /><rect y="170" width="680" height="130" fill="#eaf3f0" /><path d="M0 300 Q180 276 340 300 T680 296 V380 H0 Z" fill={P.moss} />
    <path d="M0 110 H680 M0 170 H680" stroke={K} strokeWidth="2.5" strokeDasharray="9 7" /><Label x={16} y={102} b>Transition Level (TL): niedrigste nutzbare Flugfläche</Label><Label x={16} y={146} b s={14}>Übergangsschicht (transition layer)</Label><Label x={16} y={192} b>Transition Altitude (TA)</Label>
    <Tafel x={360} y={30} w={300} h={58} c={P.blue} t="Darüber: STD 1013,25 hPa" u="Flugflächen (FL)" />
    <Tafel x={360} y={206} w={300} h={58} c={P.red} t="Darunter: QNH" u="Höhe über dem Meer (altitude)" />
    <Heli x={160} y={250} s={0.4} />
    <Label x={20} y={340} c={W} b s={15}>Steigflug: STD beim Durchsteigen der TA</Label><Label x={20} y={364} c={W} b s={15}>Sinkflug: QNH beim Durchsinken der TL</Label>
  </Bild>
)

const parallelpisten = (
  <Bild title="Parallele Instrumentenpisten mit normaler Betriebszone und No-Transgression-Zone">
    {[150, 530].map(x => <g key={x}><rect x={x - 70} y="30" width="140" height="230" fill="#dceaf0" /><rect x={x - 18} y="260" width="36" height="110" fill={ASPH} /><path d={`M${x} 270 v90`} stroke={W} strokeWidth="3" strokeDasharray="12 9" /><path d={`M${x} 30 V258`} stroke={K} strokeWidth="2.5" strokeDasharray="8 6" /></g>)}
    <rect x="300" y="30" width="80" height="230" fill="#f6cabf" /><Label x={340} y={140} a="middle" b s={15} c={P.red}>NTZ</Label><Label x={340} y={162} a="middle" s={13}>Verbotszone</Label>
    <Flieger x={150} y={110} a={180} c={P.blue} /><Flieger x={530} y={170} a={180} c={P.ochre} />
    <Label x={150} y={52} a="middle" b s={14}>NOZ</Label><Label x={530} y={52} a="middle" b s={14}>NOZ</Label>
    <Karte x={232} y={272} w={216} h={94} t="Unabhängig / abhängig" zeilen={['ohne / mit diagonaler', 'Staffelung zur Nachbarpiste']} />
    <Label x={14} y={280} s={13} b>Eindrehen auf den</Label><Label x={14} y={298} s={13} b>LOC: höchstens 30°</Label><Label x={562} y={280} s={13} b>Eigener Fluglotse</Label><Label x={562} y={298} s={13} b>je Anflug (NTZ)</Label>
  </Bild>
)

const strecken = (
  <Bild title="Piste mit Sicherheitsstreifen, RESA, Stoppbahn und Freifläche sowie den verfügbaren Strecken">
    <rect x="30" y="40" width="620" height="110" fill="#b7c89a" /><rect x="60" y="70" width="400" height="50" fill={ASPH} /><path d="M70 95 H450" stroke={W} strokeWidth="3" strokeDasharray="20 14" />
    <rect x="460" y="70" width="70" height="50" fill="#8d8d70" /><path d="M468 76 l20 19 -20 19 M496 76 l20 19 -20 19" stroke={GELB} strokeWidth="4" fill="none" /><rect x="460" y="44" width="180" height="100" fill="none" stroke={P.blue} strokeWidth="3" strokeDasharray="9 6" />
    <Label x={260} y={62} a="middle" b s={13}>Runway strip</Label><Label x={495} y={138} a="middle" b s={12}>Stopway</Label><Label x={592} y={62} a="middle" b s={12} c={P.blue}>Clearway</Label>
    {([['TORA', 400, 'Piste'], ['TODA', 580, 'TORA + Clearway'], ['ASDA', 470, 'TORA + Stopway'], ['LDA', 400, 'ab Schwelle (kürzer bei versetzter THR)']] as const).map(([n, l, u], i) => <g key={n}><Pfeil from={[60, 180 + i * 38]} to={[60 + l, 180 + i * 38]} c={[P.red, P.blue, P.ochre, P.moss][i]} w={6} /><Label x={14} y={185 + i * 38} b s={12}>{n}</Label><Label x={70} y={173 + i * 38} s={12}>{u}</Label></g>)}
    <Label x={340} y={346} a="middle" s={14}>RESA: freie Fläche am Ende für zu kurze oder zu lange Landungen.</Label>
    <Leiste>Declared distances stehen in der AIP</Leiste>
  </Bild>
)

const anflugfeuer = (
  <Bild title="Anflugbefeuerung: einfaches System und Präzisionsanflugbefeuerung mit Querbalken">
    <rect width="680" height="380" fill="#1b2a3a" />
    <Label x={170} y={32} a="middle" c={W} b>Einfach</Label>{Array.from({ length: 8 }, (_, i) => <circle key={i} cx="170" cy={70 + i * 28} r="5" fill={W} />)}{[-48, -32, -16, 16, 32, 48].map(d => <circle key={d} cx={170 + d} cy="154" r="5" fill={W} />)}
    <Label x={470} y={32} a="middle" c={W} b>Präzision (CAT I)</Label>{Array.from({ length: 9 }, (_, i) => <g key={i}>{(i < 3 ? [-18, 0, 18] : i < 6 ? [-9, 9] : [0]).map(d => <circle key={d} cx={470 + d} cy={286 - i * 28} r="4.5" fill={W} />)}</g>)}{[-90, -72, -54, -36, 36, 54, 72, 90].map(d => <circle key={d} cx={470 + d} cy="90" r="4.5" fill={W} />)}
    {[120, 470].map((x, k) => <g key={x}>{Array.from({ length: k ? 11 : 9 }, (_, i) => <circle key={i} cx={(k ? 470 : 170) - (k ? 80 : 56) + i * (k ? 16 : 14)} cy="316" r="5" fill="#3fa45a" />)}<rect x={(k ? 470 : 170) - (k ? 80 : 56)} y="328" width={k ? 160 : 112} height="52" fill={ASPH} /></g>)}
    <Label x={340} y={362} a="middle" c={W} s={13}>grün = Schwelle</Label><Label x={360} y={96} a="end" c={W} s={13}>300 m: Querbalken</Label><Label x={20} y={250} c={W} s={13}>420 m üblich</Label>
  </Bild>
)

const hindernis = (
  <Bild title="Hinderniskennzeichnung: Farben, Lichter, Leitungsmarker und gesperrte Pisten">
    <rect width="680" height="280" fill="#dceaf0" /><rect y="280" width="680" height="100" fill={P.moss} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${76 + i * 3} ${60 + i * 31} H${124 - i * 3} l3 31 H${73 + i * 3} Z`} fill={i % 2 ? W : P.red} stroke={K} strokeWidth="2" />)}<circle cx="100" cy="50" r="10" fill={P.red} stroke={K} />
    <path d="M210 90 Q310 150 410 90 M210 90 V280 M410 90 V280" stroke={K} strokeWidth="3" fill="none" />{[255, 310, 365].map((x, i) => <circle key={x} cx={x} cy={i === 1 ? 120 : 112} r="13" fill={i === 1 ? W : '#f07c1c'} stroke={K} strokeWidth="2" />)}
    <rect x="460" y="110" width="200" height="60" fill={ASPH} /><path d="M540 122 l40 36 M580 122 l-40 36" stroke={W} strokeWidth="9" /><Label x={560} y={196} a="middle" b s={14}>gesperrt: weißes Kreuz</Label><Label x={560} y={214} a="middle" s={13}>(Rollbahn: gelbes Kreuz)</Label>
    <Label x={100} y={316} a="middle" c={W} b s={14}>rot-weiß, Feuer</Label><Label x={310} y={316} a="middle" c={W} b s={14}>Kugeln an Leitungen</Label>
    <Tafel x={440} y={296} w={226} h={66} c={P.red} t="Niedrig / mittel / hoch" u="je nach Höhe des Hindernisses" />
  </Bild>
)

const rettung = (
  <Bild title="Rettungs- und Feuerwehrdienst am Flugplatz und Vorfeldsicherheit">
    <rect x="50" y="120" width="190" height="90" rx="10" fill={P.red} stroke={K} strokeWidth="4" /><rect x="190" y="96" width="62" height="60" rx="8" fill={P.red} stroke={K} strokeWidth="4" /><rect x="200" y="106" width="40" height="28" fill="#cfe0e4" /><Linie d="M70 108 L170 80" w={9} /><circle cx="96" cy="216" r="24" fill={K} /><circle cx="204" cy="216" r="24" fill={K} />
    <Tafel x={290} y={24} w={376} h={66} c={P.red} t="Ziel: Leben retten" u="rescue and fire fighting (RFF)" />
    <Tafel x={290} y={102} w={376} h={66} c={P.ochre} t="Kategorie" u="nach Länge und Rumpfbreite der größten Muster" />
    <Tafel x={290} y={180} w={376} h={66} c={P.blue} t="Reaktionszeit" u="höchstens 3 min, angestrebt 2 min" />
    <Tafel x={20} y={274} w={320} h={66} c={P.moss} t="Vorfeld" u="Einsatzfahrzeuge im Notfall zuerst" />
    <Tafel x={350} y={274} w={316} h={66} c={P.ochre} t="Fahrzeuge weichen" u="rollenden Luftfahrzeugen aus" />
    <Leiste>Beim Betanken mit Personen an Bord: besondere Regeln</Leiste>
  </Bild>
)

const einreise = (
  <Bild title="Grenzüberschreitender Flug: Dokumente für Luftfahrzeug, Besatzung und Passagiere">
    {([['Luftfahrzeug', ['Allgemeine Erklärung', '(general declaration),', 'Bordpapiere']], ['Besatzung', ['Lizenz, Medical,', 'Reisepass oder', 'Crew Member Cert.']], ['Passagiere', ['Reisepass bzw.', 'Ausweis, ggf. Visum;', 'Liste der Passagiere']], ['Fracht, Gepäck', ['Manifest, Zoll;', 'unbegleitetes Gepäck', 'gesondert behandelt']]] as const).map(([t, z], i) => <g key={t}><Karte x={16 + i * 165} y={130} w={153} h={130} t={t} zeilen={[...z]} /><rect x={70 + i * 165} y="40" width="46" height="66" rx="6" fill={[P.blue, P.red, P.moss, P.ochre][i]} stroke={K} strokeWidth="3" /><path d={`M${80 + i * 165} 60 h26 M${80 + i * 165} 74 h26 M${80 + i * 165} 88 h16`} stroke={W} strokeWidth="4" /></g>)}
    <Tafel x={20} y={284} w={640} h={66} c={P.red} t="Ein- und Ausflug über Zollflugplätze, sofern nichts anderes erlaubt" u="Voranmeldung, Flugplan und AIP (GEN) des Staates beachten" />
  </Bild>
)

const sicherheit = (
  <Bild title="Luftsicherheit: Kontrollen, gefährliche Gegenstände, unlawful interference">
    <rect x="40" y="40" width="110" height="190" rx="10" fill="none" stroke={K} strokeWidth="10" /><circle cx="95" cy="92" r="18" fill={P.blue} /><path d="M70 214 V140 Q95 110 120 140 V214" fill={P.blue} />
    <rect x="180" y="150" width="130" height="80" rx="10" fill={P.ochre} stroke={K} strokeWidth="4" /><path d="M220 150 v-20 h50 v20" fill="none" stroke={K} strokeWidth="7" />
    <Tafel x={350} y={30} w={316} h={66} c={P.blue} t="Annex 17" u="Schutz vor widerrechtlichen Eingriffen" />
    <Tafel x={350} y={108} w={316} h={66} c={P.red} t="Verboten an Bord" u="Waffen, Sprengstoff, gefährliche Güter" />
    <Tafel x={350} y={186} w={316} h={66} c={P.ochre} t="Unruly passengers" u="PIC darf Maßnahmen anordnen" />
    <Karte x={20} y={262} w={206} h={100} t="Bei Entführung" zeilen={['Code 7500, ATS informieren,', 'Ruhe bewahren']} />
    <Karte x={237} y={262} w={206} h={100} t="Am Boden" zeilen={['abgesonderte Position', 'mind. 100 m Abstand']} />
    <Karte x={454} y={262} w={206} h={100} t="Danach melden" zeilen={['Vorfall an die', 'zuständige Behörde']} />
  </Bild>
)

const regelwerk = (
  <Bild title="Aufbau der EU-Regeln: Grundverordnung, Durchführungsverordnungen, AMC und GM">
    <path d="M340 20 L440 110 H240 Z" fill="#2d3e4f" stroke={K} strokeWidth="3" /><path d="M240 110 H440 L520 190 H160 Z" fill="#cfe0e4" stroke={K} strokeWidth="3" /><path d="M160 190 H520 L600 270 H80 Z" fill="#f4dfb4" stroke={K} strokeWidth="3" />
    <Label x={340} y={92} a="middle" c={W} b s={13}>2018/1139</Label><Label x={340} y={146} a="middle" b s={13}>Implementing / Delegated Rules</Label><Label x={340} y={170} a="middle" s={13}>Aircrew, Air OPS, SERA, Airworthiness</Label><Label x={340} y={228} a="middle" b>AMC, GM, CS</Label><Label x={340} y={252} a="middle" s={13}>Nachweisverfahren, Erläuterungen, Bauvorschriften</Label>
    <Label x={470} y={60} b s={14}>Grundverordnung</Label><Label x={470} y={80} s={13}>verbindlich</Label><Label x={560} y={150} b s={14}>verbindlich</Label><Label x={606} y={232} b s={13}>nicht</Label><Label x={606} y={250} s={13}>zwingend</Label>
    <Tafel x={20} y={292} w={320} h={66} c={P.blue} t="EASA (Köln)" u="Regeln, Zulassung, Aufsicht über Behörden" />
    <Tafel x={350} y={292} w={310} h={66} c={P.moss} t="National: Austro Control, BMK" u="Lizenzen, AIP, Vollzug" />
  </Bild>
)

export const luftrecht2Bilder: Record<string, ReactNode> = { lr_vmc: vmc, lr_hoehe: mindesthoehe, lr_lichter: lichter, lr_fpl: flugplanfristen, lr_abfangen: abfangen, lr_codes: transpondercodes, lr_freigabe: freigabe, lr_staffel: staffelung, lr_radar: radardienst, lr_atis: atis, lr_wirbel: wirbel, lr_alt: hoehenmesser, lr_parallel: parallelpisten, lr_strecken: strecken, lr_anflug: anflugfeuer, lr_hindernis: hindernis, lr_rff: rettung, lr_einreise: einreise, lr_security: sicherheit, lr_easa: regelwerk }
