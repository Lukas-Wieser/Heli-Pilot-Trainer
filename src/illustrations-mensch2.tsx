// Grafiken zu menschlichem Leistungsvermögen (040).
import type { ReactNode } from 'react'
import { Bild, HeliSeite, Label, Leiste, Linie, P, Pfeil, polar, Tafel } from './illustrations-basis'

const K = P.ink, W = P.white, LUNGE = '#f2a48a', O2 = P.blue, CO2 = '#8e2f3a'
const Karte = ({ x, y, w, h, t, z, c = W }: { x: number; y: number; w: number; h: number; t: string; z: string[]; c?: string }) => <g><rect x={x} y={y} width={w} height={h} rx="10" fill={c} stroke={K} strokeWidth="2" /><Label x={x + w / 2} y={y + 24} a="middle" b s={15}>{t}</Label>{z.map((t, i) => <Label key={t} x={x + w / 2} y={y + 46 + i * 18} a="middle" s={13}>{t}</Label>)}</g>
const Kette = ({ y, teile, f }: { y: number; teile: readonly (readonly [string, string])[]; f: string }) => <g>{teile.map(([t, u], i) => { const w = 640 / teile.length - 18, x = 20 + i * (w + 24); return <g key={t}><rect x={x} y={y} width={w} height="68" rx="9" fill={f} stroke={K} strokeWidth="2.5" /><Label x={x + w / 2} y={y + 28} a="middle" b s={14}>{t}</Label><Label x={x + w / 2} y={y + 50} a="middle" s={12}>{u}</Label>{i < teile.length - 1 && <Pfeil from={[x + w + 3, y + 34]} to={[x + w + 22, y + 34]} w={4} />}</g> })}</g>

const tem = (
  <Bild title="Threat and Error Management: Bedrohungen, Fehler und unerwünschte Zustände mit Sicherheitsbarrieren">
    <Kette y={60} f="#f4dfb4" teile={[['Threat', 'Bedrohung von außen'], ['Error', 'Fehler der Crew'], ['Undesired state', 'unsichere Lage'], ['Unfall', 'oder Vorfall']]} />
    <Label x={340} y={36} a="middle" b>Ohne Gegenwehr wird aus einer Bedrohung ein Unfall</Label>
    {[170, 340, 510].map((x, i) => <g key={x}><path d={`M${x - 8} 150 h16 v64 q-8 10 -16 0z`} fill={P.moss} stroke={K} strokeWidth="2" /><Label x={x} y={244} a="middle" b s={13}>{['vermeiden', 'abfangen', 'entschärfen'][i]}</Label></g>)}
    <Tafel x={20} y={268} w={310} h={66} c={P.red} t="Latente Bedrohungen" u="verborgen: Organisation, Design" />
    <Tafel x={350} y={268} w={310} h={66} c={P.blue} t="Barrieren" u="SOP, Checklisten, Briefing, Technik" />
    <Leiste>TEM: erkennen, bevor es eng wird</Leiste>
  </Bild>
)

const kultur = (
  <Bild title="Safety Culture: berichtende, gerechte, lernende, informierte und flexible Kultur">
    {([['Reporting', 'Meldungen sind erwünscht', 110, 66], ['Just', 'fair, nicht straffrei', 570, 66], ['Learning', 'aus Ereignissen lernen', 110, 296], ['Flexible', 'passt sich an', 570, 296], ['Informed', 'Wissen über Risiken', 340, 326]] as const).map(([t, u, x, y]) => <g key={t}><Linie d={`M340 180 L${x} ${y}`} c={P.soft} w={3} dash="6 5" /><rect x={x - 96} y={y - 34} width="192" height="68" rx="10" fill={W} stroke={K} strokeWidth="2.5" /><Label x={x} y={y - 6} a="middle" b>{t}</Label><Label x={x} y={y + 17} a="middle" s={13}>{u}</Label></g>)}
    <circle cx="340" cy="180" r="68" fill="#2d3e4f" /><Label x={340} y={176} a="middle" b c={W}>Safety</Label><Label x={340} y={198} a="middle" b c={W}>Culture</Label>
    <Label x={340} y={54} a="middle" s={13} b>Vorsatz und grobe</Label><Label x={340} y={72} a="middle" s={13} b>Fahrlässigkeit haben Folgen</Label>
  </Bild>
)

const atmung = (
  <Bild title="Atmung: Luft in Lunge und Alveolen, Gasaustausch ins Blut">
    <Linie d="M130 30 V110" w={16} c="#d9c3b0" /><path d="M122 110 C60 100 30 190 46 270 C70 300 112 260 122 210 Z M138 110 C200 100 230 190 214 270 C190 300 148 260 138 210 Z" fill={LUNGE} stroke={K} strokeWidth="4" /><path d="M20 292 Q130 236 240 292" fill="none" stroke={K} strokeWidth="6" /><Label x={130} y={318} a="middle" b s={13}>Zwerchfell (diaphragm)</Label>
    <circle cx="400" cy="140" r="74" fill="#fbe3d8" stroke={K} strokeWidth="4" /><Label x={400} y={146} a="middle" b>Alveole</Label><path d="M300 236 Q400 196 500 236" fill="none" stroke={P.red} strokeWidth="26" /><Label x={400} y={270} a="middle" b s={13}>Kapillare mit Erythrozyten</Label>
    <Pfeil from={[382, 168]} to={[356, 222]} c={O2} w={6} /><Pfeil from={[444, 222]} to={[420, 168]} c={CO2} w={6} /><Label x={322} y={198} b c={O2}>O₂</Label><Label x={450} y={198} b c={CO2}>CO₂</Label>
    <Tafel x={494} y={40} w={176} h={66} c={O2} t="Luft" u="78 % N₂, 21 % O₂" /><Tafel x={494} y={118} w={176} h={66} c={CO2} t="Atemantrieb" u="v. a. CO₂-Gehalt" /><Tafel x={494} y={196} w={176} h={66} c={P.ochre} t="Diffusion" u="Partialdruckgefälle" />
    <Leiste>In der Höhe bleibt der Anteil 21 %, aber der Druck sinkt</Leiste>
  </Bild>
)

const kreislauf = (
  <Bild title="Blutkreislauf: Herz, Lungenkreislauf und Körperkreislauf">
    <ellipse cx="200" cy="64" rx="96" ry="38" fill={LUNGE} stroke={K} strokeWidth="4" /><Label x={200} y={70} a="middle" b>Lunge</Label><ellipse cx="200" cy="300" rx="120" ry="42" fill="#f4dfb4" stroke={K} strokeWidth="4" /><Label x={200} y={306} a="middle" b>Körper</Label>
    <path d="M200 232 C150 206 140 160 170 146 C186 138 198 148 200 160 C202 148 214 138 230 146 C260 160 250 206 200 232 Z" fill={P.red} stroke={K} strokeWidth="4" />
    <Linie d="M168 158 C110 130 96 90 118 74" c={CO2} w={10} /><Linie d="M282 74 C310 100 290 134 234 154" c={P.red} w={10} /><Linie d="M236 204 C310 220 330 260 308 286" c={P.red} w={10} /><Linie d="M92 290 C60 250 90 210 164 196" c={CO2} w={10} />
    <Tafel x={380} y={26} w={286} h={66} c={P.red} t="Herzleistung" u="Schlagvolumen × Frequenz" />
    <Tafel x={380} y={104} w={286} h={66} c={P.blue} t="Blutdruck in Ruhe" u="etwa 120/80 mmHg" />
    <Tafel x={380} y={182} w={286} h={66} c={CO2} t="Hämoglobin" u="trägt O₂; CO bindet viel stärker" />
    <Tafel x={380} y={260} w={286} h={66} c={P.ochre} t="Blutspende" u="danach nicht sofort fliegen" />
    <Leiste>Rauchen und CO senken den Sauerstofftransport</Leiste>
  </Bild>
)

const hypoxie = (
  <Bild title="Höhenstufen der Hypoxie und Zeit nutzbaren Bewusstseins">
    <rect width="680" height="380" fill="#eaf3f0" />
    {([['über 22 000 ft', 'kritisch: Bewusstlosigkeit', P.red], ['15 000 bis 22 000 ft', 'Störung: deutliche Ausfälle', '#d9732c'], ['10 000 bis 15 000 ft', 'kompensiert: Puls und Atmung steigen', P.ochre], ['bis 10 000 ft', 'kaum Wirkung (nachts Sehen ab ca. 5000 ft)', P.moss]] as const).map(([h, t, c], i) => <g key={h}><rect x="20" y={20 + i * 64} width="420" height="56" rx="8" fill={c} /><Label x={34} y={44 + i * 64} b c={W}>{h}</Label><Label x={34} y={66 + i * 64} s={13} c={W}>{t}</Label></g>)}
    <Tafel x={456} y={20} w={210} h={66} c={P.red} t="Symptome" u="Euphorie, Fehler, Zyanose" />
    <Tafel x={456} y={98} w={210} h={66} c={P.blue} t="Selbst kaum bemerkt" u="daher tückisch" />
    <Tafel x={456} y={176} w={210} h={66} c={P.ochre} t="TUC 25 000 ft" u="etwa 3 bis 5 Minuten" />
    <Label x={20} y={308} s={15} b>Gegenmaßnahme: Sauerstoff und absteigen.</Label><Label x={20} y={332} s={13}>Verschlechternd: Kälte, Anstrengung, Rauchen, Krankheit, Alkohol.</Label>
    <Leiste>Hyperventilation sieht ähnlich aus: im Zweifel Sauerstoff</Leiste>
  </Bild>
)

const auge = (
  <Bild title="Auge mit Netzhaut, Zapfen und Stäbchen, Dunkeladaptation und blinder Fleck">
    <circle cx="160" cy="160" r="118" fill={W} stroke={K} strokeWidth="5" /><path d="M58 100 Q18 160 58 220" fill="#cfe0e4" stroke={K} strokeWidth="4" /><ellipse cx="72" cy="160" rx="18" ry="44" fill="#cfe0e4" stroke={K} strokeWidth="3" /><path d="M228 62 A118 118 0 0 1 228 258" fill="none" stroke={P.ochre} strokeWidth="11" /><circle cx="277" cy="160" r="9" fill={P.red} /><Linie d="M272 200 L320 232" w={14} c={P.ochre} />
    <Linie d="M20 160 H268" c={P.blue} w={2} dash="6 5" /><Label x={60} y={300} a="middle" s={13} b>Hornhaut, Linse</Label><Label x={250} y={180} s={13} b>Fovea</Label><Label x={300} y={266} a="middle" s={13} b>Sehnerv: blinder Fleck</Label>
    <Tafel x={380} y={24} w={286} h={66} c={P.ochre} t="Zapfen (cones)" u="Tag, Farbe, Schärfe, Mitte" />
    <Tafel x={380} y={102} w={286} h={66} c={P.blue} t="Stäbchen (rods)" u="Dämmerung, außen, keine Farbe" />
    <Tafel x={380} y={180} w={286} h={66} c={K} t="Dunkeladaptation" u="etwa 30 Minuten; helles Licht stört" />
    <Label x={160} y={330} a="middle" s={14} b>Nachts knapp neben das Ziel schauen</Label>
    <Leiste>Ohne Bewegung am Fenster: Kollisionskurs</Leiste>
  </Bild>
)

const ohr = (
  <Bild title="Ohr mit Gehörgang, Trommelfell, Schnecke, Bogengängen und Otolithen">
    <path d="M40 90 C10 60 20 240 80 230 L90 190 H200 V150 H90 Z" fill="#f4d3bf" stroke={K} strokeWidth="4" /><path d="M200 140 V200" stroke={P.red} strokeWidth="8" /><path d="M206 170 l30 -18 24 14" fill="none" stroke={K} strokeWidth="8" />
    <g fill="none" stroke={P.blue} strokeWidth="12"><circle cx="300" cy="104" r="34" /><ellipse cx="336" cy="128" rx="22" ry="40" /><ellipse cx="300" cy="140" rx="40" ry="18" /></g><circle cx="286" cy="168" r="16" fill={P.ochre} stroke={K} strokeWidth="3" /><path d="M300 190 c50 -10 60 50 20 56 c-34 4 -38 -40 -8 -38 c20 2 16 24 4 22" fill="none" stroke={K} strokeWidth="9" /><Linie d="M252 170 C250 220 210 250 170 290" w={7} c="#d9c3b0" />
    <Label x={60} y={256} s={13} b>Außenohr</Label><Label x={176} y={126} s={13} b>Trommelfell</Label><Label x={162} y={312} s={13} b>Eustachische Röhre</Label><Label x={320} y={272} a="middle" s={13} b>Schnecke: Hören</Label>
    <Tafel x={430} y={30} w={236} h={66} c={P.blue} t="Bogengänge" u="Drehbeschleunigung" />
    <Tafel x={430} y={108} w={236} h={66} c={P.ochre} t="Otolithen" u="Linearbeschl. und Neigung" />
    <Tafel x={430} y={186} w={236} h={66} c={P.red} t="Lärm" u="dauerhafter Gehörschaden" />
    <Tafel x={430} y={264} w={236} h={66} c={P.moss} t="Druckausgleich" u="bei Schnupfen: nicht fliegen" />
    <Leiste>Konstante Drehung wird nach einiger Zeit nicht mehr gespürt</Leiste>
  </Bild>
)

const illusion = (
  <Bild title="Optische Täuschungen: Pistenbreite, Geländeneigung, Whiteout">
    {([['Schmale Piste', 'wirkt hoch: Anflug zu tief', 34], ['Breite Piste', 'wirkt tief: Anflug zu hoch', 74]] as const).map(([t, u, b], i) => <g key={t}><rect x={16 + i * 220} y="20" width="208" height="240" rx="10" fill="#dceaf0" stroke={K} strokeWidth="2" /><path d={`M${120 + i * 220 - b} 220 L${120 + i * 220 - b / 4} 80 H${120 + i * 220 + b / 4} L${120 + i * 220 + b} 220 Z`} fill="#5d6670" /><Label x={120 + i * 220} y={48} a="middle" b>{t}</Label><Label x={120 + i * 220} y={246} a="middle" s={13}>{u}</Label></g>)}
    <rect x="456" y="20" width="208" height="240" rx="10" fill={W} stroke={K} strokeWidth="2" /><Label x={560} y={48} a="middle" b>Whiteout / Brownout</Label><g opacity=".6"><g transform="translate(560 140)"><HeliSeite x={0} y={0} s={0.42} /></g></g>{[[500, 180], [540, 196], [590, 184], [625, 168], [520, 150], [600, 130], [560, 210], [485, 130]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="24" fill="#d8d2c4" opacity=".65" />)}<Label x={560} y={246} a="middle" s={13}>keine Referenz mehr</Label>
    <Tafel x={20} y={274} w={310} h={66} c={P.red} t="Schräger Horizont" u="Wolkenkanten, Hänge, Lichter" />
    <Tafel x={350} y={274} w={310} h={66} c={P.blue} t="Autokinese" u="ein ruhendes Licht scheint zu wandern" />
    <Leiste>Instrumente und bekannte Verfahren gegen das Gefühl</Leiste>
  </Bild>
)

const kinetose = (
  <Bild title="Reisekrankheit durch widersprüchliche Sinnesmeldungen">
    <circle cx="340" cy="160" r="62" fill="#f4d3bf" stroke={K} strokeWidth="4" /><circle cx="320" cy="146" r="7" fill={K} /><circle cx="360" cy="146" r="7" fill={K} /><path d="M314 190 q26 -16 52 0" fill="none" stroke={K} strokeWidth="5" />
    {([['Auge', 'sieht: Kabine ruht', 100, 70], ['Gleichgewicht', 'spürt: Bewegung', 580, 70], ['Muskeln, Haut', 'spüren: Druck', 340, 300]] as const).map(([t, u, x, y]) => <g key={t}><rect x={x - 92} y={y - 34} width="184" height="68" rx="10" fill={W} stroke={K} strokeWidth="2.5" /><Label x={x} y={y - 6} a="middle" b>{t}</Label><Label x={x} y={y + 17} a="middle" s={13}>{u}</Label><Pfeil from={[x + (340 - x) * 0.4, y + (160 - y) * 0.4]} to={[x + (340 - x) * 0.7, y + (160 - y) * 0.7]} c={P.red} w={5} /></g>)}
    <Tafel x={20} y={230} w={200} h={66} c={P.blue} t="Hilft" u="Horizont, frische Luft" /><Tafel x={460} y={230} w={200} h={66} c={P.red} t="Vermeiden" u="Kopfbewegungen" />
    <Leiste>Medikamente dagegen machen müde: für Piloten ungeeignet</Leiste>
  </Bild>
)

const rhythmus = (
  <Bild title="Körpertemperatur im Tagesverlauf mit Tief in den frühen Morgenstunden">
    <rect x="60" y="30" width="420" height="260" fill={W} stroke={K} strokeWidth="2.5" /><rect x="95" y="32" width="70" height="256" fill="#f6cabf" /><path d="M60 210 C100 260 130 262 165 244 C220 200 270 100 340 80 C400 70 440 120 480 190" fill="none" stroke={P.red} strokeWidth="5" />
    {[0, 6, 12, 18, 24].map((h, i) => <Label key={h} x={60 + i * 105} y={312} a="middle" s={13}>{`${h} h`}</Label>)}<Label x={130} y={52} a="middle" b s={13}>WOCL</Label><Label x={130} y={70} a="middle" s={12}>2 bis 6 Uhr</Label><Label x={360} y={60} a="middle" b s={13}>Körpertemperatur</Label>
    <Tafel x={494} y={30} w={176} h={66} c={P.blue} t="Innere Uhr" u="freilaufend ca. 25 h" /><Tafel x={494} y={108} w={176} h={66} c={P.ochre} t="Jetlag" u="ostwärts schwerer" /><Tafel x={494} y={186} w={176} h={66} c={P.moss} t="Zeitgeber" u="v. a. Tageslicht" />
    <Label x={270} y={346} a="middle" s={13}>Schematische Kurve. Schlaf besteht aus Zyklen von rund 90 Minuten.</Label>
  </Bild>
)

const fitness = (
  <Bild title="Gesundheit: Ernährung, Flüssigkeit, Bewegung und Tauchen">
    {([['Essen', ['regelmäßig;', 'Unterzucker stört', 'Konzentration']], ['Trinken', ['Durst kommt spät;', 'Austrocknung', 'macht müde']], ['Bewegung', ['Ausdauer hilft', 'Kreislauf und', 'Stressabbau']], ['Tauchen', ['vor dem Flug', 'Wartezeit:', '12 h bzw. 24 h']]] as const).map(([t, z], i) => <g key={t}><Karte x={16 + i * 165} y={160} w={153} h={120} t={t} z={[...z]} /><circle cx={92 + i * 165} cy="90" r="54" fill={['#f4dfb4', '#cfe0e4', '#d9e4c8', '#f6cabf'][i]} stroke={K} strokeWidth="3" /></g>)}
    <path d="M70 90 a22 24 0 1 0 44 0 q-10 -12 -22 -4 q-12 -8 -22 4z M92 84 q0 -18 12 -22" fill={P.red} stroke={K} strokeWidth="3" /><path d="M257 52 q34 44 0 66 q-34 -22 0 -66z" fill={P.blue} stroke={K} strokeWidth="3" /><path d="M386 110 l24 -34 20 18 20 -26" fill="none" stroke={K} strokeWidth="7" /><circle cx="448" cy="56" r="9" fill={K} /><path d="M560 90 q18 -18 36 0 t36 0" fill="none" stroke={P.blue} strokeWidth="6" />
    <Tafel x={20} y={298} w={640} h={60} c={P.red} t="Krank? Erkältung, Durchfall, Operation, neue Medikamente: erst fliegerärztlich klären" u="" />
  </Bild>
)

const aufmerksamkeit = (
  <Bild title="Arten der Aufmerksamkeit und Vigilanz">
    {([['Selektiv', ['eine Quelle,', 'der Rest wird', 'ausgeblendet']], ['Geteilt', ['mehrere Dinge,', 'Wechsel kostet', 'Leistung']], ['Vigilanz', ['Wachsamkeit über', 'lange Zeit,', 'sinkt bei Monotonie']]] as const).map(([t, z], i) => <Karte key={t} x={16 + i * 220} y={170} w={208} h={110} t={t} z={[...z]} />)}
    <circle cx="120" cy="90" r="50" fill="#f4dfb4" /><circle cx="120" cy="90" r="18" fill={P.red} />{[0, 1, 2].map(i => <Pfeil key={i} from={[340, 130]} to={[280 + i * 60, 46]} c={P.blue} w={5} />)}<path d="M480 60 H510 L530 100 L550 60 H640" fill="none" stroke={K} strokeWidth="3" /><Linie d="M480 120 C520 90 540 140 580 130 S620 140 640 142" c={P.ochre} w={4} />
    <Tafel x={20} y={296} w={640} h={60} c={P.red} t="Kanalisierte Aufmerksamkeit (tunnel vision): ein Problem, alles andere wird vergessen" u="" />
  </Bild>
)

const fehler = (
  <Bild title="Fehlerarten: Patzer, Versehen, Irrtum und Verstoß; Schweizer-Käse-Modell">
    {[0, 1, 2, 3].map(i => <g key={i}><path d={`M${90 + i * 110} 40 l50 -18 v190 l-50 18z`} fill="#f4dfb4" stroke={K} strokeWidth="3" /><ellipse cx={115 + i * 110} cy={[80, 132, 114, 122][i]} rx="10" ry="15" fill={K} /><ellipse cx={120 + i * 110} cy={[170, 70, 180, 60][i]} rx="8" ry="11" fill={K} /></g>)}
    <Pfeil from={[30, 66]} to={[560, 134]} c={P.red} w={5} /><Label x={574} y={140} b c={P.red}>Unfall</Label>
    <Tafel x={20} y={250} w={160} h={62} c={P.blue} t="Slip" u="falsch ausgeführt" /><Tafel x={186} y={250} w={160} h={62} c={P.ochre} t="Lapse" u="vergessen" /><Tafel x={352} y={250} w={150} h={62} c={P.red} t="Mistake" u="falscher Plan" /><Tafel x={508} y={250} w={158} h={62} c={K} t="Violation" u="absichtlich" />
    <Label x={340} y={342} a="middle" s={14} b>Regeln, Wissen, Routine: skill-, rule-, knowledge-based (Rasmussen)</Label><Label x={340} y={364} a="middle" s={13}>Unfall, wenn die Löcher aller Barrieren zusammentreffen.</Label>
  </Bild>
)

const situation = (
  <Bild title="Situationsbewusstsein in drei Stufen: wahrnehmen, verstehen, vorausdenken">
    {([['1 Wahrnehmen', 'Was ist da?', 40, 210], ['2 Verstehen', 'Was bedeutet es?', 240, 140], ['3 Vorausdenken', 'Was passiert gleich?', 440, 70]] as const).map(([t, u, x, y]) => <g key={t}><rect x={x} y={y} width="200" height={300 - y} fill={y === 70 ? '#cfe0e4' : '#f4dfb4'} stroke={K} strokeWidth="3" /><Label x={x + 100} y={y + 30} a="middle" b>{t}</Label><Label x={x + 100} y={y + 52} a="middle" s={13}>{u}</Label></g>)}
    <Tafel x={20} y={20} w={350} h={96} c={P.red} t="Verlustzeichen" u="verwirrt, fixiert, hinter dem Fluggerät" />
    <Label x={40} y={326} s={14} b>Mentales Modell: das Bild im Kopf, immer gegen die Realität prüfen.</Label><Label x={40} y={348} s={13}>Confirmation bias: Man sieht, was man erwartet.</Label>
  </Bild>
)

const entscheiden = (
  <Bild title="Entscheidungsprozess FOR-DEC als Kreislauf">
    {([['F', 'Facts', 'Fakten'], ['O', 'Options', 'Möglichkeiten'], ['R', 'Risks', 'Risiken, Nutzen'], ['D', 'Decide', 'entscheiden'], ['E', 'Execute', 'ausführen'], ['C', 'Check', 'prüfen']] as const).map(([b, t, u], i) => { const [x, y] = polar(240, 185, 138, i * 60).split(' ').map(Number); return <g key={b}><circle cx={x} cy={y} r="44" fill={i < 3 ? '#cfe0e4' : '#f4dfb4'} stroke={K} strokeWidth="3" /><Label x={x} y={y - 8} a="middle" b s={22}>{b}</Label><Label x={x} y={y + 12} a="middle" s={12}>{t}</Label><Label x={x} y={y + 27} a="middle" s={10}>{u}</Label></g> })}
    <Label x={240} y={190} a="middle" b>FOR-DEC</Label>
    <Tafel x={440} y={30} w={226} h={66} c={P.red} t="Zeitdruck" u="verengt die Auswahl" /><Tafel x={440} y={108} w={226} h={66} c={P.ochre} t="Verzerrungen" u="Get-there-itis" /><Tafel x={440} y={186} w={226} h={66} c={P.blue} t="Erst fliegen" u="dann entscheiden" /><Tafel x={440} y={264} w={226} h={66} c={P.moss} t="Plan B vorab" u="Umkehrpunkt festlegen" />
  </Bild>
)

const crm = (
  <Bild title="Kommunikation: Sender, Botschaft, Empfänger und Rückmeldung">
    {[100, 580].map((x, i) => <g key={x}><circle cx={x} cy="76" r="34" fill={i ? P.moss : P.blue} /><path d={`M${x - 52} 180 q0 -70 52 -70 t52 70z`} fill={i ? P.moss : P.blue} /><Label x={x} y={206} a="middle" b>{i ? 'Empfänger' : 'Sender'}</Label></g>)}
    <Pfeil from={[180, 80]} to={[500, 80]} c={P.ochre} w={8} /><Label x={340} y={62} a="middle" b>Botschaft: Wort, Ton, Geste</Label><Pfeil from={[500, 140]} to={[180, 140]} c={P.red} w={8} /><Label x={340} y={166} a="middle" b>Rückmeldung (readback)</Label>
    <Karte x={20} y={226} w={206} h={120} t="Briefing" z={['Plan, Rollen,', 'Abbruchkriterien,', 'Passagiere einweisen']} /><Karte x={237} y={226} w={206} h={120} t="Assertiveness" z={['Bedenken klar', 'aussprechen, sachlich,', 'ohne Aggression']} /><Karte x={454} y={226} w={206} h={120} t="Cockpit-Gefälle" z={['zu steil: keiner', 'widerspricht;', 'zu flach: unklar']} />
  </Bild>
)

const haltungen = (
  <Bild title="Fünf gefährliche Haltungen und ihre Gegenmittel">
    {([['Anti-Authority', '„Regeln sind nichts für mich“', 'Regeln haben Gründe'], ['Impulsivity', '„Schnell etwas tun!“', 'Erst denken'], ['Invulnerability', '„Mir passiert nichts“', 'Es kann mich treffen'], ['Macho', '„Ich zeig es euch“', 'Risiko ist töricht'], ['Resignation', '„Kann man nichts machen“', 'Ich kann etwas tun']] as const).map(([t, a, g], i) => <g key={t}><rect x="20" y={20 + i * 68} width="150" height="56" rx="8" fill={P.red} /><Label x={95} y={54 + i * 68} a="middle" b c={W} s={14}>{t}</Label><Label x={186} y={54 + i * 68} s={14}>{a}</Label><Pfeil from={[420, 48 + i * 68]} to={[448, 48 + i * 68]} w={4} /><rect x="456" y={20 + i * 68} width="204" height="56" rx="8" fill={P.moss} /><Label x={558} y={54 + i * 68} a="middle" b c={W} s={14}>{g}</Label></g>)}
    <Label x={340} y={374} a="middle" s={13}>Persönlichkeit ist stabil, Verhalten und Einstellungen lassen sich ändern.</Label>
  </Bild>
)

const stress = (
  <Bild title="Yerkes-Dodson-Kurve: Leistung in Abhängigkeit von der Aktivierung">
    <rect x="60" y="30" width="420" height="270" fill={W} stroke={K} strokeWidth="2.5" /><path d="M70 290 C150 260 180 80 270 76 C360 80 390 260 470 290" fill="none" stroke={P.blue} strokeWidth="6" /><path d="M270 30 V300" stroke={P.soft} strokeDasharray="6 5" />
    <Label x={120} y={326} a="middle" b s={13}>Unterforderung</Label><Label x={270} y={326} a="middle" b s={13}>Optimum</Label><Label x={420} y={326} a="middle" b s={13}>Überlastung</Label><Label x={70} y={52} b s={13}>Leistung</Label><Label x={480} y={352} a="end" s={13}>Aktivierung (arousal)</Label>
    <Tafel x={494} y={30} w={176} h={66} c={P.red} t="Akut" u="Adrenalin, Tunnelblick" /><Tafel x={494} y={108} w={176} h={66} c={P.ochre} t="Chronisch" u="Erschöpfung" /><Tafel x={494} y={186} w={176} h={66} c={P.moss} t="Abbauen" u="Schlaf, Pausen, Plan" />
    <Label x={60} y={372} s={13}>Alarm, Widerstand, Erschöpfung (Selye)</Label>
  </Bild>
)

const automation = (
  <Bild title="Automatisierung: Pilot überwacht, System steuert; Modusbewusstsein">
    <rect x="30" y="40" width="200" height="130" rx="12" fill="#2d3e4f" /><Label x={130} y={84} a="middle" b c={W}>Autopilot</Label>{['HDG', 'ALT', 'IAS'].map((t, i) => <g key={t}><rect x={48 + i * 58} y="108" width="50" height="34" rx="6" fill={i < 2 ? P.moss : '#59666f'} /><Label x={73 + i * 58} y={130} a="middle" b c={W} s={13}>{t}</Label></g>)}
    <circle cx="560" cy="80" r="32" fill={P.blue} /><path d="M510 170 q0 -58 50 -58 t50 58z" fill={P.blue} /><Pfeil from={[240, 80]} to={[500, 80]} c={P.ochre} w={6} /><Pfeil from={[500, 130]} to={[240, 130]} c={P.red} w={6} /><Label x={370} y={66} a="middle" b s={14}>Anzeigen, Modi</Label><Label x={370} y={156} a="middle" b s={14}>Eingaben, Überwachung</Label>
    <Karte x={20} y={196} w={206} h={120} t="Vorteile" z={['entlastet, genau,', 'ermüdet nicht,', 'Platz zum Denken']} /><Karte x={237} y={196} w={206} h={120} t="Ironien" z={['weniger Übung,', 'schwache Überwachung,', 'Überraschungen']} /><Karte x={454} y={196} w={206} h={120} t="Dagegen" z={['Modus ansagen,', 'von Hand üben,', 'bei Zweifel abschalten']} />
    <Leiste>Immer wissen: Was macht er gerade, und was als Nächstes?</Leiste>
  </Bild>
)

export const mensch2Bilder: Record<string, ReactNode> = { hf_tem: tem, hf_kultur: kultur, hf_atmung: atmung, hf_kreislauf: kreislauf, hf_hypoxie: hypoxie, hf_auge: auge, hf_ohr: ohr, hf_illusion: illusion, hf_kinetose: kinetose, hf_rhythmus: rhythmus, hf_fitness: fitness, hf_aufmerk: aufmerksamkeit, hf_fehler: fehler, hf_situation: situation, hf_entscheid: entscheiden, hf_crm: crm, hf_haltung: haltungen, hf_stress: stress, hf_auto: automation }
