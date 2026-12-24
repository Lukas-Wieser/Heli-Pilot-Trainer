import { Bild, Label, P } from './illustrations-basis'
import fotos from './content/wolken-fotos.json'

// Freie Fotos: <typ>.jpg von Wikimedia Commons, quadratisch zugeschnitten; <typ>-2.jpg unverändert von NOAA (Ns und Sc gerendert mit scripts/wolkenschicht.py); Urheber und Lizenz in content/wolken-fotos.json
const bilder = import.meta.glob('./assets/wolken/*.jpg', { eager: true, import: 'default' }) as Record<string, string>

/** Stockwerke mit Höhen für mittlere Breiten (WMO), je drei Kacheln. */
const reihen = [
  { stufe: 'Hoch', hoehe: '16 500–45 000 ft · 5–13 km', c: P.blue, kacheln: [
    ['cirrus', 'Cirrus (Ci)', 'weiße Fasern, oft Haken'],
    ['cirrocumulus', 'Cirrocumulus (Cc)', 'kleinste Körner, ohne Schatten'],
    ['cirrostratus', 'Cirrostratus (Cs)', 'Schleier, oft mit Halo'],
  ] },
  { stufe: 'Mittel', hoehe: '6500–23 000 ft · 2–7 km', c: P.ochre, kacheln: [
    ['altocumulus', 'Altocumulus (Ac)', 'Ballen mit Schatten'],
    ['altostratus', 'Altostratus (As)', 'Sonne wie durch Mattglas'],
    ['nimbostratus', 'Nimbostratus (Ns)', 'dunkel, Dauerregen'],
  ] },
  { stufe: 'Tief', hoehe: '0–6500 ft · 0–2 km', c: P.moss, kacheln: [
    ['stratocumulus', 'Stratocumulus (Sc)', 'große Ballen und Walzen'],
    ['stratus', 'Stratus (St)', 'graue Decke, Niesel'],
    ['cumulus', 'Cumulus (Cu)', 'flache Basis, Quellkuppen'],
  ] },
  { stufe: 'Gewitter und Sonderformen', hoehe: '', c: P.red, kacheln: [
    ['cumulonimbus', 'Cumulonimbus (Cb)', 'Turm mit Amboss, Gewitter'],
    ['lenticularis', 'Lenticularis', 'Linsenform, oft am Berg'],
    ['mammatus', 'Mamma (Mammatus)', 'Beutel an der Unterseite'],
  ] },
]

const H = 292

export const wolkenBilder = {
  'wolken-typen': (
    <Bild title="Die zehn Wolkengattungen nach Stockwerken, dazu Lenticularis und Mamma" h={reihen.length * H + 44}>
      {reihen.map((r, i) => (
        <g key={r.stufe} transform={`translate(0 ${i * H})`}>
          <rect x="5" y="8" width="6" height="24" fill={r.c} />
          <Label x={20} y={27} b s={19}>{r.stufe}</Label>
          <Label x={675} y={27} a="end" s={17} c={P.soft}>{r.hoehe}</Label>
          {r.kacheln.map(([datei, name, merkmal], j) => (
            <g key={datei} transform={`translate(${5 + j * 225} 38)`}>
              <image href={bilder[`./assets/wolken/${datei}.jpg`]} width="220" height="220" />
              <Label x={110} y={238} a="middle" b s={17}>{name}</Label>
              <Label x={110} y={255} a="middle" s={14} c={P.soft}>{merkmal}</Label>
            </g>
          ))}
        </g>
      ))}
      <Label x={340} y={reihen.length * H + 28} a="middle" s={14} c={P.soft}>Höhen für mittlere Breiten. Cu und Cb wachsen weit über das tiefe Stockwerk hinaus.</Label>
    </Bild>
  ),
}

/** Bildnachweis, den die Lizenzen der Fotos verlangen. */
export const Bildnachweis = () => (
  <details className="fact">
    <summary>Bildnachweis (Wikimedia Commons: zugeschnitten, teils Helligkeit und Kontrast angepasst; NOAA)</summary>
    <ul>
      {fotos.map(f => (
        <li key={f.typ}>{f.name}: <a href={f.seite} target="_blank" rel="noreferrer">{f.titel}</a>, {f.urheber}, {f.lizenzUrl ? <a href={f.lizenzUrl} target="_blank" rel="noreferrer">{f.lizenz}</a> : f.lizenz}</li>
      ))}
      <li>Nimbostratus und Stratocumulus (erstes Bild): eigene 3D-Renderings, keine Fotos</li>
    </ul>
  </details>
)
