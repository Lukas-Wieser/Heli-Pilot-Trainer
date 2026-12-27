// Grafiken zu Zelle und Systemen (021), Flugplanung (033) und Betriebsverfahren (070).
import type { ReactNode } from 'react'
import { Bild, Bogen, HeliOben, HeliSeite, Label, Leiste, Linie, P, Pfeil, polar, Tafel, Verlauf, Wolke } from './illustrations-basis'

const K = P.ink, W = P.white

/** Bauteil-Kasten mit Titel und bis zu zwei Unterzeilen. */
const Box = ({ x, y, w, h, t, u, v, c = K, f = W }: { x: number; y: number; w: number; h: number; t: string; u?: string; v?: string; c?: string; f?: string }) => (
  <g><rect x={x} y={y} width={w} height={h} rx="8" fill={f} stroke={c} strokeWidth="2.5" />
    <Label x={x + w / 2} y={y + (u ? 21 : h / 2 + 5)} a="middle" b s={15}>{t}</Label>
    {u && <Label x={x + w / 2} y={y + 39} a="middle" s={13}>{u}</Label>}
    {v && <Label x={x + w / 2} y={y + 55} a="middle" s={13}>{v}</Label>}</g>
)
const Rohr = ({ d, c, w = 7 }: { d: string; c: string; w?: number }) => <><Linie d={d} c={K} w={w + 3} /><Linie d={d} c={c} w={w} /></>
const Zahnrad = ({ x, y, r, z, c = '#aeb9c1' }: { x: number; y: number; r: number; z: number; c?: string }) => (
  <g transform={`translate(${x} ${y})`}>{Array.from({ length: z }, (_, i) => <rect key={i} x={-4} y={-r - 6} width="8" height="9" fill={c} stroke={K} strokeWidth="1.5" transform={`rotate(${i * 360 / z})`} />)}<circle r={r} fill={c} stroke={K} strokeWidth="2" /><circle r={r * 0.35} fill={W} stroke={K} strokeWidth="2" /></g>
)

const zelle = (
  <Bild title="Zelle eines Hubschraubers: Kabinenstruktur, Heckausleger und Landegestell">
    <g transform="translate(385 182) scale(1.35)"><HeliSeite x={0} y={0} /></g>
    <Linie d="M365 118 L330 66" w={1.5} /><Tafel x={220} y={16} w={220} h={52} c={P.red} t="Kabine und Mittelsektion" u="Schale oder Fachwerk, Spanten" />
    <Linie d="M170 165 L110 72" w={1.5} /><Tafel x={20} y={20} w={180} h={52} c={P.blue} t="Heckausleger" u="meist Halbschale" />
    <Linie d="M420 268 L470 302" w={1.5} /><Tafel x={430} y={302} w={226} h={52} c={P.ochre} t="Kufen oder Räder" u="Kufen federn und verformen sich" />
    <g transform="translate(24 260)"><Label x={0} y={0} b s={15}>Halbschale (semi-monocoque)</Label>
      <rect x="0" y="14" width="300" height="74" rx="36" fill="#cfd8dc" stroke={K} strokeWidth="3" />
      {[40, 95, 150, 205, 260].map(x => <ellipse key={x} cx={x} cy={51} rx="9" ry="36" fill="none" stroke={P.redDark} strokeWidth="3.5" />)}
      {[30, 51, 72].map(y => <path key={y} d={`M14 ${y} H286`} stroke={P.blue} strokeWidth="2.5" />)}
      <Label x={0} y={108} s={13} c={P.redDark} b>Spanten</Label><Label x={76} y={108} s={13} c={P.blue} b>Stringer</Label><Label x={152} y={108} s={13} b>Haut trägt mit</Label></g>
    <Leiste>Werkstoffe: Alu- und Titanlegierungen, Stahl, Faserverbund (Composites)</Leiste>
  </Bild>
)

const antrieb = (
  <Bild title="Antriebsstrang: Triebwerk, Freilauf, Hauptgetriebe, Heckrotorwelle und Heckrotorgetriebe">
    <Rohr d="M340 132 V52" c="#aeb9c1" w={12} /><path d="M120 46 Q230 38 334 46 L346 46 Q450 38 560 46 L560 54 Q450 50 346 56 H334 Q230 50 120 54 Z" fill={K} />
    <Label x={356} y={82} s={14}>Rotormast</Label><Bogen x={340} y={50} r={40} a={-52} b={52} c={P.blue} w={3} /><Label x={575} y={55} b s={15} c={P.blue}>ca. 400 U/min</Label>
    <Box x={262} y={132} w={156} h={84} t="Hauptgetriebe" u="untersetzt, lenkt um" v="eigener Ölkreislauf" f="#f4dfb4" />
    <Zahnrad x={300} y={246} r={17} z={12} /><Zahnrad x={340} y={246} r={17} z={12} />
    <Rohr d="M192 174 H262" c={P.ochre} /><Box x={116} y={146} w={76} h={56} t="Freilauf" f="#f6cabf" />
    <Rohr d="M80 174 H116" c={P.ochre} /><Box x={6} y={138} w={80} h={72} t="Trieb-" u="werk" />
    <Label x={6} y={232} s={14} b>6000 U/min Abtrieb</Label><Label x={6} y={250} s={13}>(Turbine, Beispielwert)</Label>
    <Rohr d="M418 174 H590" c="#aeb9c1" />{[462, 510, 556].map(x => <rect key={x} x={x - 4} y="164" width="8" height="20" fill={K} />)}
    <Label x={426} y={146} s={13} b>Heckrotorwelle mit Lagern</Label>
    <Box x={590} y={148} w={84} h={52} t="90°-" u="Getriebe" />
    <Rohr d="M632 200 V238" c="#aeb9c1" /><g transform="translate(632 276)"><circle r="40" fill={P.blue} opacity="0.15" /><path d="M-4 0 L-5 -40 H5 L4 0 Z M-4 0 L-5 40 H5 L4 0 Z" fill={K} /><circle r="7" fill={W} stroke={K} strokeWidth="2.5" /></g>
    <Label x={578} y={336} a="middle" s={14}>Heckrotor</Label>
    <Tafel x={20} y={292} w={240} h={52} c={P.red} t="Chip-Detektor" u="Magnet fängt Späne: Warnlicht" />
    <Tafel x={274} y={292} w={226} h={52} c={P.blue} t="Zusatzantriebe" u="Hydraulikpumpe, Generator u. a." />
    <Leiste>Hohe Triebwerksdrehzahl rein, niedrige Rotordrehzahl und viel Drehmoment raus</Leiste>
  </Bild>
)

const Freilaufrad = ({ x, sperrt }: { x: number; sperrt: boolean }) => (
  <g transform={`translate(${x} 170)`}>
    <circle r="104" fill="#aeb9c1" stroke={K} strokeWidth="3" /><circle r="78" fill={W} stroke={K} strokeWidth="2.5" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d="M-9 -76 C6 -78 12 -66 7 -55 C2 -48 -8 -50 -9 -58 Z" fill={sperrt ? P.red : P.ochre} stroke={K} strokeWidth="1.5" transform={`rotate(${i * 36}) ${sperrt ? '' : 'rotate(7 0 -63)'}`} />)}
    <circle r="49" fill="#cfd8dc" stroke={K} strokeWidth="2.5" /><circle r="11" fill={K} />
    <Bogen x={0} y={0} r={116} a={-45} b={45} c={P.blue} w={4} /><Bogen x={0} y={0} r={32} a={-70} b={sperrt ? 70 : -5} c={P.ochre} w={4} />
  </g>
)
const freilauf = (
  <Bild title="Freilauf: im Motorflug verkeilt, bei Triebwerksausfall überholt der Rotor">
    <Freilaufrad x={175} sperrt /><Freilaufrad x={505} sperrt={false} />
    <Label x={175} y={308} a="middle" b>Motorflug: verkeilt</Label><Label x={175} y={330} a="middle" s={14}>Triebwerk (innen) treibt den Rotor (außen)</Label>
    <Label x={505} y={308} a="middle" b>Triebwerk steht: frei</Label><Label x={505} y={330} a="middle" s={14}>Rotor dreht weiter: Autorotation</Label>
    <Label x={340} y={356} a="middle" s={13} c={P.soft}>Schema eines Klemmkörperfreilaufs (sprag clutch)</Label>
    <Leiste>Der Freilauf überträgt Drehmoment nur in eine Richtung</Leiste>
  </Bild>
)

const gegendreh = (
  <Bild title="Drei Arten des Drehmomentausgleichs: Heckrotor, Fenestron und NOTAR">
    {[115, 340, 565].map((x, i) => <g key={x}><rect x={x - 105} y="20" width="210" height="340" rx="12" fill={W} stroke={K} strokeWidth="2" /><Label x={x} y={50} a="middle" b>{['Heckrotor', 'Fenestron', 'NOTAR'][i]}</Label></g>)}
    <path d="M22 182 L140 172 V188 L22 198 Z" fill={P.red} /><g transform="translate(150 180)"><circle r="66" fill={P.blue} opacity="0.13" /><path d="M-5 0 L-7 -66 H7 L5 0 Z M-5 0 L-7 66 H7 L5 0 Z" fill={K} /><circle r="10" fill={W} stroke={K} strokeWidth="3" /></g>
    <path d="M247 182 L290 176 V194 L247 198 Z" fill={P.red} /><path d="M290 176 L330 92 H398 L388 140 C430 160 430 240 380 250 L352 280 H326 L330 240 C300 230 290 210 290 194 Z" fill={P.red} />
    <g transform="translate(358 188)"><circle r="46" fill={K} /><circle r="41" fill="#cfe0e4" />{Array.from({ length: 10 }, (_, i) => <path key={i} d="M-3 0 L-6 -40 H4 L3 0 Z" fill={K} transform={`rotate(${i * 36 + (i % 2) * 8})`} />)}<circle r="13" fill={W} stroke={K} strokeWidth="3" /></g>
    <path d="M470 150 L640 162 V210 L470 232 Z" fill={P.red} /><path d="M478 186 L634 182 M478 204 L634 195" stroke={K} strokeWidth="5" strokeLinecap="round" />
    {[500, 545, 590].map(x => <Pfeil key={x} from={[x, 210]} to={[x + 6, 262]} c={P.blue} w={3} />)}<rect x="636" y="156" width="22" height="60" rx="7" fill={P.redDark} /><Pfeil from={[648, 186]} to={[648, 252]} c={P.ochre} w={4} />
    {[['offen, Verstellblätter', 'wirksam, aber', 'Verletzungsgefahr'], ['Fan im Seitenleitwerk', 'ummantelt: besser', 'geschützt, leiser'], ['Luft aus Schlitzen', '(Coandă-Effekt) plus', 'Schubdüse am Ende']].map((z, i) => z.map((t, j) => <Label key={t} x={115 + i * 225} y={306 + j * 19} a="middle" s={14}>{t}</Label>))}
    <Leiste>Alle drei wirken dem Reaktionsmoment des Hauptrotors entgegen</Leiste>
  </Bild>
)

const hydraulik = (
  <Bild title="Hydraulik: Behälter, Pumpe, Filter, Druckspeicher und Servo zwischen Steuerknüppel und Rotor">
    <Rohr d="M110 120 V70 H210" c={P.blue} /><Rohr d="M286 70 H340" c={P.red} /><Rohr d="M416 70 H530 V150" c={P.red} /><Rohr d="M470 212 H414 V300 H110 V190" c={P.blue} />
    <Box x={50} y={120} w={120} h={70} t="Behälter" u="Vorrat" f="#cfe0e4" /><Box x={196} y={44} w={104} h={52} t="Pumpe" u="vom Getriebe" /><Box x={340} y={44} w={76} h={52} t="Filter" />
    <Rohr d="M466 70 V122" c={P.red} /><g transform="translate(466 148)"><circle r="28" fill="#f6cabf" stroke={K} strokeWidth="2.5" /><path d="M-28 0 H28" stroke={K} strokeWidth="2.5" /><Label x={0} y={-8} a="middle" s={11}>Gas</Label></g>
    <Label x={430} y={145} a="end" b s={14}>Druckspeicher</Label><Label x={430} y={163} a="end" s={13}>Reserve für kurze Zeit</Label>
    <Box x={470} y={150} w={130} h={92} t="Servo" u="Kolben hilft" f="#f4dfb4" /><rect x="488" y="212" width="94" height="18" fill={W} stroke={K} strokeWidth="2" /><rect x="526" y="212" width="12" height="18" fill={K} />
    <Rohr d="M535 242 V306" c="#aeb9c1" /><Label x={550} y={296} s={14} b>zum Rotor</Label><Pfeil from={[516, 300]} to={[516, 254]} c={K} w={3} />
    <Rohr d="M600 196 H640 V306" c="#aeb9c1" /><circle cx="640" cy="318" r="12" fill={K} /><Label x={640} y={350} a="middle" s={14}>Knüppel</Label>
    <Tafel x={176} y={182} w={220} h={52} c={P.red} t="Ausfall der Hydraulik" u="Steuerkräfte hoch, meist fliegbar" />
    <Label x={200} y={330} c={P.red} b s={14}>rot: Druck</Label><Label x={310} y={330} c={P.blue} b s={14}>blau: Rücklauf</Label>
    <Leiste>Der Pilot steuert das Ventil, die Hydraulik liefert die Kraft</Leiste>
  </Bild>
)

const elektrik = (
  <Bild title="Bordnetz: Starter-Generator und Batterie speisen die Sammelschiene, Sicherungen schützen die Verbraucher">
    <Box x={30} y={40} w={170} h={66} t="Starter-Generator" u="Kolben: Lichtmaschine" f="#f4dfb4" />
    <Box x={30} y={232} w={170} h={66} t="Batterie" u="Anlassen und Notreserve" f="#cfe0e4" />
    <Rohr d="M200 73 H244" c={P.ochre} /><Box x={244} y={48} w={96} h={52} t="Regler" u="14 / 28 V" />
    <Rohr d="M340 73 H392 V160" c={P.red} /><Rohr d="M200 265 H392 V180" c={P.red} />
    <rect x="372" y="54" width="18" height="262" fill="#c9820f" stroke={K} strokeWidth="2.5" transform="translate(40 0)" />
    <Rohr d="M392 160 H421" c={P.red} /><Rohr d="M392 180 H421" c={P.red} /><Label x={421} y={38} a="middle" b s={15}>Sammelschiene (bus bar)</Label>
    {['Funk', 'Transponder', 'Lichter', 'Pitotheizung', 'Kraftstoffpumpe'].map((t, i) => <g key={t}><Rohr d={`M430 ${76 + i * 52} H554`} c={P.red} w={4} /><circle cx="490" cy={76 + i * 52} r="13" fill={W} stroke={K} strokeWidth="3" /><circle cx="490" cy={76 + i * 52} r="5" fill={K} /><Box x={554} y={58 + i * 52} w={118} h={36} t={t} /></g>)}
    <Label x={340} y={340} a="middle" s={14}>Sicherungsautomat (circuit breaker): einmal rücksetzen nur nach Handbuch,</Label><Label x={340} y={360} a="middle" s={14}>Schmelzsicherung: ersetzen</Label>
    <Leiste>Anhaltende Entladung im Amperemeter: Generator prüfen, Verbraucher reduzieren</Leiste>
  </Bild>
)

const kraftstoffsys = (
  <Bild title="Kraftstoffsystem: Tank mit Entlüftung und Ablassventil, Pumpen, Absperrventil, Filter und Triebwerk">
    <path d="M40 90 H230 V236 H40 Z" fill={W} stroke={K} strokeWidth="3" /><path d="M42 150 Q88 140 135 150 T228 150 V234 H42 Z" fill="#e8c46a" />
    <Rohr d="M180 90 V54 H228" c="#cfe0e4" w={5} /><Label x={234} y={59} s={14}>Entlüftung (vent)</Label>
    <Rohr d="M80 236 V270" c="#e8c46a" /><path d="M68 270 H92 L80 290 Z" fill={P.red} stroke={K} strokeWidth="2" /><Label x={98} y={284} s={14}>Ablassventil: Wasserprobe</Label>
    <circle cx="118" cy="162" r="14" fill={P.ochre} stroke={K} strokeWidth="2.5" /><Linie d="M118 162 L150 112" w={3} /><Label x={52} y={112} s={13}>Geber</Label>
    <rect x="152" y="196" width="56" height="30" rx="6" fill="#aeb9c1" stroke={K} strokeWidth="2.5" /><Label x={180} y={216} a="middle" b s={13}>Boost</Label>
    <Rohr d="M208 211 H600" c="#e8c46a" w={9} />
    <Box x={262} y={180} w={100} h={62} t="Absperr-" u="ventil" /><Box x={384} y={180} w={80} h={62} t="Filter" /><Box x={486} y={180} w={92} h={62} t="Pumpe" u="am Motor" /><Box x={600} y={160} w={74} h={102} t="Trieb-" u="werk" f="#f4dfb4" />
    <Tafel x={262} y={292} w={196} h={52} c={P.blue} t="Elektrische Pumpe" u="Reserve und Vordruck" /><Tafel x={470} y={292} w={200} h={52} c={P.red} t="Tank nahe Schwerpunkt" u="Verbrauch ändert CG wenig" />
    <Leiste>AVGAS 100LL: blau · Jet A-1: farblos bis strohfarben</Leiste>
  </Bild>
)

const freiturbine = (
  <Bild title="Wellenturbine mit Freiturbine: Gaserzeuger N1 und Arbeitsturbine N2 auf getrennten Wellen">
    <path d="M40 90 L250 130 H330 L372 100 H420 V130 L470 120 V100 H560 L640 70 V300 L560 270 H470 V250 L420 240 V270 H372 L330 240 H250 L40 280 Z" fill={W} stroke={K} strokeWidth="3" />
    <rect x="70" y="178" width="360" height="14" fill={P.blue} stroke={K} strokeWidth="2" /><rect x="466" y="178" width="200" height="14" fill={P.red} stroke={K} strokeWidth="2" />
    {[90, 126, 162, 198].map((x, i) => <g key={x} fill="#9cc8dc" stroke={K} strokeWidth="2"><path d={`M${x} 178 V${110 + i * 12} h16 V178 Z M${x} 192 V${260 - i * 12} h16 V192 Z`} /></g>)}
    <g fill="#f0a08f" stroke={K} strokeWidth="2.5"><rect x="254" y="138" width="80" height="34" rx="16" /><rect x="254" y="198" width="80" height="34" rx="16" /></g>
    <path d="M282 155 q14 -14 30 0 q-10 14 -30 0 M282 215 q14 -14 30 0 q-10 14 -30 0" fill={P.ochre} />
    <path d="M384 108 h22 V178 h-22 Z M384 192 h22 V262 h-22 Z" fill="#aeb9c1" stroke={K} strokeWidth="2.5" />
    <path d="M482 112 h22 V178 h-22 Z M482 192 h22 V258 h-22 Z M520 108 h22 V178 h-22 Z M520 192 h22 V262 h-22 Z" fill="#aeb9c1" stroke={K} strokeWidth="2.5" />
    <Pfeil from={[6, 140]} to={[62, 140]} c={P.blue} w={5} /><Label x={8} y={122} s={14} b c={P.blue}>Luft</Label><Pfeil from={[566, 130]} to={[672, 112]} c={P.red} w={5} />
    <Label x={140} y={70} a="middle" b s={15}>Verdichter</Label><Label x={294} y={116} a="middle" b s={15}>Brennkammer</Label><Label x={396} y={84} a="middle" b s={15}>Turbine</Label><Label x={516} y={84} a="middle" b s={15}>Arbeitsturbine</Label><Label x={624} y={60} a="middle" b s={15}>Abgas</Label>
    <Linie d="M70 312 H430" c={P.blue} w={4} /><Label x={250} y={336} a="middle" b c={P.blue}>Gaserzeuger: N1 (Ng)</Label>
    <Linie d="M466 312 H666" c={P.red} w={4} /><Label x={566} y={336} a="middle" b c={P.red}>N2 (Np): zum Getriebe</Label>
    <Label x={448} y={370} a="middle" s={14}>nur durch das Gas gekoppelt</Label><Pfeil from={[448, 354]} to={[448, 244]} c={K} w={1.5} />
    <Leiste>Freiturbine: keine Kupplung zum Anlassen nötig</Leiste>
  </Bild>
)

const sas = (
  <Bild title="Stabilisierung: Force Trim, Stability Augmentation System und Autopilot bauen aufeinander auf">
    {([[232, 448, '#cfe0e4', 'Force Trim', 'Federn und Magnetkupplung halten den Stick'], [152, 368, '#f4dfb4', 'SAS / SCAS', 'Sensoren und Computer dämpfen Störungen'], [72, 288, '#f6cabf', 'Autopilot (AFCS)', 'hält Höhe, Kurs, Fahrt; 2, 3 oder 4 Achsen']] as const).map(([y, w, c, t, u]) => <g key={t}><rect x="20" y={y} width={w} height="72" rx="8" fill={c} stroke={K} strokeWidth="2.5" /><Label x={34} y={y + 30} b>{t}</Label><Label x={34} y={y + 55} s={13}>{u}</Label></g>)}
    <Label x={20} y={50} b s={15}>Jede Stufe nutzt die darunter</Label><Pfeil from={[486, 300]} to={[486, 76]} c={K} w={3} /><Label x={498} y={96} s={14}>mehr Automatik</Label>
    <g transform="translate(580 220)"><HeliOben x={0} y={0} s={0.5} /><Bogen x={0} y={0} r={76} a={50} b={130} c={P.red} w={3} both /><Bogen x={0} y={0} r={76} a={-130} b={-50} c={P.blue} w={3} both /></g>
    <Label x={556} y={344} a="middle" s={13}>2 Achsen: Nick und Roll · 3: plus Gier</Label><Label x={556} y={362} a="middle" s={13}>4: plus Kollektiv</Label>
    <Leiste>Pilot kann jederzeit übersteuern oder trennen (disengage)</Leiste>
  </Bild>
)

const Uhr = ({ x, y, r, von, gruen, gelb, t }: { x: number; y: number; r: number; von: number; gruen: number; gelb: number; t: string }) => {
  const bogen = (a: number, b: number, c: string) => <path d={`M${polar(x, y, r - 9, a)} A${r - 9} ${r - 9} 0 ${b - a > 180 ? 1 : 0} 1 ${polar(x, y, r - 9, b)}`} stroke={c} strokeWidth="11" fill="none" />
  return <g><circle cx={x} cy={y} r={r + 8} fill={K} /><circle cx={x} cy={y} r={r} fill="#141b22" />{bogen(von, gruen, '#3fa45a')}{bogen(gruen, gelb, '#e8b923')}<path d={`M${polar(x, y, r - 20, gelb)} L${polar(x, y, r - 1, gelb)}`} stroke={P.red} strokeWidth="6" />
    <path d={`M${x} ${y} L${polar(x, y, r - 22, (von + gruen) / 2 + 20)}`} stroke={W} strokeWidth="4" strokeLinecap="round" /><circle cx={x} cy={y} r="6" fill={W} /><Label x={x} y={y + r * 0.55} a="middle" c={W} s={14} b>{t}</Label></g>
}
const limits = (
  <Bild title="Farbmarkierungen auf Instrumenten: grün Normalbereich, gelb Vorsicht, rot Grenzwert">
    <Uhr x={120} y={130} r={88} von={-130} gruen={60} gelb={115} t="TRQ %" /><Uhr x={340} y={130} r={88} von={-120} gruen={45} gelb={105} t="TOT °C" /><Uhr x={560} y={130} r={88} von={-100} gruen={70} gelb={125} t="IAS kt" />
    <Tafel x={30} y={258} w={190} h={52} c="#3fa45a" t="Grün" u="dauernd zulässig" /><Tafel x={245} y={258} w={190} h={52} c="#e8b923" t="Gelb" u="Vorsicht, oft zeitlich begrenzt" /><Tafel x={460} y={258} w={190} h={52} c={P.red} t="Rot" u="Grenzwert (z. B. VNE)" />
    <Label x={340} y={345} a="middle" s={14}>Verbindlich ist das Flughandbuch (RFM) mit der Seriennummer des Hubschraubers.</Label><Label x={340} y={365} a="middle" s={13} c={P.soft}>Zeigerstellungen und Skalen sind Beispiele</Label>
    <Leiste>VNE sinkt häufig mit Höhe, Masse oder ausgehängten Türen</Leiste>
  </Bild>
)

const Schritte = ({ items }: { items: [string, string][] }) => <>{items.map(([t, u], i) => (
  <g key={t}><rect x="70" y={18 + i * 62} width="590" height="48" rx="8" fill={W} stroke={K} strokeWidth="2" />
    <circle cx="38" cy={42 + i * 62} r="19" fill={P.blue} /><Label x={38} y={48 + i * 62} a="middle" c={W} b>{i + 1}</Label>
    {i < items.length - 1 && <Linie d={`M38 ${61 + i * 62} V${85 + i * 62}`} c={P.blue} w={4} />}
    <Label x={86} y={48 + i * 62} b s={16}>{t}</Label><Label x={300} y={48 + i * 62} s={14}>{u}</Label></g>))}</>
const vorbereitung = (
  <Bild title="Ablauf der Flugvorbereitung in sechs Schritten">
    <Schritte items={[['Wetter', 'METAR, TAF, SIGMET, Wind, GAFOR'], ['NOTAM und AIP', 'Lufträume, Plätze, Sperren'], ['Route', 'Kurse, Höhen, Außenlandemöglichkeiten'], ['Masse und CG', 'Beladeplan, Leistungsreserve'], ['Kraftstoff', 'Trip, Reserven, Ausweichflug'], ['Flugplan', 'aufgeben, Zeiten überwachen']]} />
    <Leiste>Ändert sich etwas (Wetter, Beladung), rechne neu</Leiste>
  </Bild>
)

const reserven = (
  <Bild title="Kraftstoffplanung gewerblich: Anlassen, Reiseflug, Zuschlag, Ausweichflug, Endreserve">
    {([['Rollen', 50, '#aeb9c1'], ['Trip', 280, P.blue], ['Zusatz', 62, P.ochre], ['Ausweich', 120, P.moss], ['Endreserve', 128, P.red]] as const).map(([t, w, c], i, a) => { const x = 20 + a.slice(0, i).reduce((s, b) => s + b[1], 0); return <g key={t}><rect x={x} y="70" width={w} height="62" fill={c} stroke={K} strokeWidth="2.5" /><Label x={x + w / 2} y={107} a="middle" c={W} b s={t === 'Rollen' ? 12 : 15}>{t}</Label></g> })}
    <Label x={20} y={52} b>Reihenfolge des Verbrauchs →</Label>
    <Tafel x={20} y={160} w={310} h={52} c={P.red} t="Endreserve VFR Tag mit Bodensicht" u="20 min bei Best-Range-Speed" />
    <Tafel x={350} y={160} w={310} h={52} c={P.red} t="IFR, Nacht oder ohne Bodenmerkmale" u="30 min (IFR: Warten in 1500 ft über Ziel)" />
    <Tafel x={20} y={228} w={310} h={52} c={P.ochre} t="Contingency IFR oder hostile VFR" u="10 % des geplanten Trip-Kraftstoffs" />
    <Tafel x={350} y={228} w={310} h={52} c={P.ochre} t="Contingency VFR, non-hostile" u="5 % des geplanten Trip-Kraftstoffs" />
    <Tafel x={20} y={296} w={640} h={52} c={P.moss} t="Ausweichkraftstoff" u="Fehlanflug, Steigflug, Reiseflug, Sinkflug, Anflug und Landung am Ausweichplatz" />
    <Leiste>Die Endreserve wird nicht verplant: Balken nicht maßstäblich</Leiste>
  </Bild>
)

const flugplan = (
  <Bild title="Zeitstrahl zum Flugplan: Abgabe, Abflug, Flug und Schließen nach der Landung">
    <Linie d="M24 190 H656" w={5} /><Pfeil from={[620, 190]} to={[668, 190]} w={5} />
    {([[60, '120 h', 'frühestens', P.soft], [230, '3 h', 'bei ATFM', P.ochre], [330, '60 min', 'spätestens sonst', P.red], [462, 'EOBT', 'geplantes Abrollen', K], [600, 'Landung', 'sofort melden', P.blue]] as const).map(([x, t, u, c]) => <g key={t}><circle cx={x} cy="190" r="12" fill={c} stroke={K} strokeWidth="2.5" /><Label x={x} y={160} a="middle" b>{t}</Label><Label x={x} y={226} a="middle" s={13}>{u}</Label></g>)}
    <g transform="translate(520 110)"><HeliSeite x={0} y={0} s={0.34} /></g>
    <Tafel x={24} y={28} w={340} h={52} c={P.blue} t="Pflicht u. a. bei" u="ATC-Dienst, Grenzüberflug, Nacht (abseits Platz)" />
    <Tafel x={24} y={262} w={306} h={70} c={P.red} t="Inhalt u. a." u="Kennung, Regeln, Ausrüstung, Route," /><Label x={38} y={322} s={14}>Ausweichplatz, Kraftstoffdauer, Personen</Label>
    <Tafel x={350} y={262} w={306} h={70} c={P.blue} t="Schließen (arrival report)" u="entfällt am Platz mit ATS, wenn die" /><Label x={364} y={322} s={14}>Landung sicher beobachtet wurde</Label>
    <Leiste>Zeiten für Flüge mit Flugverkehrskontroll- oder -beratungsdienst bzw. international</Leiste>
  </Bild>
)

const pnr = (
  <Bild title="Point of No Return und Point of Equal Time bei Gegenwind auf dem Hinweg">
    <Linie d="M80 190 H600" w={4} dash="12 8" />
    {[[80, 'A: Start'], [600, 'B: Ziel']].map(([x, t]) => <g key={x}><circle cx={x} cy="190" r="26" fill={W} stroke={K} strokeWidth="3" /><Label x={+x} y={197} a="middle" b>H</Label><Label x={+x} y={240} a="middle" s={14}>{t}</Label></g>)}
    <circle cx="400" cy="190" r="12" fill={P.blue} stroke={K} strokeWidth="2.5" /><Label x={400} y={158} a="middle" b c={P.blue}>PET</Label>
    <circle cx="475" cy="190" r="12" fill={P.red} stroke={K} strokeWidth="2.5" /><Label x={475} y={228} a="middle" b c={P.red}>PNR</Label>
    <Pfeil from={[600, 80]} to={[470, 80]} c={P.soft} w={6} /><Label x={535} y={62} a="middle" s={14}>Wind</Label>
    <g transform="translate(200 120)"><HeliSeite x={0} y={0} s={0.36} /></g>
    <Tafel x={24} y={270} w={310} h={70} c={P.blue} t="PET: gleiche Zeit vor und zurück" u="Strecke = D × GSheim / (GShin + GSheim)" /><Label x={38} y={330} s={13}>hängt nicht vom Kraftstoff ab</Label>
    <Tafel x={348} y={270} w={308} h={70} c={P.red} t="PNR: letzte Umkehr zum Start" u="Zeit = E × GSheim / (GShin + GSheim)" /><Label x={362} y={330} s={13}>E = Flugzeit ohne Reserve</Label>
    <Label x={24} y={36} b s={15}>Gegenwind auf dem Hinweg:</Label><Label x={24} y={58} s={14}>PET liegt hinter der Streckenmitte.</Label>
    <Leiste>GS = Geschwindigkeit über Grund, D = Gesamtstrecke</Leiste>
  </Bild>
)

const navlog = (
  <Bild title="Überwachung im Flug: Ist-Zeiten und Kraftstoff im Flugdurchführungsplan mit dem Soll vergleichen">
    <rect x="24" y="24" width="632" height="246" rx="8" fill={W} stroke={K} strokeWidth="3" />
    {['Wegpunkt', 'Zeit Soll', 'Zeit Ist', 'Fuel Soll', 'Fuel Ist'].map((t, i) => <Label key={t} x={44 + i * 126} y={56} b s={15}>{t}</Label>)}
    {[['Start', '10:00', '10:00', '300 kg', '300 kg'], ['WP 1', '10:18', '10:20', '255 kg', '252 kg'], ['WP 2', '10:36', '10:41', '210 kg', '201 kg'], ['Ziel', '10:54', '?', '165 kg', '?']].map((z, j) => <g key={z[0]}><Linie d={`M24 ${72 + j * 49} H656`} c={P.soft} w={1.5} />{z.map((t, i) => <Label key={i} x={44 + i * 126} y={104 + j * 49} s={16} c={j === 2 && (i === 2 || i === 4) ? P.red : K} b={j === 2 && (i === 2 || i === 4)}>{t}</Label>)}</g>)}
    <Tafel x={24} y={292} w={632} h={66} c={P.red} t="Trend erkennen, nicht nur den Momentwert" u="5 min später und 9 kg weniger als geplant: Reicht es noch mit Endreserve?" /><Label x={38} y={350} s={13}>Beispielwerte</Label>
    <Leiste>Endreserve gefährdet: früh umplanen, notfalls MAYDAY FUEL</Leiste>
  </Bild>
)

const heckausfall = (
  <Bild title="Heckrotorausfall: Antriebsausfall führt zur Drehung, Steuerungsausfall lässt den Schub feststehen">
    {[175, 505].map((x, i) => <g key={x}><rect x={x - 155} y="20" width="310" height="340" rx="12" fill={W} stroke={K} strokeWidth="2" /><Label x={x} y={50} a="middle" b>{['Antrieb gebrochen', 'Steuerung blockiert'][i]}</Label></g>)}
    <HeliOben x={175} y={150} s={0.5} /><Bogen x={175} y={150} r={86} a={40} b={175} c={P.red} w={5} />
    <HeliOben x={505} y={150} s={0.5} /><Label x={575} y={232} a="middle" b c={P.ochre}>Schub fest</Label><Pfeil from={[505, 236]} to={[560, 236]} c={P.ochre} w={5} />
    {['Nase dreht sofort weg,', 'stärker bei viel Leistung, wenig Fahrt.', 'Schweben: Gas ab, Autorotation.', 'Vorwärtsflug: Kollektiv senken,', 'Gas ab, autorotieren.'].map((t, i) => <Label key={t} x={175} y={268 + i * 19} a="middle" s={14}>{t}</Label>)}
    {['Kein Antriebsverlust,', 'Schub lässt sich nicht verstellen.', 'Autorotation meist nicht nötig:', 'passende Fahrt und Leistung suchen,', 'nach Flughandbuch landen.'].map((t, i) => <Label key={t} x={505} y={268 + i * 19} a="middle" s={14}>{t}</Label>)}
    <Leiste>LTE ist kein Defekt, sondern ein aerodynamischer Zustand</Leiste>
  </Bild>
)

const drehzahl = (
  <Bild title="Niedrige Rotordrehzahl: Kollektiv senken, Gas geben, zyklisch zurück">
    <Uhr x={140} y={150} r={96} von={-40} gruen={40} gelb={70} t="RPM" /><path d={`M140 150 L${polar(140, 150, 72, -75)}`} stroke={P.red} strokeWidth="6" strokeLinecap="round" /><circle cx="140" cy="150" r="8" fill={W} />
    <Label x={140} y={290} a="middle" b c={P.red}>LOW RPM: Horn und Licht</Label>
    {([['Kollektiv senken', 'weniger Anstellwinkel, weniger Widerstand'], ['Gas geben, falls möglich', 'Leistung wiederherstellen'], ['Zyklisch leicht ziehen', 'im Vorwärtsflug: Anströmung von unten']] as const).map(([t, u], i) => <g key={t}><circle cx="306" cy={78 + i * 80} r="20" fill={P.red} /><Label x={306} y={84 + i * 80} a="middle" c={W} b>{i + 1}</Label><Tafel x={336} y={52 + i * 80} w={330} h={52} c={K} t={t} u={u} /></g>)}
    <Label x={340} y={340} a="middle" s={14}>Ursache oft: zu viel Kollektiv (overpitching) bei hoher Dichtehöhe.</Label><Label x={340} y={362} a="middle" s={14} b>Sinkt die Drehzahl zu weit, strömt die Luft am Blatt ab: Rotor Stall.</Label>
    <Leiste>Sofort handeln: Die Drehzahl ist dein Auftrieb</Leiste>
  </Bild>
)

const Person = ({ x, y, c }: { x: number; y: number; c: string }) => <g transform={`translate(${x} ${y})`}><circle cy="-30" r="9" fill="#e7b792" stroke={K} strokeWidth="2" /><path d="M-11 -19 H11 L13 10 H6 L5 30 H-5 L-6 10 H-13 Z" fill={c} stroke={K} strokeWidth="2" strokeLinejoin="round" /></g>
const hems = (
  <Bild title="HEMS: Mindestbesatzung bei Tag und bei Nacht">
    <rect width="340" height="300" fill="#bfdbe4" /><rect x="340" width="340" height="300" fill="#24384c" /><circle cx="60" cy="56" r="26" fill="#fff3d2" /><circle cx="620" cy="56" r="20" fill="#e9edef" /><circle cx="632" cy="50" r="18" fill="#24384c" />
    <rect y="262" width="680" height="38" fill={P.moss} />
    <g transform="translate(170 150)"><HeliSeite x={0} y={0} s={0.62} /></g><g transform="translate(510 150)"><HeliSeite x={0} y={0} s={0.62} /></g>
    <Person x={130} y={242} c={P.blue} /><Person x={200} y={242} c={P.red} /><Person x={470} y={242} c={P.blue} /><Person x={540} y={242} c={P.blue} />
    <Label x={170} y={32} a="middle" b>Tag</Label><Label x={510} y={32} a="middle" b c={W}>Nacht</Label>
    <Label x={170} y={326} a="middle" b s={15}>1 Pilot + 1 HEMS-TC</Label><Label x={510} y={326} a="middle" b s={15}>2 Piloten</Label><Label x={510} y={348} a="middle" s={13}>oder 1 Pilot + TC in festgelegten Gebieten</Label>
    <Label x={170} y={348} a="middle" s={13}>TC = technical crew member</Label>
    <Leiste>HEMS braucht eine eigene Genehmigung (SPA) zusätzlich zum AOC</Leiste>
  </Bild>
)

const offshore = (
  <Bild title="Offshore-Flug: Rettungsweste, Überlebensanzug, Notflotation und Rettungsinsel">
    <rect width="680" height="300" fill="#bfdbe4" /><rect y="262" width="680" height="158" fill="#1f4f66" /><path d="M0 262 q34 -12 68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 V280 H0 Z" fill="#3f8299" />
    <path d="M488 262 V140 M640 262 V140 M488 200 L640 150 M488 150 L640 200" stroke={K} strokeWidth="6" /><rect x="462" y="124" width="200" height="18" fill={K} /><Label x={562} y={114} a="middle" b s={15}>Helideck</Label><rect x="600" y="70" width="40" height="54" fill={P.ochre} stroke={K} strokeWidth="2.5" />
    <g transform="translate(270 130)"><HeliSeite x={0} y={0} s={0.7} /><path d="M-40 50 q6 -16 24 -10 M30 50 q6 -16 24 -10" stroke={P.ochre} strokeWidth="11" fill="none" strokeLinecap="round" /></g>
    <ellipse cx="96" cy="292" rx="66" ry="20" fill={P.ochre} stroke={K} strokeWidth="3" /><path d="M46 288 Q96 236 146 288 Z" fill={P.red} stroke={K} strokeWidth="3" /><Label x={96} y={334} a="middle" c={W} b s={14}>Rettungsinsel</Label>
    <Tafel x={16} y={16} w={256} h={52} c={P.red} t="Immer" u="Rettungsweste, Atemsystem" />
    <Tafel x={286} y={16} w={384} h={52} c={P.blue} t="Überlebensanzug (Passagiere) u. a. wenn" u="Wasser unter 10 °C, lange Rettungszeit oder Nacht" />
    <Label x={300} y={338} c={W} s={14}>Notschwimmer scharf, wenn es die Sicherheit erlaubt,</Label><Label x={300} y={358} c={W} s={14}>bei An- und Abflug über Wasser</Label>
  </Bild>
)

const aussenlast = (
  <Bild title="Außenlast am Lasthaken: Pendeln, statische Aufladung und Notabwurf">
    <Verlauf id="al-h" von="#a9cdd9" bis="#f6e3c0" /><rect width="680" height="340" fill="url(#al-h)" /><Wolke x={560} y={70} /><rect y="340" width="680" height="80" fill={P.moss} />
    <g transform="translate(250 100)"><HeliSeite x={0} y={0} s={0.85} /></g>
    <Linie d="M250 150 L292 278" w={3} /><rect x="262" y="278" width="66" height="44" fill="#8a5a32" stroke={K} strokeWidth="3" /><path d="M262 278 L292 260 L328 278" stroke={K} strokeWidth="2" fill="none" />
    <Linie d="M250 150 V300" c={P.soft} dash="5 6" w={2} /><Bogen x={250} y={150} r={130} a={180} b={155} c={P.red} w={3} />
    <Person x={120} y={310} c={P.ochre} /><Linie d="M132 296 L250 298" w={4} />
    <Tafel x={400} y={130} w={264} h={52} c={P.red} t="Notabwurf (release)" u="vor dem Flug prüfen" />
    <Tafel x={400} y={196} w={264} h={52} c={P.ochre} t="Statische Aufladung" u="Last erst erden, dann anfassen" />
    <Tafel x={400} y={262} w={264} h={52} c={P.blue} t="Pendeln" u="sanft steuern, Fahrt reduzieren" />
    <Label x={340} y={372} a="middle" c={W} b s={15}>Masse und Schwerpunkt ändern sich mit der Last: vorher rechnen</Label><Label x={340} y={396} a="middle" c={W} s={14}>Außerhalb des H/V-Diagramms arbeiten heißt: Autorotation eingeschränkt</Label>
  </Bild>
)

const brand = (
  <Bild title="Brand an Bord: Triebwerksbrand und elektrischer Brand">
    {[175, 505].map((x, i) => <g key={x}><rect x={x - 155} y="20" width="310" height="340" rx="12" fill={W} stroke={K} strokeWidth="2" /><Label x={x} y={50} a="middle" b>{['Triebwerksbrand', 'Elektrischer Brand'][i]}</Label></g>)}
    <g transform="translate(185 140)"><HeliSeite x={0} y={0} s={0.55} /><path d="M-36 -32 C-58 -52 -30 -62 -38 -80 C-14 -66 -8 -52 -14 -32 Z" fill={P.ochre} stroke={P.red} strokeWidth="3" /></g>
    <g transform="translate(505 130)"><rect x="-60" y="-40" width="120" height="80" rx="8" fill={K} /><path d="M-4 -32 L-22 6 H-4 L-12 34 L22 -8 H4 L14 -32 Z" fill={P.ochre} /></g>
    {['Kraftstoffzufuhr zu', '(Absperrventil, Pumpen aus)', 'Autorotation, sofort landen', 'Löscher bzw. Löschanlage', 'nach Handbuch'].map((t, i) => <Label key={t} x={175} y={232 + i * 24} a="middle" s={15}>{t}</Label>)}
    {['Betroffene Verbraucher bzw.', 'Generator und Batterie aus', 'Kabine lüften', 'Handfeuerlöscher', 'so bald wie möglich landen'].map((t, i) => <Label key={t} x={505} y={232 + i * 24} a="middle" s={15}>{t}</Label>)}
    <Leiste>Zuerst fliegen, dann Checkliste: Verbindlich ist das Flughandbuch</Leiste>
  </Bild>
)

export const systemBilder: Record<string, ReactNode> = { zelle, antrieb, freilauf, gegendreh, hydraulik, elektrik, kraftstoffsys, freiturbine, sas, limits, vorbereitung, reserven, flugplan2: flugplan, pnr, navlog, heckausfall, drehzahl, hems, offshore, aussenlast, brand }
