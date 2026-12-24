import { Bild, HeliSeite, Label, Leiste, Linie, P, Pfeil } from './illustrations-basis'
import { PlatzBild } from './illustrations-platz'
import { fields } from './pattern/fields'

interface Skala { step: number; mid: number; c: string; name: string; digits?: number }

/** Zwei Lineale im selben Maßstab: Was übereinander steht, ist gleich viel. factor = untere Einheit je obere. */
function Lineal({ title, top, bottom, max, factor, rule }: { title: string; top: Skala; bottom: Skala; max: number; factor: number; rule: [string, string] }) {
  const x0 = 60, w = 560
  const x = (v: number) => x0 + v / max * w
  const marks = (s: Skala, k: number) => Array.from({ length: Math.floor(max / k / s.mid + 1e-9) + 1 }, (_, i) => i * s.mid)
  const text = (v: number, s: Skala) => v.toLocaleString('de-AT', { maximumFractionDigits: s.digits ?? 0 })
  const row = (s: Skala, k: number, y: number, up: boolean) => (
    <g>
      <rect x={x0 - 24} y={up ? y - 62 : y} width={w + 48} height="62" fill={s.c} opacity="0.14" />
      {marks(s, k).map(v => {
        const big = Math.abs(v / s.step - Math.round(v / s.step)) < 1e-9
        return <g key={v}><line x1={x(v * k)} x2={x(v * k)} y1={y} y2={y + (up ? -1 : 1) * (big ? 20 : 11)} stroke={s.c} strokeWidth={big ? 3 : 1.5} />
          {big && <Label x={x(v * k)} y={up ? y - 30 : y + 40} a="middle" b s={16}>{text(v, s)}</Label>}</g>
      })}
      <Label x={x0 - 24} y={up ? y - 72 : y + 84} c={s.c} b>{s.name}</Label>
    </g>
  )
  return (
    <Bild title={title} h={400}>
      <HeliSeite x={572} y={48} s={0.42} />
      {row(top, 1, 172, true)}
      <Linie d={`M${x0 - 24} 172 H${x0 + w + 24}`} c={P.ink} w={2.5} />
      {row(bottom, 1 / factor, 172, false)}
      <rect x="36" y="286" width="608" height="76" rx="10" fill="#fffaf0" stroke={P.ink} strokeWidth="1.5" />
      <Label x={56} y={317} s={17} b>{rule[0]}</Label>
      <Label x={56} y={346} s={17} b>{rule[1]}</Label>
    </Bild>
  )
}

/** Strecke in einer Minute, 200 px je NM. */
const flugzeit = (
  <Bild title="Strecke pro Minute bei verschiedenen Geschwindigkeiten über Grund" h={400}>
    {[0, 1, 2].map(n => <g key={n}><line x1={150 + n * 200} x2={150 + n * 200} y1="44" y2="290" stroke={P.ink} strokeWidth="1.5" strokeDasharray="3 6" /><Label x={150 + n * 200} y={34} a="middle" b s={16}>{n} NM</Label></g>)}
    {[[60, P.blue], [90, P.ochre], [120, P.red]].map(([kt, c], i) => {
      const y = 92 + i * 80, end = 150 + (kt as number) / 60 * 200
      return <g key={kt}><Label x={24} y={y + 6} b>{kt} kt</Label><Pfeil from={[150, y]} to={[end, y]} c={c as string} w={7} />
        <HeliSeite x={end + 26} y={y - 14} s={0.3} /></g>
    })}
    <rect x="36" y="304" width="608" height="76" rx="10" fill="#fffaf0" stroke={P.ink} strokeWidth="1.5" />
    <Label x={56} y={335} s={17} b>Strecke in einer Minute = Knoten ÷ 60</Label>
    <Label x={56} y={364} s={17} b>Minuten = Meilen × 60 ÷ Knoten</Label>
  </Bild>
)

const kasten = (x: number, y: number, w: number, c: string, a: string, b: string) => (
  <g><rect x={x} y={y} width={w} height={b ? 64 : 52} rx="10" fill="#fffaf0" stroke={c} strokeWidth="3" />
    <Label x={x + w / 2} y={y + (b ? 28 : 33)} a="middle" b>{a}</Label><Label x={x + w / 2} y={y + 50} a="middle" s={14}>{b}</Label></g>
)
/** Ablauf nach lowiSteps(), bewusst ohne Geländebild. */
const innsbruck = (
  <Bild title="Ablauf VFR-Anflug Innsbruck" h={420}>
    {kasten(24, 40, 180, P.blue, 'FOXTROT', 'Einflugpunkt')}{kasten(24, 150, 180, P.blue, 'KILO', 'Einflugpunkt')}
    {kasten(250, 40, 150, P.ochre, 'MIKE 3', 'Wegpunkt')}{kasten(250, 150, 150, P.ochre, 'INDIA', 'Wegpunkt')}
    {kasten(456, 95, 204, P.red, 'Warteschleife Süd', '3500 ft MSL')}
    <Pfeil from={[204, 72]} to={[250, 72]} c={P.ink} w={3} /><Pfeil from={[204, 182]} to={[250, 182]} c={P.ink} w={3} />
    <Pfeil from={[400, 72]} to={[456, 115]} c={P.ink} w={3} /><Pfeil from={[400, 182]} to={[456, 140]} c={P.ink} w={3} />
    <Linie d="M24 246 H656" c={P.ink} w={1.5} dash="4 6" />
    <Label x={24} y={276} b c={P.red}>Funkausfall</Label>
    {kasten(24, 292, 180, P.red, '7600', 'Transponder')}{kasten(250, 292, 150, P.red, '3000 ft MSL', 'sinken')}{kasten(456, 292, 204, P.red, 'Südlich des Towers', 'Lichtsignale abwarten')}
    <Pfeil from={[204, 324]} to={[250, 324]} c={P.ink} w={3} /><Pfeil from={[400, 324]} to={[456, 324]} c={P.ink} w={3} />
    <Leiste y={386}>Funkausfall: nach MIKE 3 bzw. INDIA sinken · Ablauf, keine Karte</Leiste>
  </Bild>
)

/** Englisches Blatt links, deutsches rechts, Zahlen bleiben gleich. */
const blatt = (x: number, c: string, head: string, lines: string[]) => (
  <g><rect x={x} y="40" width="260" height="300" rx="8" fill={P.white} stroke={P.ink} strokeWidth="2" /><rect x={x} y="40" width="260" height="46" rx="8" fill={c} />
    <Label x={x + 130} y={70} a="middle" b c={P.white}>{head}</Label>
    {lines.map((l, i) => <Label key={l} x={x + 22} y={126 + i * 46}>{l}</Label>)}</g>
)
const ablauf = (
  <Bild title="Vom englischen Text zur deutschen Übersetzung" h={420}>
    {blatt(24, P.blue, 'ENGLISH', ['RWY 05/23 closed', 'due to ice and snow.', 'ACFT stands 31 and 32', 'closed until 26 APR.'])}
    {blatt(396, P.red, 'DEUTSCH', ['Piste 05/23 wegen', 'Eis und Schnee gesperrt.', 'Abstellplätze 31 und 32', 'bis 26. April gesperrt.'])}
    <Pfeil from={[300, 190]} to={[380, 190]} w={8} />
    <Leiste y={376} h={44}>Zahlen, Zeiten und Richtungen unverändert, Abkürzungen übersetzen</Leiste>
  </Bild>
)
/** Zwei Spalten: englisch links, deutsch rechts. */
const paare = (title: string, rows: [string, string][]) => (
  <Bild title={title} h={60 + rows.length * 62}>
    {rows.map(([e, d], i) => <g key={e}>
      {kasten(24, 30 + i * 62, 210, P.blue, e, '')}{kasten(330, 30 + i * 62, 326, P.red, d, '')}
      <Pfeil from={[240, 62 + i * 62]} to={[324, 62 + i * 62]} w={3} />
    </g>)}
  </Bild>
)

const loan = fields[0]
export const trainerBilder = {
  'rechnen-hoehe': <Lineal title="Fuß und Meter im Vergleich" max={3300} factor={0.3048}
    top={{ step: 1000, mid: 100, c: P.blue, name: 'Fuß' }} bottom={{ step: 200, mid: 50, c: P.red, name: 'Meter' }}
    rule={['Fuß → Meter: × 3, dann ÷ 10', 'Meter → Fuß: × 3, plus 10 Prozent']} />,
  'rechnen-steigrate': <Lineal title="Fuß pro Minute und Meter pro Sekunde im Vergleich" max={2000} factor={0.00508}
    top={{ step: 500, mid: 100, c: P.blue, name: 'Fuß pro Minute' }} bottom={{ step: 2, mid: 1, c: P.red, name: 'Meter pro Sekunde' }}
    rule={['ft/min → m/s: ÷ 200', 'm/s → ft/min: × 200']} />,
  'rechnen-strecke': <Lineal title="Nautische Meilen und Kilometer im Vergleich" max={50} factor={1.852}
    top={{ step: 10, mid: 2, c: P.blue, name: 'Nautische Meilen' }} bottom={{ step: 20, mid: 5, c: P.red, name: 'Kilometer' }}
    rule={['NM → km: verdoppeln, minus 10 Prozent', 'km → NM: halbieren, plus 10 Prozent']} />,
  'rechnen-zeit': flugzeit,
  'platzrunde-schenkel': <PlatzBild f={{ type: 'field', field: loan, wind: { from: 70, kt: 10 }, runway: 9, fly: true }} />,
  'platzrunde-gegenanflug': <PlatzBild f={{ type: 'field', field: loan, wind: { from: 70, kt: 10 }, runway: 9, leg: 'Gegenanflug', fly: true }} />,
  'platzrunde-einflug': <PlatzBild f={{ type: 'field', field: fields.find(f => f.icao === 'LOLH')!, wind: { from: 70, kt: 10 }, runway: 8, entry: 'join' }} />,
  'platzrunde-gegenseite': <PlatzBild f={{ type: 'field', field: fields.find(f => f.icao === 'LOLH')!, wind: { from: 70, kt: 10 }, runway: 8, entry: 'opposite' }} />,
  'platzrunde-winkel': <PlatzBild f={{ type: 'approach', distance: 300, height: 174, angle: 10 }} />,
  'platzrunde-innsbruck': innsbruck,
  'ue-ablauf': ablauf,
  'ue-woerter': paare('Wörter mit fester Übersetzung', [['shall', 'muss'], ['should', 'sollte'], ['air traffic', 'Flugverkehr'], ['aircraft', 'Luftfahrzeug']]),
  'ue-kurz': paare('Häufige Abkürzungen', [['RWY · TWY', 'Piste · Rollbahn'], ['THR', 'Schwelle'], ['ACFT', 'Luftfahrzeug'], ['UFN', 'bis auf weiteres'], ['WEF', 'mit Wirkung vom']]),
}
