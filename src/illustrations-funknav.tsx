import { Bild, Label, Leiste, Linie, P, Pfeil, polar } from './illustrations-basis'
import { Aircraft, BearingDial, CdiDial, StationMark } from './radionav/instruments'
import { at, cdi } from './radionav/nav'

const Lfz = ({ x, y, hdg }: { x: number; y: number; hdg: number }) =>
  <g transform={`translate(${x} ${y}) rotate(${hdg}) scale(1.6)`} fill={P.red} stroke={P.paper} strokeWidth="0.7"><Aircraft /></g>

const radiale = (
  <Bild title="VOR-Radiale sind missweisende Richtungen von der Station">
    <circle cx="340" cy="196" r="140" fill="none" stroke={P.soft} strokeDasharray="3 6" />
    {Array.from({ length: 12 }, (_, i) => i * 30).map(a => {
      const [x, y] = polar(340, 196, 162, a).split(' ').map(Number)
      return <g key={a}><Linie d={`M340 196 L${polar(340, 196, 140, a)}`} c={a === 240 ? P.red : P.soft} w={a === 240 ? 4 : 1.2} />
        <Label x={x} y={y + 5} a="middle" s={14} b={a === 240}>{`R${String(a || 360).padStart(3, '0')}`}</Label></g>
    })}
    <g transform="translate(340 196) scale(1.6)"><StationMark nav="VOR" /></g>
    <Lfz x={252} y={247} hdg={20} />
    <Label x={24} y={300} s={15} b c={P.redDark}>Auf Radial 240,</Label>
    <Label x={24} y={322} s={14}>egal wohin die Nase zeigt</Label>
    <Pfeil from={[40, 90]} to={[40, 34]} /><Label x={52} y={46} s={14} b>MN</Label>
    <Leiste>Radial = Richtung VON der Station, ab missweisend Nord</Leiste>
  </Bild>
)

const anzeige = (
  <Bild title="CDI mit OBS und TO/FROM: Kurs 090 von der Station, Luftfahrzeug nördlich davon">
    <Linie d="M40 250 H300" c={P.red} w={3} dash="9 6" />
    <g transform="translate(70 250)"><StationMark nav="VOR" /></g>
    <Label x={300} y={274} a="end" s={14} b c={P.redDark}>Kurs 090 (OBS)</Label>
    <Lfz x={220} y={190} hdg={90} />
    <Pfeil from={[220, 208]} to={[220, 246]} c={P.ochre} w={3} />
    <Label x={232} y={232} s={14}>Kurs liegt rechts</Label>
    <g transform="translate(500 195) scale(1.45)"><CdiDial obs={90} value={cdi(at(83, 5), 90)} /></g>
    <Label x={40} y={52} b>Nadel = wo der Kurs liegt</Label>
    <Label x={40} y={76} s={14}>1 Punkt = 2°, Vollausschlag = 10°</Label>
    <Leiste>OBS wählt den Kurs, TO/FROM sagt: zur Station oder von ihr weg</Leiste>
  </Bild>
)

const peilung = (
  <Bild title="ADF mit fester Skala und RMI zeigen dieselbe Station">
    <g transform="translate(180 210) scale(1.4)"><BearingDial hdg={60} rel={90} rmi={false} nav="NDB" /></g>
    <g transform="translate(500 210) scale(1.4)"><BearingDial hdg={60} rel={90} rmi nav="NDB" /></g>
    <Label x={180} y={44} a="middle" b>Seitenpeilung 090</Label>
    <Label x={500} y={44} a="middle" b>Nadelspitze: QDM 150</Label>
    <Leiste>Steuerkurs 060 + Seitenpeilung 090 = QDM 150</Leiste>
  </Bild>
)

const anschneiden = (
  <Bild title="Radial anschneiden: mit festem Winkel darauf zu, rechtzeitig eindrehen">
    <Linie d="M90 300 H640" c={P.red} w={3} dash="10 6" />
    <g transform="translate(90 300) scale(1.4)"><StationMark nav="VOR" /></g>
    <Linie d="M180 90 L340 250 Q390 300 460 300 H600" c={P.blue} w={4} />
    <Lfz x={180} y={90} hdg={135} />
    <Lfz x={300} y={210} hdg={135} />
    <Lfz x={570} y={300} hdg={90} />
    <Label x={232} y={88} s={15} b>1. Anschneidekurs</Label>
    <Label x={232} y={110} s={14}>30 bis 45° zum Radial</Label>
    <Label x={376} y={236} s={15} b>2. Eindrehen,</Label>
    <Label x={376} y={258} s={14}>wenn die Nadel wandert</Label>
    <Label x={520} y={338} s={15} b a="middle">3. Kurs halten, Wind vorhalten</Label>
    <Label x={490} y={286} s={14} a="end" c={P.redDark} b>R090 outbound</Label>
    <Leiste>Zuerst fragen: Wo bin ich, und wo will ich hin?</Leiste>
  </Bild>
)

export const funknavBilder = { 'funknav-vor': radiale, 'funknav-cdi': anzeige, 'funknav-adf': peilung, 'funknav-anschneiden': anschneiden }
