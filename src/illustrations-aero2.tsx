// Grafiken zur Ergänzung Grundlagen des Fluges, Hubschrauber (082).
import type { ReactNode } from 'react'
import { Bild, HeliSeite, Label, Leiste, P, Pfeil, polar, Tafel } from './illustrations-basis'

const K = P.ink, W = P.white, D = '#24384c', G = '#b9c2c9'
const Profil = ({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) => <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M-120 0 C-118 -30 -60 -36 -20 -30 C40 -22 90 -8 120 0 C60 8 -20 14 -70 14 C-105 14 -122 10 -120 0Z" fill={G} stroke={K} strokeWidth={3 / s} />
const Scheibe = ({ x, y, r = 90 }: { x: number; y: number; r?: number }) => <g><circle cx={x} cy={y} r={r} fill={W} stroke={K} strokeWidth="3" /><circle cx={x} cy={y} r="8" fill={K} /></g>

const einheiten = (
  <Bild title="Kontinuität und Bernoulli im Venturirohr">
    <path d="M30 90 C200 90 250 140 340 140 C430 140 480 90 650 90 V250 C480 250 430 200 340 200 C250 200 200 250 30 250Z" fill="#dceaf0" stroke={K} strokeWidth="4" />
    {[140, 170, 200].map((y, i) => <path key={y} d={`M30 ${110 + i * 60} C200 ${110 + i * 60} 250 ${152 + i * 18} 340 ${152 + i * 18} C430 ${152 + i * 18} 480 ${110 + i * 60} 650 ${110 + i * 60}`} fill="none" stroke={P.blue} strokeWidth="3" />)}
    <Pfeil from={[50, 170]} to={[120, 170]} c={P.blue} w={5} /><Pfeil from={[290, 170]} to={[420, 170]} c={P.red} w={7} />
    <Label x={110} y={76} a="middle" b>langsam, Druck hoch</Label><Label x={340} y={62} a="middle" b c={P.red}>schnell, Druck niedrig</Label><Label x={570} y={76} a="middle" b>langsam</Label>
    <Tafel x={20} y={270} w={320} h={66} c={P.blue} t="Kontinuität: A · v = konstant" u="bei inkompressibler Strömung" /><Tafel x={350} y={270} w={310} h={66} c={P.red} t="Bernoulli" u="p + ½ ρ v² = konstant" />
    <Label x={340} y={366} a="middle" s={14}>Newton: Kraft = Masse × Beschleunigung; Aktion gleich Reaktion.</Label>
  </Bild>
)

const profilbild = (
  <Bild title="Profilbegriffe: Sehne, Anstellwinkel, Auftrieb, Widerstand, Druckpunkt">
    <Profil x={300} y={180} s={1.7} r={8} /><path d="M96 151 L504 209" stroke={K} strokeDasharray="9 6" strokeWidth="2.5" /><Pfeil from={[20, 151]} to={[90, 151]} c={P.blue} w={5} /><path d="M96 151 H470" stroke={P.blue} strokeDasharray="4 5" strokeWidth="2" /><path d="M420 151 A324 324 0 0 1 417 197" fill="none" stroke={P.ochre} strokeWidth="4" />
    <Pfeil from={[250, 172]} to={[250, 52]} c={P.moss} w={7} /><Pfeil from={[250, 172]} to={[380, 172]} c={P.red} w={6} /><circle cx="250" cy="172" r="8" fill={K} />
    <Label x={262} y={64} b c={P.moss}>Auftrieb</Label><Label x={300} y={160} b c={P.red}>Widerstand</Label><Label x={436} y={170} b c="#8a5a00">α</Label><Label x={20} y={138} b s={14} c={P.blue}>Anströmung</Label><Label x={468} y={232} b s={14}>Profilsehne</Label><Label x={238} y={236} a="end" b s={14}>Druckpunkt</Label>
    <Tafel x={20} y={270} w={320} h={66} c={P.moss} t="L = CL · ½ρv² · S" u="Widerstand analog mit CD" /><Tafel x={350} y={270} w={310} h={66} c={P.red} t="Strömungsabriss" u="über dem kritischen Anstellwinkel" />
    <Leiste>Symmetrisches Profil: Druckpunkt wandert kaum</Leiste>
  </Bild>
)

const blattform = (
  <Bild title="Rotorblatt: Streckung, Verwindung und Randwirbel">
    <path d="M60 90 H600 L620 100 V140 H60Z" fill={G} stroke={K} strokeWidth="3" /><circle cx="44" cy="115" r="20" fill={D} /><path d="M620 118 c34 -4 34 36 6 34 c-24 -2 -18 -28 0 -22 c10 4 4 14 -4 10" fill="none" stroke={P.red} strokeWidth="3.5" />
    <path d="M80 70 H600" stroke={K} strokeWidth="2" /><Label x={340} y={62} a="middle" b>Blattlänge R</Label><path d="M300 92 V138" stroke={P.blue} strokeWidth="3" /><Label x={310} y={120} b c={P.blue} s={14}>Tiefe c</Label>
    <Profil x={150} y={210} s={0.55} r={14} /><Profil x={340} y={210} s={0.55} r={8} /><Profil x={530} y={210} s={0.55} r={3} />
    <Label x={150} y={252} a="middle" s={14}>Wurzel: großer Einstellwinkel</Label><Label x={530} y={252} a="middle" s={14}>Spitze: kleiner</Label><Label x={626} y={180} a="end" b s={14} c={P.red}>Randwirbel</Label>
    <Tafel x={20} y={280} w={320} h={66} c={P.blue} t="Verwindung (washout)" u="gleichmäßigere Auftriebsverteilung" /><Tafel x={350} y={280} w={310} h={66} c={P.red} t="Induzierter Widerstand" u="kleiner bei großer Streckung" />
  </Bild>
)

const schall = (
  <Bild title="Blattspitzengeschwindigkeit beim vorlaufenden und rücklaufenden Blatt">
    <Scheibe x={200} y={180} r={130} /><path d="M200 180 H330 M200 180 H70" stroke={K} strokeWidth="14" />
    <Pfeil from={[200, 8]} to={[200, 46]} c={P.blue} w={7} /><Pfeil from={[322, 250]} to={[322, 110]} c={P.red} w={8} /><Pfeil from={[78, 150]} to={[78, 220]} c={P.ochre} w={6} />
    <Label x={212} y={24} b c={P.blue}>Anströmung V</Label><Label x={338} y={214} b c={P.red}>vorlaufend</Label><Label x={338} y={234} c={P.red} s={14}>ΩR + V</Label><Label x={16} y={250} b c="#8a5a00">rücklaufend</Label><Label x={16} y={270} c="#8a5a00" s={14}>ΩR − V</Label>
    <Tafel x={420} y={40} w={246} h={70} c={P.red} t="Vorlaufend" u="Kompressibilität, Lärm" /><Tafel x={420} y={130} w={246} h={70} c={P.ochre} t="Rücklaufend" u="Abriss bei großer Fahrt" /><Tafel x={420} y={220} w={246} h={70} c={P.blue} t="Schall: ca. 340 m/s" u="bei 15 °C, sinkt mit Kälte" />
    <Label x={340} y={358} a="middle" s={14}>Draufsicht, Rotor dreht gegen den Uhrzeigersinn. Beides begrenzt VNE.</Label>
  </Bild>
)

const bauarten = (
  <Bild title="Hubschrauberkonfigurationen von oben">
    {(['Einzelrotor + Heckrotor', 'Koaxial', 'Tandem', 'Tragschrauber'] as const).map((t, i) => <g key={t} transform={`translate(${16 + (i % 2) * 330} ${16 + Math.floor(i / 2) * 176})`}><rect width="318" height="164" rx="10" fill="#e7efe9" stroke={K} strokeWidth="2" /><Label x={159} y={156} a="middle" b>{t}</Label>
      {i === 0 && <g><circle cx="130" cy="70" r="60" fill="none" stroke={P.blue} strokeWidth="4" /><ellipse cx="130" cy="70" rx="40" ry="18" fill={P.red} /><path d="M165 70 H250" stroke={P.red} strokeWidth="9" /><ellipse cx="250" cy="55" rx="6" ry="24" fill={K} /></g>}
      {i === 1 && <g><ellipse cx="159" cy="84" rx="44" ry="20" fill={P.red} /><circle cx="159" cy="72" r="58" fill="none" stroke={P.blue} strokeWidth="4" /><circle cx="159" cy="72" r="46" fill="none" stroke={P.ochre} strokeWidth="4" strokeDasharray="9 6" /></g>}
      {i === 2 && <g><rect x="70" y="56" width="180" height="32" rx="16" fill={P.red} /><circle cx="90" cy="72" r="56" fill="none" stroke={P.blue} strokeWidth="4" /><circle cx="228" cy="72" r="56" fill="none" stroke={P.ochre} strokeWidth="4" /></g>}
      {i === 3 && <g><circle cx="150" cy="70" r="60" fill="none" stroke={P.blue} strokeWidth="4" strokeDasharray="12 8" /><ellipse cx="160" cy="70" rx="56" ry="18" fill={P.red} /><ellipse cx="226" cy="70" rx="6" ry="24" fill={K} /><Label x={250} y={40} b s={12}>Druck-</Label><Label x={250} y={56} b s={12}>propeller</Label></g>}</g>)}
    <Leiste>Fenestron und NOTAR ersetzen den offenen Heckrotor</Leiste>
  </Bild>
)

const impuls = (
  <Bild title="Strahltheorie im Schwebeflug">
    <path d="M180 30 C200 90 210 120 220 140 C240 200 250 250 252 300 H428 C430 250 440 200 460 140 C470 120 480 90 500 30" fill="#dceaf0" stroke={P.blue} strokeWidth="3" /><ellipse cx="340" cy="140" rx="124" ry="14" fill={G} stroke={K} strokeWidth="3" />
    {[280, 340, 400].map(x => <g key={x}><Pfeil from={[x, 46]} to={[x, 100]} c={P.blue} w={4} /><Pfeil from={[x, 176]} to={[x, 286]} c={P.blue} w={7} /></g>)}<Pfeil from={[340, 130]} to={[340, 14]} c={P.moss} w={9} />
    <Label x={354} y={30} b c={P.moss}>Schub T</Label><Label x={476} y={146} b>Rotorscheibe</Label><Label x={440} y={220} b c={P.blue}>Abwind, etwa doppelt</Label><Label x={440} y={240} c={P.blue} s={14}>so schnell wie in der Scheibe</Label>
    <Tafel x={20} y={310} w={320} h={66} c={P.blue} t="Induzierte Leistung" u="um Luft nach unten zu beschleunigen" /><Tafel x={350} y={310} w={310} h={66} c={P.ochre} t="Profilleistung" u="Widerstand der Blätter" />
  </Bild>
)

const steigen = (
  <Bild title="Senkrechtsteigflug mit zusätzlicher Durchströmung">
    <g transform="translate(150 120)"><HeliSeite x={0} y={40} s={1.1} /></g>{[70, 150, 230].map(x => <Pfeil key={x} from={[x, 20]} to={[x, 92]} c={P.blue} w={4} />)}<Pfeil from={[310, 250]} to={[310, 70]} c={P.moss} w={9} /><Label x={324} y={90} b c={P.moss}>Steigrate</Label>
    <Profil x={520} y={150} s={0.8} r={-12} /><Pfeil from={[660, 150]} to={[622, 150]} c={P.blue} w={4} /><Pfeil from={[640, 70]} to={[640, 140]} c={P.red} w={4} /><Label x={650} y={60} a="end" s={13} b c={P.red}>mehr Zustrom</Label><Label x={520} y={210} a="middle" b s={14}>α sinkt, also Kollektiv heben</Label>
    <Tafel x={20} y={290} w={320} h={66} c={P.moss} t="Leistungsüberschuss" u="bestimmt die Steigrate" /><Tafel x={350} y={290} w={310} h={66} c={P.blue} t="Dichtehöhe und Masse" u="begrenzen den Überschuss" />
  </Bild>
)

const leistung = (
  <Bild title="Leistungskurve über der Fluggeschwindigkeit mit induzierter, Profil- und Schädlingsleistung">
    <path d="M70 20 V280 H650" fill="none" stroke={K} strokeWidth="4" />
    <path d="M70 90 C150 100 220 200 330 228 C430 248 540 254 640 258" fill="none" stroke={P.blue} strokeWidth="4" /><path d="M70 236 C250 236 450 228 640 210" fill="none" stroke={P.ochre} strokeWidth="4" /><path d="M70 280 C250 278 450 240 640 110" fill="none" stroke={P.red} strokeWidth="4" />
    <path d="M70 46 C150 60 210 160 300 170 C400 180 520 120 640 24" fill="none" stroke={K} strokeWidth="6" /><path d="M300 170 V280" stroke={K} strokeDasharray="7 6" strokeWidth="2.5" /><circle cx="300" cy="170" r="8" fill={P.moss} />
    <Label x={80} y={34} b>Leistung</Label><Label x={650} y={302} a="end" b>Fahrt</Label><Label x={300} y={302} a="middle" b s={14} c={P.moss}>Vy</Label><Label x={120} y={130} b s={13} c={P.blue}>induziert</Label><Label x={150} y={228} b s={13} c="#8a5a00">Profil</Label><Label x={588} y={184} b s={13} c={P.red}>Schädlings-</Label><Label x={460} y={120} b s={14}>gesamt</Label>
    <Tafel x={20} y={312} w={320} h={62} c={P.moss} t="Minimum: beste Steigrate" u="und geringster Verbrauch je Zeit" /><Tafel x={350} y={312} w={310} h={62} c={P.red} t="Schädlingsleistung" u="wächst mit v³" />
  </Bild>
)

const autorot = (
  <Bild title="Rotorbereiche in der Autorotation">
    <circle cx="180" cy="180" r="150" fill="#f6cabf" stroke={K} strokeWidth="3" /><circle cx="180" cy="180" r="105" fill="#d9e4c8" stroke={K} strokeWidth="2" /><circle cx="180" cy="180" r="50" fill="#f4dfb4" stroke={K} strokeWidth="2" /><circle cx="180" cy="180" r="9" fill={K} />
    <Label x={180} y={52} a="middle" b s={14}>angetrieben</Label><Label x={180} y={100} a="middle" b s={14}>antreibend</Label><Label x={180} y={158} a="middle" b s={13}>Abriss</Label>
    <Tafel x={360} y={30} w={306} h={70} c={P.red} t="Außen: driven region" u="bremst, etwa 30 % des Radius" /><Tafel x={360} y={110} w={306} h={70} c={P.moss} t="Mitte: driving region" u="treibt an, etwa 25 bis 70 %" /><Tafel x={360} y={190} w={306} h={70} c={P.ochre} t="Innen: stall region" u="inneren ca. 25 %" />
    <Tafel x={360} y={270} w={306} h={70} c={P.blue} t="Rotordrehzahl" u="Kollektiv regelt, Luft von unten" />
    <Label x={180} y={360} a="middle" s={13}>senkrechte Autorotation, symmetrisch</Label>
  </Bild>
)

const schlagen = (
  <Bild title="Konuswinkel und Schlagbewegung im Vorwärtsflug">
    <path d="M60 140 L260 210 L460 140" fill="none" stroke={K} strokeWidth="10" strokeLinecap="round" /><path d="M40 210 H480" stroke={K} strokeDasharray="6 6" strokeWidth="2" /><rect x="248" y="206" width="24" height="56" fill={D} />
    <Pfeil from={[110, 150]} to={[110, 62]} c={P.moss} w={6} /><Pfeil from={[410, 150]} to={[410, 62]} c={P.moss} w={6} /><Pfeil from={[440, 160]} to={[540, 160]} c={P.red} w={6} /><path d="M360 210 A100 100 0 0 0 354 177" fill="none" stroke={P.ochre} strokeWidth="4" />
    <Label x={110} y={50} a="middle" b c={P.moss}>Auftrieb</Label><Label x={546} y={165} b c={P.red}>Fliehkraft</Label><Label x={374} y={198} b c="#8a5a00">Konus</Label>
    <Tafel x={20} y={272} w={212} h={70} c={P.moss} t="Vorlaufend" u="schlägt nach oben" /><Tafel x={236} y={272} w={208} h={70} c={P.ochre} t="Rücklaufend" u="schlägt nach unten" /><Tafel x={452} y={272} w={212} h={70} c={P.blue} t="Wirkung" u="ca. 90° später" />
    <Label x={340} y={368} a="middle" s={14}>Ohne Zyklik kippt die Scheibe in Fahrt nach hinten (flapback).</Label>
  </Bild>
)

const schwenk = (
  <Bild title="Schwenkgelenk, Schlaggelenk und Rotorsysteme">
    {([['Vollgelenkig', 'Schlag, Schwenk, Verstellung'], ['Halbstarr (teetering)', 'gemeinsames Wippgelenk'], ['Gelenklos / lagerlos', 'elastische Verformung']] as const).map(([t, u], i) => <g key={t} transform={`translate(${12 + i * 222} 30)`}><rect width="212" height="230" rx="10" fill="#e7efe9" stroke={K} strokeWidth="2" /><rect x="96" y="120" width="20" height="90" fill={D} />
      {i === 0 && <g><path d="M106 110 H20 M106 110 H192" stroke={G} strokeWidth="14" />{[70, 142].map(x => <circle key={x} cx={x} cy="110" r="10" fill={P.red} />)}{[46, 166].map(x => <rect key={x} x={x - 8} y="102" width="16" height="16" fill={P.blue} />)}</g>}
      {i === 1 && <g><path d="M14 98 L106 114 L198 130" stroke={G} strokeWidth="14" /><circle cx="106" cy="114" r="14" fill={P.red} /></g>}
      {i === 2 && <g><path d="M14 80 Q60 112 106 112 Q152 112 198 80" fill="none" stroke={G} strokeWidth="14" /><rect x="84" y="102" width="44" height="20" rx="5" fill={P.blue} /></g>}<Label x={106} y={30} a="middle" b s={14}>{t}</Label><Label x={106} y={218} a="middle" s={12}>{u}</Label></g>)}
    <Tafel x={20} y={278} w={320} h={66} c={P.red} t="Coriolis beim Schlagen" u="Blatt will vor- und zurückschwenken" /><Tafel x={350} y={278} w={310} h={66} c={P.blue} t="Dämpfer" u="begrenzen Schwenken, Bodenresonanz" />
  </Bild>
)

const sailing = (
  <Bild title="Blade Sailing bei niedriger Rotordrehzahl im böigen Wind">
    <g transform="translate(330 180)"><HeliSeite x={0} y={0} s={1.2} /></g><path d="M330 112 C440 40 540 60 620 90" fill="none" stroke={P.red} strokeWidth="8" /><path d="M330 112 C240 130 150 190 80 190" fill="none" stroke={P.red} strokeWidth="8" strokeDasharray="14 9" />
    <Pfeil from={[12, 90]} to={[130, 100]} c={P.blue} w={7} /><Label x={14} y={70} b c={P.blue}>Böen</Label><Label x={626} y={36} a="end" b c={P.red}>Blatt hebt ab</Label><Label x={20} y={220} b c={P.red}>und schlägt tief</Label>
    <Tafel x={20} y={266} w={320} h={70} c={P.red} t="Gefahr" u="Heckausleger und Personen" /><Tafel x={350} y={266} w={310} h={70} c={P.moss} t="Abhilfe" u="Windgrenzen, Droop Stops, Stellplatz" />
    <Leiste>Beim Anlassen und Abstellen</Leiste>
  </Bild>
)

const heck = (
  <Bild title="Heckrotor: kritische Windsektoren beim Schwebeflug">
    <circle cx="200" cy="190" r="140" fill="#f1ead9" stroke={K} strokeWidth="2" />
    {([[120, 240, '#f4dfb4'], [285, 315, '#f6cabf'], [210, 240, '#e9a89a']] as const).map(([a, b, c]) => <path key={a} d={`M200 190 L${polar(200, 190, 140, a)} A140 140 0 0 1 ${polar(200, 190, 140, b)}Z`} fill={c} opacity=".9" />)}<path d={`M200 190 L${polar(200, 190, 122, 240)} A122 122 0 0 1 ${polar(200, 190, 122, 330)}`} fill="none" stroke={P.blue} strokeWidth="8" />
    <ellipse cx="200" cy="180" rx="16" ry="36" fill={P.red} /><path d="M200 214 V268" stroke={P.red} strokeWidth="7" /><ellipse cx="190" cy="262" rx="4" ry="16" fill={K} />
    <Label x={200} y={40} a="middle" b>Bug 000°</Label><Label x={352} y={196} b s={13}>090°</Label><Label x={20} y={196} b s={13}>270°</Label>
    <Tafel x={390} y={36} w={276} h={70} c={P.ochre} t="Wetterfahne 120–240°" u="Wind von hinten" /><Tafel x={390} y={118} w={276} h={70} c={P.red} t="Hauptrotorwirbel 285–315°" u="trifft den Heckrotor" /><Tafel x={390} y={200} w={276} h={70} c={P.blue} t="Heckrotor-VRS 210–330°" u="Wind von links" /><Tafel x={390} y={282} w={276} h={70} c={P.moss} t="Gegen LTE" u="Pedal, Fahrt aufnehmen" />
    <Label x={200} y={366} a="middle" s={13}>Hauptrotor gegen den Uhrzeigersinn</Label>
  </Bild>
)

const stabil = (
  <Bild title="Statische und dynamische Stabilität">
    {([['stabil', 'M20 40 Q100 190 180 40', 100, 103], ['indifferent', 'M20 110 H180', 100, 96], ['labil', 'M20 170 Q100 20 180 170', 100, 80]] as const).map(([t, d, cx, cy], i) => <g key={t} transform={`translate(${20 + i * 220} 0)`}><path d={d} fill="none" stroke={K} strokeWidth="5" /><circle cx={cx} cy={cy} r="14" fill={P.red} /><Label x={100} y={190} a="middle" b>{t}</Label></g>)}
    <path d="M30 250 H650" stroke={K} strokeDasharray="6 6" strokeWidth="2" /><path d="M30 214 Q70 214 100 250 Q130 282 160 250 Q190 228 220 250 Q250 264 280 250" fill="none" stroke={P.moss} strokeWidth="4" /><path d="M360 250 Q390 236 420 250 Q450 270 480 250 Q515 214 550 250 Q590 310 640 214" fill="none" stroke={P.red} strokeWidth="4" />
    <Label x={30} y={306} b c={P.moss}>Schwingung klingt ab</Label><Label x={360} y={306} b c={P.red}>Schwingung wächst</Label>
    <Tafel x={20} y={316} w={640} h={60} c={P.blue} t="Schwebeflug: dynamisch instabil. In Fahrt teils stabil." u="Höhenleitwerk hilft bei der Nicklage" />
  </Bild>
)

const grenzen = (
  <Bild title="Grenzen: VNE über der Höhe, Lastvielfaches in der Kurve und Low-G">
    <path d="M60 20 V270 H330" fill="none" stroke={K} strokeWidth="4" /><path d="M280 270 V180 L160 40" fill="none" stroke={P.red} strokeWidth="6" /><Label x={68} y={34} b s={14}>Höhe</Label><Label x={330} y={292} a="end" b s={14}>Fahrt</Label><Label x={240} y={100} b c={P.red}>VNE</Label><Label x={80} y={170} s={14}>erlaubt</Label>
    {([['0°', '1,0 g'], ['30°', '1,15 g'], ['45°', '1,41 g'], ['60°', '2,0 g']] as const).map(([a, g], i) => <g key={a}><rect x="370" y={30 + i * 56} width="290" height="46" rx="8" fill={W} stroke={K} strokeWidth="2" /><Label x={420} y={59 + i * 56} a="middle" b>{a}</Label><rect x="470" y={42 + i * 56} width={[60, 69, 85, 120][i]} height="22" fill={P.blue} /><Label x={600} y={59 + i * 56} b s={14}>{g}</Label></g>)}
    <Tafel x={20} y={310} w={320} h={64} c={P.red} t="Low-G vermeiden" u="Mast Bumping beim Wipprotor" /><Tafel x={350} y={310} w={310} h={64} c={P.blue} t="Last in der Kurve" u="n = 1 / cos(Querneigung)" />
  </Bild>
)

export const aero2Bilder: Record<string, ReactNode> = { ae_bern: einheiten, ae_profil: profilbild, ae_blatt: blattform, ae_schall: schall, ae_bauart: bauarten, ae_impuls: impuls, ae_steig: steigen, ae_leist: leistung, ae_autorot: autorot, ae_schlag: schlagen, ae_schwenk: schwenk, ae_sail: sailing, ae_heck: heck, ae_stab: stabil, ae_grenz: grenzen }
