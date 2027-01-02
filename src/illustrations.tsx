import { funknavBilder } from './illustrations-funknav'
import type { ReactNode } from 'react'
import { halbkreisBilder } from './illustrations-halbkreis'
import { luftBilder } from './illustrations-luft'
import { Bild, HeliSeite, Label, P, Pfeil, polar, RumpfOben, Tafel } from './illustrations-basis'
import { rotorBilder } from './illustrations-rotor'
import { flugBilder } from './illustrations-flug'
import { bordBilder } from './illustrations-bord'
import { wissenBilder } from './illustrations-wissen'
import { Kreuzpeilung, Peilbild } from './views/Peilscheibe'
import { turbine } from './illustrations-turbine'
import { trainerBilder } from './illustrations-trainer'
import { wolkenBilder } from './illustrations-wolken'
import { praxisBilder } from './illustrations-praxis'
import { wetterBilder } from './illustrations-wetter'
import { rechtBilder } from './illustrations-recht'
import { rechtBilder2 } from './illustrations-recht2'
import { systemBilder } from './illustrations-systeme'
import { pplBilder } from './illustrations-ppl'
import { kolbenBilder } from './illustrations-kolben'
import { elektrikBilder } from './illustrations-elektrik'
import { turbinenBilder } from './illustrations-gasturbine'
import { zellenBilder } from './illustrations-zelle'
import { luftrecht2Bilder } from './illustrations-luftrecht2'
import { mensch2Bilder } from './illustrations-mensch2'
import { met2Bilder } from './illustrations-met2'
import { instr2Bilder } from './illustrations-instr2'
import { aero2Bilder } from './illustrations-aero2'
import { funkbetriebBilder } from './illustrations-funkbetrieb'
import { mbBilder } from './illustrations-cpl-mb'
import { perfBilder } from './illustrations-cpl-perf'
import { navBilder } from './illustrations-cpl-nav'
import { opsBilder } from './illustrations-cpl-ops'
import { lawBilder } from './illustrations-cpl-law'
import { sysBilder } from './illustrations-cpl-sys'
import { metcBilder } from './illustrations-cpl-met'

/** Höhenmesser: großer Zeiger Hunderter, kleiner Zeiger Tausender. */
function Hoehenmesser({ cx, cy, ft, hpa, c }: { cx: number; cy: number; ft: number; hpa: string; c: string }) {
  const pt = (r: number, deg: number) => { const t = deg * Math.PI / 180; return [cx + r * Math.sin(t), cy - r * Math.cos(t)] }
  return (
    <g>
      <circle cx={cx} cy={cy} r="56" fill={c} /><circle cx={cx} cy={cy} r="50" fill="#141b22" />
      {Array.from({ length: 50 }, (_, i) => { const [a, b] = pt(48, i * 7.2), [d, e] = pt(i % 5 ? 45 : 41, i * 7.2); return <line key={i} x1={a} y1={b} x2={d} y2={e} stroke={P.white} strokeWidth={i % 5 ? 1 : 2.2} /> })}
      {Array.from({ length: 10 }, (_, i) => { const [a, b] = pt(33, i * 36); return <text key={i} x={a} y={b + 4.5} fill={P.white} fontSize="12.5" textAnchor="middle">{i}</text> })}
      <path d="M-4 6 L-5 -14 L0 -25 L5 -14 L4 6 Z" fill={P.white} transform={`translate(${cx} ${cy}) rotate(${ft / 10000 * 360})`} />
      <path d="M-2 9 L-2.2 -34 L0 -43 L2.2 -34 L2 9 Z" fill={P.white} stroke="#141b22" strokeWidth="0.8" transform={`translate(${cx} ${cy}) rotate(${ft % 1000 / 1000 * 360})`} />
      <rect x={cx - 15} y={cy + 8} width="30" height="12" fill={P.white} /><text x={cx} y={cy + 18} fontSize="10.5" fontWeight="700" textAnchor="middle" fill={P.ink}>{hpa}</text>
      <circle cx={cx} cy={cy} r="4.5" fill={c} />
    </g>
  )
}

/* QNH/QFE maßstäblich: 0,08 px je ft, MSL bei y = 330. Flughöhe 3000 ft, Platz 1000 ft,
   QNH 1003 hPa: Die 1013,25-hPa-Fläche liegt 10,25 hPa × 27 ft ≈ 280 ft unter MSL. */
const qnh = (
  <Bild title="Höhenmesseranzeige mit QNH, QFE und Standardeinstellung bei gleicher Flughöhe">
    <defs>
      <linearGradient id="q-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fbccb" /><stop offset="1" stopColor="#f6e3c0" /></linearGradient>
      <linearGradient id="q-meer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f8299" /><stop offset="1" stopColor="#1f4f66" /></linearGradient>
      <clipPath id="q-szene"><rect width="452" height="420" /></clipPath>
    </defs>
    <g clipPath="url(#q-szene)">
      <rect width="452" height="332" fill="url(#q-himmel)" />
      <circle cx="58" cy="214" r="26" fill="#fff3d2" />
      <path d="M0 330 L40 296 L84 312 L150 236 L186 262 L232 184 L262 214 L300 168 L346 226 L388 196 L452 250 V332 H0 Z" fill="#a9bfc2" />
      <path d="M232 184 L218 208 L230 204 L238 214 L246 202 L254 206 Z M300 168 L284 191 L296 189 L304 200 L312 190 L320 193 Z M388 196 L376 206 L388 207 L396 212 L403 209 Z" fill={P.white} />
      <path d="M96 332 L170 282 L214 296 L262 244 L452 236 V332 Z" fill="#7f9f92" />
      <rect y="330" width="452" height="90" fill="url(#q-meer)" />
      <path d="M150 420 C168 380 186 344 214 322 C240 300 246 254 280 250 H452 V420 Z" fill="#6d8a55" />
      <path d="M150 420 C168 380 186 344 214 322 C240 300 246 254 280 250 C262 274 268 306 250 334 C232 362 226 392 222 420 Z" fill="#93a873" />
      <path d="M306 420 C312 372 344 330 452 316 V420 Z" fill="#55724a" />
      <path d="M288 250 H452" stroke="#3b4650" strokeWidth="6" /><path d="M300 250 H452" stroke={P.white} strokeWidth="1.5" strokeDasharray="12 9" />
      <path d="M414 247 V222 H444 V247 Z" fill={P.white} /><path d="M410 222 L429 211 L448 222 Z" fill={P.red} /><path d="M422 247 V232 H436 V247 Z" fill={P.ink} opacity="0.75" />
      <path d="M398 247 V218" stroke={P.ink} strokeWidth="2" /><path d="M398 218 L380 221 V227 L398 229 Z" fill={P.red} /><path d="M392 219 L387 220 V228 L392 228.500 Z" fill={P.white} />
      <path d="M18 344 h26 M70 352 h34 M130 372 h24 M20 398 h30 M88 392 h36" stroke="#8fc0c8" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <path d="M0 330 H214" stroke={P.white} strokeWidth="2" />
      <path d="M34 90 H440" stroke={P.ink} strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round" />
      <HeliSeite x={234} y={61.500} s={0.44} />
      <path d="M0 352.500 H172" stroke="#ffc45c" strokeWidth="2.5" strokeDasharray="9 6" />
      <Pfeil from={[96, 90]} to={[96, 330]} c={P.blue} w={3} both />
      <Pfeil from={[344, 90]} to={[344, 250]} c={P.red} w={3} both />
      <Label x={106} y={186} c={P.blue} b>3000 ft</Label><Label x={106} y={205} s={15}>über MSL</Label>
      <Label x={354} y={146} c={P.red} b>2000 ft</Label><Label x={354} y={165} s={15}>über Platz</Label>
      <Label x={10} y={322} s={15} b>MSL</Label><Label x={10} y={375} c="#ffd27f" s={15} b>1013,25 hPa</Label>
      <Label x={440} y={282} c={P.white} a="end" s={15}>Platz 1000 ft</Label>
    </g>
    {([['QNH', 'Höhe über', 'MSL', 3000, '1003', P.blue], ['QFE', 'Höhe über', 'dem Platz', 2000, '966', P.red], ['Standard', 'Flugfläche', 'FL 33', 3280, '1013', P.ochre]] as const).map(([n, l1, l2, ft, h, c], i) => (
      <g key={n}><Hoehenmesser cx={520} cy={74 + i * 136} ft={ft} hpa={h} c={c} />
        <Label x={584} y={62 + i * 136} c={c} b>{n}</Label><Label x={584} y={83 + i * 136} s={15}>{l1}</Label><Label x={584} y={102 + i * 136} s={15}>{l2}</Label></g>))}
  </Bild>
)

/* Sektor 210° bis 330° relativ zur Nase, Rotor von oben gegen den Uhrzeigersinn (FAA AC 90-95). */
const lte = (
  <Bild title="Verlust der Heckrotorwirkung, Draufsicht" bg="#93a873">
    <path d="M0 0 H250 L196 176 L0 214 Z" fill="#a9b97f" /><path d="M250 0 H470 L430 150 L196 176 Z" fill="#cdb878" /><path d="M470 0 H680 V190 L430 150 Z" fill="#87a06a" />
    <path d="M0 214 L196 176 L250 420 H0 Z" fill="#7f9a66" /><path d="M430 150 L680 190 V420 H490 Z" fill="#b3bf86" />
    <path d="M262 0 L208 172 M284 0 L230 170 M306 0 L252 168 M328 0 L274 166 M350 0 L300 163 M372 0 L326 160 M394 0 L352 158 M416 0 L378 156 M438 0 L404 153" stroke="#b9a262" strokeWidth="2" />
    <path d="M0 214 L196 176 L430 150 L680 190" fill="none" stroke="#efe6cf" strokeWidth="7" />
    <g fill="#5d7a4c">{[[560, 60, 17], [584, 74, 13], [540, 82, 12], [610, 42, 14], [636, 62, 16], [40, 330, 16], [62, 352, 20], [30, 366, 14], [600, 268, 15], [628, 250, 19]].map(([x, y, r]) => <circle key={`${x}`} cx={x} cy={y} r={r} />)}</g>
    <path d={`M340 172 L${polar(340, 172, 205, 210)} A205 205 0 0 1 ${polar(340, 172, 205, 330)} Z`} fill={P.blue} opacity="0.3" />
    <path d={`M${polar(340, 172, 205, 210)} A205 205 0 0 1 ${polar(340, 172, 205, 330)}`} fill="none" stroke={P.blue} strokeWidth="4" />
    <g transform="translate(362 196)" opacity="0.2"><path d="M0 -72 C22 -68 27 -34 26 -4 C25 26 16 46 7 60 L4 178 H-4 L-7 60 C-16 46 -25 26 -26 -4 C-27 -34 -22 -68 0 -72 Z" /><circle r="122" opacity="0.35" /></g>
    <g transform="translate(340 172) rotate(32)" opacity="0.38"><RumpfOben /></g>
    <g transform="translate(340 172)">
      <RumpfOben />
      <circle r="122" fill={P.white} opacity="0.1" /><circle r="122" fill="none" stroke={P.white} strokeWidth="1.5" opacity="0.8" />
      {[20, 140, 260].map(r => <path key={r} d="M-4 0 L-5 -121 H5 L4 0 Z" fill={P.ink} transform={`rotate(${r})`} />)}
      <path d={`M${polar(0, 0, 100, 4)} A100 100 0 0 0 ${polar(0, 0, 100, -50)}`} fill="none" stroke={P.white} strokeWidth="4" /><path d="M0 0 L-15 -7 L-11 0 L-15 7 Z" fill={P.white} transform={`translate(${polar(0, 0, 100, -58)}) rotate(122)`} />
      <circle r="10" fill={P.white} stroke={P.ink} strokeWidth="3" />
      <path d="M4 168 H13" stroke={P.ink} strokeWidth="4" /><path d="M13 146 L17 168 L13 190 L11 168 Z" fill={P.ink} />
    </g>
    {[92, 150, 208].map(y => <Pfeil key={y} from={[14, y]} to={[126, y]} c={P.blue} w={5} />)}
    <g fill="none" stroke={P.blue} strokeWidth="3" strokeLinecap="round"><path d="M352 316 C338 300 318 308 322 322 C325 332 338 330 337 322" /><path d="M352 364 C338 380 318 372 322 358 C325 348 338 350 337 358" /></g>
    <Pfeil from={[362, 340]} to={[424, 340]} c={P.ochre} w={5} />
    <path d="M356 34 A139 139 0 0 1 452 89" fill="none" stroke={P.red} strokeWidth="6" /><path d="M464 105 L440 93 L449 87 L456 77 Z" fill={P.red} />
    <Tafel x={476} y={92} w={192} h={54} c={P.red} t="Nase dreht nach rechts" u="ungewollt und schnell" />
    <Tafel x={436} y={316} w={232} h={54} c={P.ochre} t="Heckrotorschub" u="bricht ein: Wirbelring" />
    <Tafel x={12} y={14} w={168} h={54} c={P.blue} t="Wind von links" u="Sektor 210° bis 330°" />
    <rect y="390" width="680" height="30" fill={P.ink} /><Label x={340} y={410} a="middle" c={P.white} s={15}>Hauptrotor von oben gesehen gegen den Uhrzeigersinn</Label>
  </Bild>
)
export const illustrations: Record<string, ReactNode> = { ...halbkreisBilder, ...funknavBilder, qnh, peilung: <Peilbild qdr={90} variation={5} />, variation: <Peilbild qdr={210} variation={-10} />, kreuzpeilung: Kreuzpeilung, turbine, lte, ...rotorBilder, ...flugBilder, ...bordBilder, ...wissenBilder, ...luftBilder, ...wolkenBilder, ...trainerBilder, ...praxisBilder, ...wetterBilder, ...rechtBilder, ...rechtBilder2, ...systemBilder, ...pplBilder, ...kolbenBilder, ...elektrikBilder, ...turbinenBilder, ...zellenBilder, ...luftrecht2Bilder, ...mensch2Bilder, ...met2Bilder, ...instr2Bilder, ...aero2Bilder, ...funkbetriebBilder, ...mbBilder, ...perfBilder, ...navBilder, ...opsBilder, ...lawBilder, ...sysBilder, ...metcBilder }
