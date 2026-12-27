import { P, polar } from '../illustrations-basis'
import { Cdi, FULL, three } from './nav'

/** Skala eines Kursrings; turn dreht die Rose so, dass `turn` oben steht. */
function Card({ turn, r }: { turn: number; r: number }) {
  return (
    <g transform={`rotate(${-turn})`}>
      {Array.from({ length: 72 }, (_, i) => i * 5).map(a =>
        <path key={a} d={`M${polar(0, 0, r, a)} L${polar(0, 0, r - (a % 10 ? 5 : 10), a)}`} stroke={P.white} strokeWidth={a % 10 ? 1 : 2} />)}
      {Array.from({ length: 12 }, (_, i) => i * 30).map(a =>
        <g key={a} transform={`rotate(${a})`}><text y={-r + 25} textAnchor="middle" fill={P.white} fontSize="14" fontWeight="700">{a % 90 ? a / 10 : 'NESW'[a / 90]}</text></g>)}
    </g>
  )
}

const Gehaeuse = ({ title }: { title: string }) => <>
  <rect x="-100" y="-100" width="200" height="200" rx="22" fill="#2b3440" />
  <circle r="92" fill="#111820" stroke="#6d7a86" strokeWidth="3" />
  <text y="98" textAnchor="middle" fill={P.white} fontSize="9">{title}</text>
</>

/** VOR-Anzeige (CDI) mit Kursring (OBS), Ablagenadel und TO/FROM. */
export function CdiDial({ obs, value }: { obs: number; value: Cdi }) {
  const x = value.needle / FULL * 50
  return (
    <>
      <Gehaeuse title="VOR · CDI" />
      <Card turn={obs} r={88} />
      <circle r="58" fill="#111820" />
      <path d="M0 -92 L-6 -102 H6 Z" fill={P.ochre} />
      {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={i * 10} r="2.5" fill="none" stroke={P.white} />)}
      <circle r="5" fill="none" stroke={P.white} />
      <line x1={x} y1="-46" x2={x} y2="46" stroke={P.ochre} strokeWidth="4" strokeLinecap="round" />
      <rect x="10" y="20" width="36" height="16" rx="3" fill={value.flag === 'OFF' ? P.red : '#2b3440'} />
      <text x="28" y="32" textAnchor="middle" fill={P.white} fontSize="11" fontWeight="700">{value.flag}</text>
      <text x="0" y="-32" textAnchor="middle" fill={P.white} fontSize="12" stroke="#111820" strokeWidth="4" paintOrder="stroke">OBS {three(obs)}</text>
    </>
  )
}

/** Peilanzeige. RBI: feste Skala, Nadel = Seitenpeilung. RMI: Rose dreht mit, Nadelspitze = QDM. */
export function BearingDial({ hdg, rel, rmi, nav }: { hdg: number; rel: number; rmi: boolean; nav: 'VOR' | 'NDB' }) {
  return (
    <>
      <Gehaeuse title={rmi ? `RMI · ${nav}` : 'ADF · RBI (feste Skala)'} />
      <Card turn={rmi ? hdg : 0} r={88} />
      <path d="M0 -92 L-6 -102 H6 Z" fill={P.ochre} />
      <path d="M0 -26 V24 M-18 -2 H18 M-8 20 H8" stroke={P.soft} strokeWidth="5" strokeLinecap="round" />
      <g transform={`rotate(${rel})`}>
        <path d="M0 62 V-58" stroke="#f0b429" strokeWidth="4" />
        <path d="M0 -76 L-9 -54 H9 Z" fill="#f0b429" />
      </g>
      <circle r="4" fill={P.white} />
    </>
  )
}

export const Aircraft = () => <path d="M0 -13 L2.5 -3 L13 2 V5 L2.5 3 L2 10 L6 13 V15 L0 13 L-6 15 V13 L-2 10 L-2.5 3 L-13 5 V2 L-2.5 -3 Z" />

export function StationMark({ nav }: { nav: 'VOR' | 'NDB' }) {
  return nav === 'VOR'
    ? <g><path d="M-11 0 L-5.5 -9.5 H5.5 L11 0 L5.5 9.5 H-5.5 Z" fill={P.paper} stroke={P.blue} strokeWidth="2.5" /><circle r="3" fill={P.blue} /></g>
    : <g fill="none" stroke={P.redDark}><circle r="11" strokeWidth="2" strokeDasharray="2 3" /><circle r="6" strokeWidth="2" /><circle r="2.5" fill={P.redDark} /></g>
}

