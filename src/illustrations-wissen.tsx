import type { ReactNode } from 'react'
import { Baum, Bild, HeliSeite, Label, Leiste, Linie, P, Pfeil, Verlauf, Wolke } from './illustrations-basis'

const K = P.ink
/* Druck in 18 000 ft (ISA) rund 506 hPa, also halb so viele Teilchen bei gleicher Mischung. */
const Glas = ({ x, n }: { x: number; n: number }) => {
  const pts = Array.from({ length: n }, (_, i) => { const dicht = n > 40; const sp = dicht ? 8 : 5, dx = dicht ? 15.5 : 24, dy = dicht ? 15.5 : 20; return [16 + (i % sp) * dx + (dicht ? 0 : (Math.floor(i / sp) % 2) * 9), 22 + Math.floor(i / sp) * dy] })
  return <g transform={`translate(${x} 0)`}><rect width="140" height="110" rx="10" fill={P.white} opacity="0.75" stroke={K} strokeWidth="3" />{pts.map(([a, b], i) => <circle key={i} cx={a} cy={b} r="4.8" fill={i % 5 === 2 ? P.red : P.blue} />)}</g>
}
const luft = (
  <Bild title="Zusammensetzung der Luft und Druckabnahme mit der Höhe" h={440}>
    <Label x={16} y={32} b s={19}>100 Teilchen trockene Luft</Label>
    {Array.from({ length: 100 }, (_, i) => <circle key={i} cx={30 + (i % 10) * 26} cy={62 + Math.floor(i / 10) * 26} r="10.5" fill={i < 78 ? P.blue : i < 99 ? P.red : P.ochre} />)}
    {([[338, P.blue, '78', 'Stickstoff'], [360, P.red, '21', 'Sauerstoff'], [382, P.ochre, '1', 'Argon, CO₂ und andere']] as const).map(([y, c, z, t]) => <g key={t}><circle cx="26" cy={y - 5} r="7" fill={c} /><Label x={64} y={y} a="end" b s={15}>{z}</Label><Label x={74} y={y} s={15}>{t}</Label></g>)}
    <defs><Verlauf id="lu-h" von="#4f8fb0" bis="#dfe9e2" /></defs><rect x="312" width="368" height="396" fill="url(#lu-h)" /><path d="M312 396 V350 L372 290 L420 340 L486 226 L540 306 L590 262 L680 352 V396 Z" fill="#7b9aa3" /><path d="M486 226 L464 264 L478 258 L488 272 L500 256 L511 263 Z M590 262 L572 278 L588 275 L598 284 L606 275 Z" fill={P.white} /><path d="M312 396 V372 C400 350 520 384 680 362 V396 Z" fill="#6d8a55" />
    <g transform="translate(0 22)"><Glas x={334} n={24} /></g><g transform="translate(0 256)"><Glas x={334} n={48} /></g>
    <Label x={492} y={48} c={P.white} b s={19}>18 000 ft</Label><Label x={492} y={72} c={P.white} s={15}>ca. 506 hPa</Label><Label x={492} y={94} c={P.white} s={14}>halber Druck,</Label><Label x={492} y={112} c={P.white} s={14}>halb so viel Sauerstoff</Label>
    <Label x={492} y={310} b s={19} c={P.white}>Meereshöhe</Label><Label x={492} y={333} s={15} c={P.white}>1013 hPa</Label><Label x={492} y={355} s={14} c={P.white}>gleiche Mischung</Label>
    <Pfeil from={[404, 250]} to={[404, 140]} c={P.white} w={5} /><Label x={418} y={186} c={P.white} b s={15}>Druck sinkt</Label>
    <Leiste y={396} h={44}>Dazu kommt Wasserdampf mit 0 bis 4 %. Er ist der Träger des Wetters.</Leiste>
  </Bild>
)

const Schwaden = ({ y, w = 210, o = 0.8 }: { y: number; w?: number; o?: number }) => <g fill={P.white} opacity={o}><path d={[[0.3, 0.27, 9], [0.62, 0.36, 11], [0.45, 0.42, 7], [0.8, 0.2, 7], [0.16, 0.15, 6]].map(([m, l, h], i) => { const x = w * m, a = w * l, b = y + [6, 9, 16, 2, 14][i]; return `M${x - a} ${b} a${a} ${h} 0 1 0 ${2 * a} 0 a${a} ${h} 0 1 0 ${-2 * a} 0` }).join(' ')} /></g>
const nebel = (
  <Bild title="Strahlungsnebel, Advektionsnebel und Verdunstungsnebel" h={430}>
    <defs><Verlauf id="ne-n" von="#16283f" bis="#4d6a84" /><Verlauf id="ne-t" von="#a9c8d2" bis="#e6ddc6" /><Verlauf id="ne-m" von="#8fb3c2" bis="#f3d3b0" /></defs>
    {[0, 1, 2].map(i => <clipPath key={i} id={`ne-${i}`}><rect width="222" height="278" /></clipPath>)}
    <g transform="translate(0 0)" clipPath="url(#ne-0)"><rect width="222" height="278" fill="url(#ne-n)" />{[[20, 30], [60, 62], [96, 22], [130, 74], [44, 104], [150, 116], [110, 96]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.7" fill={P.white} />)}<path d="M176 26 a24 24 0 1 0 18 40 a19 19 0 1 1 -18 -40 Z" fill="#f6e7b8" />
      <path d="M0 278 V168 C36 176 50 238 110 240 C170 238 186 180 222 164 V278 Z" fill="#2f4a3c" /><path d="M92 240 V222 L106 212 L120 222 V240 Z" fill="#c9a58a" /><rect x="102" y="226" width="8" height="8" fill="#ffd44f" />
      {[60, 110, 160].map(x => <Pfeil key={x} from={[x, 200]} to={[x, 142]} c="#ff9d7a" w={4} />)}<Label x={110} y={134} a="middle" c="#ffc0a8" s={14}>Wärme strahlt ab</Label><g transform="translate(20 0)"><Schwaden y={226} w={174} /><Schwaden y={210} w={164} o={0.5} /></g></g>
    <g transform="translate(229 0)" clipPath="url(#ne-1)"><rect width="222" height="278" fill="url(#ne-t)" /><path d="M0 278 V228 H92 L110 278 Z" fill="#3f8299" /><path d="M84 278 C92 236 110 226 222 222 V278 Z" fill="#b8c7cd" /><path d="M84 278 C92 236 110 226 222 222" stroke={P.white} strokeWidth="4" fill="none" />
      <Pfeil from={[14, 82]} to={[128, 82]} c={P.red} w={6} /><Pfeil from={[14, 118]} to={[128, 118]} c={P.red} w={6} /><Label x={14} y={64} c={P.redDark} b s={15}>feuchtwarme Luft</Label>
      <g transform="translate(72 0)"><Schwaden y={204} w={160} /><Schwaden y={180} w={160} o={0.75} /><Schwaden y={156} w={160} o={0.45} /></g><Label x={214} y={262} a="end" c={P.blue} b s={15}>kalter Boden</Label></g>
    <g transform="translate(458 0)" clipPath="url(#ne-2)"><rect width="222" height="278" fill="url(#ne-m)" /><path d="M0 208 V170 L40 138 L86 176 L140 120 L190 168 L222 146 V208 Z" fill="#7e9aa0" />{[[14, 208], [34, 210], [196, 208], [212, 212]].map(([x, y]) => <Baum key={x} x={x} y={y} s={1.2} c="#3f5f4a" />)}<rect y="206" width="222" height="72" fill="#3f8299" /><path d="M20 236 h40 M90 252 h50 M30 268 h50" stroke="#8fc0c8" strokeWidth="2.5" strokeLinecap="round" />
      <Label x={14} y={64} c={P.blue} b s={15}>kalte Luft</Label>{[50, 100, 150].map(x => <path key={x} d={`M${x} 206 q-14 -18 0 -34 t0 -34`} stroke={P.white} strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.9" />)}<Schwaden y={196} /><Schwaden y={176} o={0.55} /><Label x={208} y={262} a="end" c={P.white} b s={15}>warmes Wasser</Label></g>
    {([[0, 'Strahlungsnebel', 'Klare Nacht, wenig Wind:', 'Der Boden kühlt aus.'], [229, 'Advektionsnebel', 'Feuchtwarme Luft zieht', 'über kalten Boden.'], [458, 'Verdunstungsnebel', 'Wasser verdunstet in', 'kalte Luft darüber.']] as const).map(([x, t, a, b]) => <g key={t}><Label x={x + 14} y={308} b>{t}</Label><Label x={x + 14} y={334} s={14}>{a}</Label><Label x={x + 14} y={353} s={14}>{b}</Label></g>)}
    <Leiste y={384} h={46}>Nebel heißt: Sicht unter 1 km.</Leiste>
  </Bild>
)

const Klein = ({ x, y, rot, c = P.red }: { x: number; y: number; rot: number; c?: string }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(0.85)`}><path d="M0 -26 C6 -24 8 -10 8 0 C8 10 4 16 3 22 L1 52 H-1 L-3 22 C-4 16 -8 10 -8 0 C-8 -10 -6 -24 0 -26 Z M-8 44 H8 V48 H-8 Z" fill={c} stroke={P.white} strokeWidth="1.5" /><path d="M-28 -28 L28 28 M28 -28 L-28 28" stroke={K} strokeWidth="3.5" /></g>
const vfr = (
  <Bild title="VFR-Mindestwerte in Luftraum E und Ausweichregeln" h={510}>
    <defs><Verlauf id="vf-h" von="#7fb2c8" bis="#e9e4cf" /></defs><rect width="680" height="282" fill="url(#vf-h)" /><path d="M0 282 V246 C140 226 260 262 400 244 C520 230 600 256 680 240 V282 Z" fill="#8fab94" />
    <Wolke x={296} y={54} s={1.25} /><Wolke x={584} y={196} s={1.25} /><Wolke x={236} y={250} s={0.9} />
    <HeliSeite x={296} y={166} s={0.48} />
    <Pfeil from={[296, 130]} to={[296, 82]} c={P.blue} w={4} both /><Label x={308} y={112} c={P.blue} b s={15}>1000 ft</Label><Pfeil from={[256, 200]} to={[256, 226]} c={P.blue} w={4} both /><Label x={270} y={219} c={P.blue} b s={15}>1000 ft</Label>
    <Pfeil from={[356, 172]} to={[478, 172]} c={P.red} w={4} both /><Label x={418} y={162} a="middle" c={P.redDark} b s={15}>1500 m</Label>
    <rect x="452" y="16" width="212" height="86" fill={P.paper} /><rect x="452" y="16" width="5" height="86" fill={K} /><Label x={468} y={39} b s={15}>Flugsicht in Luftraum E</Label><Label x={468} y={64} s={15}>unter 10 000 ft: <tspan fontWeight="700">5 km</tspan></Label><Label x={468} y={88} s={15}>ab 10 000 ft: <tspan fontWeight="700">8 km</tspan></Label>
    <Label x={16} y={28} c={P.white} b s={19}>Abstand zu Wolken</Label>
    {([[8, 'Frontal', 'beide nach rechts'], [234, 'Kreuzend', 'rechts hat Vorrang'], [460, 'Überholen', 'rechts vorbei']] as const).map(([x, t, u]) => <g key={t}><rect x={x} y="290" width="212" height="212" rx="8" fill="#a9b97f" /><rect x={x} y="454" width="212" height="48" fill={P.paper} /><Label x={x + 106} y={474} a="middle" b s={15}>{t}</Label><Label x={x + 106} y={493} a="middle" s={14}>{u}</Label></g>)}
    <Klein x={98} y={408} rot={0} /><Klein x={130} y={332} rot={180} c={P.blue} />
    <path d="M118 392 C148 384 164 366 168 344" fill="none" stroke={P.white} strokeWidth="4" strokeDasharray="7 5" /><Pfeil from={[167, 350]} to={[168, 330]} c={P.white} w={4} /><path d="M110 348 C80 356 64 374 60 396" fill="none" stroke={P.white} strokeWidth="4" strokeDasharray="7 5" /><Pfeil from={[61, 390]} to={[60, 410]} c={P.white} w={4} />
    <Klein x={306} y={410} rot={0} /><Klein x={398} y={334} rot={270} c={P.blue} /><Pfeil from={[372, 334]} to={[262, 334]} c={P.white} w={4} /><path d="M326 396 C350 388 416 390 424 372" fill="none" stroke={P.white} strokeWidth="4" strokeDasharray="7 5" /><Pfeil from={[423, 376]} to={[428, 352]} c={P.white} w={4} />
    <Klein x={566} y={330} rot={0} c={P.blue} /><Klein x={566} y={410} rot={0} /><path d="M590 396 C622 384 626 356 624 330" fill="none" stroke={P.white} strokeWidth="4" strokeDasharray="7 5" /><Pfeil from={[624, 336]} to={[624, 304]} c={P.white} w={4} />
    <Label x={244} y={310} s={13}>Rot weicht aus</Label><Label x={470} y={446} s={13}>Rot überholt</Label>
  </Bild>
)

const sprit = (
  <Bild title="Aufbau der Kraftstoffmenge und Endreserve" h={450}>
    <path d="M44 66 H250 Q262 66 262 78 V372 Q262 388 246 388 H48 Q32 388 32 372 V78 Q32 66 44 66 Z" fill={P.white} stroke={K} strokeWidth="5" /><path d="M118 66 V46 H176 V66 M110 46 H184" stroke={K} strokeWidth="6" fill="none" /><clipPath id="sp-t"><path d="M44 69 H250 Q259 69 259 78 V372 Q259 385 246 385 H48 Q35 385 35 372 V78 Q35 69 44 69 Z" /></clipPath>
    <g clipPath="url(#sp-t)">{([[104, 28, '#d9dfe0', 'Rollen', K], [132, 118, P.blue, 'Reisekraftstoff', P.white], [250, 32, '#6fa9c4', 'Unvorhergesehenes', K], [282, 42, P.ochre, 'Ausweichplatz', P.white], [324, 62, P.red, 'Endreserve', P.white]] as const).map(([y, h, c, t, f]) => <g key={t}><rect x="32" y={y} width="232" height={h} fill={c} /><Label x={148} y={y + h / 2 + 5} a="middle" c={f} b s={15}>{t}</Label></g>)}<path d="M32 104 q29 -8 58 0 t58 0 t58 0 t58 0 V110 H32 Z" fill="#d9dfe0" /><path d="M46 76 V380" stroke={P.white} strokeWidth="6" opacity="0.35" /></g>
    <Label x={290} y={42} b s={19}>So wird gerechnet</Label><Label x={290} y={72} s={16}>Flugzeit = Distanz / Groundspeed</Label><Label x={290} y={96} s={16}>Kraftstoff = Zeit × Verbrauch + Reserven</Label>
    <g><rect x="290" y="122" width="374" height="80" fill={P.white} /><rect x="290" y="122" width="5" height="80" fill={P.blue} /><Label x={306} y={146} s={14} c={P.soft}>Beispiel: 90 NM, 120 kt, 180 l/h</Label><Label x={306} y={170} s={15}>90 / 120 = 0,75 h = 45 min</Label><Label x={306} y={192} s={15}>0,75 h × 180 l/h = <tspan fontWeight="700">135 l</tspan> Reisekraftstoff</Label></g>
    <Label x={290} y={240} c={P.red} b s={19}>Endreserve (CAT)</Label><Linie d="M264 355 H276 V234 H284" c={P.red} w={2} />
    {([['20 min', 'VFR am Tag', 'mit Landmarken'], ['30 min', 'VFR sonst', 'oder nachts'], ['30 min', 'IFR', 'in 1500 ft Höhe']] as const).map(([m, t, u], i) => <g key={t}><rect x={290 + i * 128} y="258" width="118" height="128" fill={P.white} /><circle cx={349 + i * 128} cy="294" r="25" fill={P.paper} stroke={K} strokeWidth="2.5" /><path d={i ? `M${349 + i * 128} 294 V271 A23 23 0 0 1 ${349 + i * 128} 317 Z` : 'M349 294 V271 A23 23 0 0 1 368.900 305.500 Z'} fill={P.red} /><Label x={349 + i * 128} y={340} a="middle" b>{m}</Label><Label x={349 + i * 128} y={359} a="middle" s={13}>{t}</Label><Label x={349 + i * 128} y={376} a="middle" s={11.5}>{u}</Label></g>)}
    <Leiste y={406} h={44}>Zur Planung gehören NOTAM, METAR, TAF, SIGMET und Wetterkarten.</Leiste>
  </Bild>
)

/* O₂-Teildruck = 0,2095 × ISA-Druck: 212, 146, 106 hPa. */
const HY = (ft: number) => 372 - ft * 0.0172
const hypoxie = (
  <Bild title="Sauerstoffpartialdruck und Hypoxie mit der Höhe" h={450}>
    <defs><Verlauf id="hy-h" von="#2f5f80" bis="#dfe6d8" /></defs><rect width="680" height="392" fill="url(#hy-h)" /><rect width="680" height={HY(10000)} fill={P.red} opacity="0.22" />
    <path d="M0 392 V330 L60 276 L104 318 L176 150 L226 226 L262 186 L340 330 L400 296 L470 372 H680 V392 Z" fill="#6f8f98" /><path d="M176 150 L146 219 L164 208 L178 226 L194 206 L212 206 Z M262 186 L244 206 L258 204 L268 214 L281 212 Z" fill={P.white} /><path d="M0 392 V366 C180 344 380 384 680 372 V392 Z" fill="#6d8a55" />
    <Linie d={`M0 ${HY(10000)} H680`} c={P.white} w={3} dash="10 7" /><Label x={16} y={HY(10000) - 10} c={P.white} b>10 000 ft</Label><Label x={16} y={HY(10000) + 22} c={P.white} s={14}>nachts früher</Label>
    <HeliSeite x={330} y={HY(11300)} s={0.42} />
    <Label x={16} y={32} c={P.white} b s={19}>Hypoxie, oft unbemerkt</Label><Label x={16} y={58} c={P.white} s={15}>Euphorie, nachlassendes Urteil</Label>
    <Label x={664} y={28} a="end" c={P.white} b s={15}>Sauerstoff-Teildruck</Label>
    {([[18000, 106, '50 %'], [10000, 146, '69 %'], [0, 212, '100 %']] as const).map(([ft, p, t]) => { const y = ft ? HY(ft) + (ft === 10000 ? 12 : -8) : 320; return <g key={ft}><rect x="478" y={y} width="186" height="26" rx="4" fill={K} opacity="0.75" /><rect x="478" y={y} width={186 * p / 212} height="26" rx="4" fill={ft ? (ft > 10000 ? P.red : P.ochre) : P.blue} /><Label x={488} y={y + 18} c={P.white} b s={14}>{p} hPa</Label><Label x={656} y={y + 18} a="end" c={P.white} b s={14}>{t}</Label><Label x={478} y={y + 42} s={13} c={ft ? P.white : K}>{ft ? `${ft / 1000} 000 ft` : 'Meereshöhe'}</Label></g> })}
    <rect y="392" width="680" height="58" fill={K} /><Label x={16} y={416} c={P.white} b s={14}>Kohlenmonoxid</Label><Label x={16} y={436} c="#c3ced5" s={13}>bindet stärker als O₂</Label><Label x={214} y={416} c={P.white} b s={14}>Nach Gerätetauchen</Label><Label x={214} y={436} c="#c3ced5" s={13}>12 h, mit Dekompression 24 h</Label><Label x={450} y={416} c={P.white} b s={14}>Desorientierung</Label><Label x={450} y={436} c="#c3ced5" s={13}>den Instrumenten trauen</Label>
  </Bild>
)

const tem = (
  <Bild title="Threat and Error Management und gefährliche Einstellungen" h={500}>
    <defs><Verlauf id="te-1" von="#53697b" bis="#b9c4c4" /><Verlauf id="te-3" von="#b9c9c4" bis="#f1d9c6" /></defs>
    {[0, 1, 2].map(i => <clipPath key={i} id={`te-c${i}`}><rect width="206" height="150" /></clipPath>)}
    <g transform="translate(12 12)" clipPath="url(#te-c0)"><rect width="206" height="150" fill="url(#te-1)" /><Wolke x={118} y={48} s={1.3} c="#8796a1" u="#66757f" /><path d="M118 74 L100 106 H114 L104 138 L138 96 H122 L134 74 Z" fill="#ffd44f" /><path d="M60 84 l-8 24 M80 82 l-8 24 M160 82 l-8 24 M178 80 l-8 24" stroke="#dbe7e6" strokeWidth="2.5" /><HeliSeite x={50} y={118} s={0.22} /></g>
    <g transform="translate(237 12)" clipPath="url(#te-c1)"><rect width="206" height="150" fill="#2b3946" /><rect x="16" y="24" width="174" height="102" rx="8" fill={K} stroke="#4a5965" strokeWidth="3" /><rect x="30" y="38" width="146" height="42" fill="#10181f" /><text x="103" y="69" textAnchor="middle" fontSize="28" fontWeight="700" fill="#ff9d3d">118,250</text><circle cx="42" cy="102" r="13" fill="#66757f" /><circle cx="164" cy="102" r="13" fill="#66757f" /><Label x={103} y={106} a="middle" c="#c3ced5" s={12}>Soll 118,525</Label></g>
    <g transform="translate(462 12)" clipPath="url(#te-c2)"><rect width="206" height="150" fill="url(#te-3)" /><path d="M0 150 V130 C60 118 150 136 206 120 V150 Z" fill="#6d8a55" />{[[24, 140, 1.500], [52, 144, 1.200], [150, 138, 1.700], [182, 142, 1.400]].map(([x, y, s]) => <Baum key={x} x={x} y={y} s={s} />)}<g transform="rotate(16 98 72)"><HeliSeite x={98} y={66} s={0.38} /></g></g>
    {([[12, 'Threat', 'Gefahr von außen', 'erkennen', P.blue], [237, 'Error', 'eigener Fehler', 'managen', P.ochre], [462, 'Undesired State', 'unerwünschter Zustand', 'vermeiden, beenden', P.red]] as const).map(([x, t, u, v, c], i) => <g key={t}><rect x={x} y="162" width="206" height="92" fill={P.white} /><rect x={x} y="162" width="206" height="5" fill={c} /><Label x={x + 14} y={190} c={c} b s={18}>{t}</Label><Label x={x + 14} y={212} s={14}>{u}</Label><Label x={x + 14} y={238} b s={16}>{v}</Label>{i < 2 && <Pfeil from={[x + 200, 100]} to={[x + 232, 100]} c={P.red} w={7} />}</g>)}
    <Label x={16} y={290} b s={19}>Gefährliche Einstellungen</Label><Label x={664} y={290} a="end" s={14} c={P.soft}>und der Gegengedanke</Label>
    {([['Anti-Autorität', 'Regeln haben meist einen guten Grund.'], ['Impulsivität', 'Nicht so schnell. Erst denken.'], ['Unverwundbarkeit', 'Es kann auch mir passieren.'], ['Macho', 'Risiko eingehen ist töricht.'], ['Resignation', 'Ich bin nicht hilflos, ich kann etwas tun.']] as const).map(([t, u], i) => <g key={t}><rect x="12" y={304 + i * 29} width="656" height="26" fill={i % 2 ? P.paper : P.white} /><circle cx="27" cy={317 + i * 29} r="5" fill={P.red} /><Label x={42} y={322 + i * 29} b s={15}>{t}</Label><Label x={250} y={322 + i * 29} s={15}>{u}</Label></g>)}
    <Leiste y={458} h={42}>Get-home-itis: am Plan festhalten, obwohl die Lage dagegen spricht.</Leiste>
  </Bild>
)

const Ausweis = ({ x, t, alter, c }: { x: number; t: string; alter: string; c: string }) => (
  <g transform={`translate(${x} 252)`}><rect x="4" y="5" width="316" height="138" rx="12" fill={K} opacity="0.18" /><rect width="316" height="138" rx="12" fill={P.white} stroke={K} strokeWidth="2.5" /><path d="M0 34 V12 Q0 0 12 0 H304 Q316 0 316 12 V34 Z" fill={c} /><Label x={14} y={24} c={P.white} b>{t}</Label><Label x={302} y={23} a="end" c={P.white} s={13}>Part-FCL</Label>
    <rect x="14" y="48" width="66" height="76" fill="#dbe7e6" /><circle cx="47" cy="76" r="14" fill="#c9a58a" /><path d="M22 124 C22 100 34 94 47 94 C60 94 72 100 72 124 Z" fill={c} /><path d="M32 72 C32 56 62 56 62 72 L58 68 H36 Z" fill={K} />
    <Label x={94} y={66} s={14}>Mindestalter</Label><Label x={302} y={66} a="end" b s={18}>{alter}</Label><Label x={94} y={92} s={14}>Medical</Label><Label x={302} y={92} a="end" b s={15}>Klasse 1</Label><Label x={94} y={118} s={14}>Type Rating</Label><Label x={302} y={118} a="end" b s={15}>je Muster</Label></g>
)
const lizenz = (
  <Bild title="Rechtsgrundlagen: ICAO, EU-Verordnungen und Lizenzen" h={440}>
    <g transform="translate(78 78)"><circle r="54" fill="#6fa9c4" stroke={K} strokeWidth="3" /><path d="M-54 0 H54 M0 -54 V54 M-46 -28 Q0 -14 46 -28 M-46 28 Q0 14 46 28 M0 -54 C-34 -30 -34 30 0 54 M0 -54 C34 -30 34 30 0 54" fill="none" stroke={P.white} strokeWidth="2" /></g>
    <Label x={12} y={160} b s={16}>ICAO weltweit</Label><Label x={12} y={181} s={14}>Chicago 1944</Label><Label x={12} y={200} s={14}>Annexes: Standards</Label><Label x={12} y={218} s={14}>und Empfehlungen</Label>
    <Pfeil from={[146, 78]} to={[204, 78]} c={P.ochre} w={7} />
    {([[216, 'VO (EU) 1178/2011', 'Lizenzen', 'Part-FCL', 'Part-MED', P.blue], [450, 'VO (EU) 923/2012', 'Luftverkehrsregeln', 'SERA', '', P.red]] as const).map(([x, t, u, v, w, c]) => <g key={t} transform={`translate(${x} 14)`}><path d="M10 10 H214 V206 H10 Z" fill={K} opacity="0.2" /><path d="M0 0 H206 V198 H0 Z" fill={c} /><path d="M0 0 H16 V198 H0 Z" fill={K} opacity="0.35" /><path d="M206 4 L212 10 V204 H8 L2 198" fill={P.white} stroke={K} strokeWidth="1.5" /><path d="M0 0 H206 V198 H0 Z" fill={c} /><path d="M0 0 H16 V198 H0 Z" fill={K} opacity="0.35" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -4.500 L1.300 -1.400 L4.500 -1.400 L2 0.600 L2.900 3.800 L0 1.900 L-2.900 3.800 L-2 0.600 L-4.500 -1.400 L-1.300 -1.400 Z" fill="#ffd44f" transform={`translate(${111 + 25 * Math.sin(i * Math.PI / 6)} ${42 - 25 * Math.cos(i * Math.PI / 6)})`} />)}<Label x={111} y={96} a="middle" c={P.white} b s={16}>{t}</Label><Label x={111} y={118} a="middle" c={P.white} s={15}>{u}</Label><path d="M40 132 H182" stroke={P.white} strokeWidth="1.5" /><Label x={111} y={156} a="middle" c={P.white} b s={16}>{v}</Label><Label x={111} y={178} a="middle" c={P.white} b s={16}>{w}</Label></g>)}
    <Pfeil from={[320, 218]} to={[320, 248]} c={P.ochre} w={7} />
    <Ausweis x={14} t="CPL(H)" alter="18" c={P.blue} /><Ausweis x={348} t="ATPL(H)" alter="21" c={K} />
    <Leiste y={404} h={36}>CPL: gewerblich fliegen. ATPL: höchste Berufslizenz.</Leiste>
  </Bild>
)

const funk = (
  <Bild title="Rangfolge der Meldungen und Grundbegriffe im Sprechfunk" h={490}>
    <Label x={16} y={32} b s={19}>Rangfolge der Meldungen</Label>
    {([['Notmeldung', 'MAYDAY', P.red], ['Dringlichkeit', 'PAN PAN', P.ochre], ['Peilfunk', '', P.blue], ['Flugsicherheit', '', '#4f86a3'], ['Wetter', '', '#7a9aa8'], ['Flugbetrieb', '', '#9aabb0']] as const).map(([t, s, c], i) => <g key={t}><path d={`M16 ${46 + i * 39} H${372 - i * 26} L${386 - i * 26} ${63 + i * 39} L${372 - i * 26} ${80 + i * 39} H16 Z`} fill={c} /><circle cx="36" cy={63 + i * 39} r="12" fill={P.white} /><Label x={36} y={68 + i * 39} a="middle" b s={15}>{i + 1}</Label><Label x={58} y={69 + i * 39} c={i > 4 ? K : P.white} b s={16}>{t}</Label>{s && <Label x={358 - i * 26} y={69 + i * 39} a="end" c={P.white} b s={17}>{s}</Label>}</g>)}
    {/* Funkgerät */}
    <rect x="412" y="20" width="252" height="144" rx="10" fill={K} /><rect x="412" y="20" width="252" height="144" rx="10" fill="none" stroke="#4a5965" strokeWidth="3" /><rect x="428" y="36" width="220" height="60" rx="4" fill="#10181f" /><Label x={438} y={54} c="#8fa3b3" s={12}>ACTIVE</Label><Label x={552} y={54} c="#8fa3b3" s={12}>STANDBY</Label><Label x={436} y={84} c="#ff9d3d" b s={23}>121,500</Label><Label x={550} y={84} c="#ffcf9d" b s={23}>118,525</Label>
    {[450, 626].map(x => <g key={x}><circle cx={x} cy="130" r="20" fill="#66757f" /><circle cx={x} cy="130" r="13" fill="#8f9ca6" /><path d={`M${x} 118 V126`} stroke={K} strokeWidth="3" /></g>)}<rect x="494" y="118" width="88" height="24" rx="5" fill="#4a5965" /><Label x={538} y={135} a="middle" c={P.white} b s={13}>⇄</Label>
    <Label x={412} y={186} s={13} c={P.soft}>121,500 MHz: Notfrequenz</Label>
    <Label x={412} y={214} b s={15}>Verständlichkeit</Label>{[1, 2, 3, 4, 5].map(i => <g key={i}><rect x={412 + (i - 1) * 36} y={266 - i * 8} width="28" height={i * 8} fill={i < 3 ? P.red : i < 5 ? P.ochre : '#5b9a5f'} /><Label x={426 + (i - 1) * 36} y={284} a="middle" b s={14}>{i}</Label></g>)}<Label x={598} y={244} s={13}>1 unver-</Label><Label x={598} y={260} s={13}>ständlich</Label><Label x={598} y={284} s={13}>5 sehr gut</Label>
    {([['ROGER', 'Meldung erhalten,', 'keine Zustimmung'], ['WILCO', 'Verstanden,', 'werde es befolgen'], ['AFFIRM', 'Ja', '']] as const).map(([t, a, b], i) => <g key={t} transform={`translate(${16 + i * 220} 302)`}><path d="M8 0 H200 Q208 0 208 8 V70 Q208 78 200 78 H44 L26 96 V78 H8 Q0 78 0 70 V8 Q0 0 8 0 Z" fill={P.white} stroke={P.blue} strokeWidth="2.5" /><Label x={14} y={26} c={P.blue} b s={18}>{t}</Label><Label x={14} y={47} s={14}>{a}</Label><Label x={14} y={66} s={14}>{b}</Label></g>)}
    <rect y="414" width="680" height="76" fill={K} /><Label x={340} y={443} a="middle" c={P.white} b s={16}>Immer zurücklesen</Label><Label x={340} y={470} a="middle" c={P.white} s={15}>Freigaben · Piste · QNH · Transpondercode · Frequenz</Label>
  </Bild>
)

export const wissenBilder: Record<string, ReactNode> = { luft, nebel, vfr, sprit, hypoxie, tem, lizenz, funk }
