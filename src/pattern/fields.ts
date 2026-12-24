/**
 * Plätze für den Platzrundentrainer. Jede Angabe hier stammt aus der verlinkten Quelle (abgerufen 24.12.2026).
 * Nichts ergänzen, was dort nicht steht. Gerechnet und gezeichnet wird schematisch: Pistenrichtung = Kennung × 10.
 */
export interface Field {
  icao: string; name: string
  runways: [number, number]
  /** Pistenkennung → Platzrundenrichtung */
  dir: Record<number, 'Links' | 'Rechts'>
  /** Was die Quelle zur Lage der Platzrunde sagt; daraus folgt die Richtung. */
  side: string
  /** Platzrundenhöhe in ft MSL, fehlt wenn die Quelle keine nennt. */
  altitude?: { msl: number; how: string; elevation: number; agl: number; circuit?: string }
  note: string
  /** Vom Platz veröffentlichte Einflüge. Fehlen sie, gilt im Trainer das allgemeine Verfahren (entry.ts). */
  arrivals?: { options: string[]; routes: { runway: number; from: 'Norden' | 'Süden'; answer: number }[]; how: string }
  source: { label: string; url: string }
}

const aip = (icao: string, path: string) => ({ label: `AIP Austria ${icao}`, url: `https://eaip.austrocontrol.at/lo/${path}/PART_3/AD_2/SRY/AD_2_${icao}/LO_AD_2_${icao}_en.pdf` })

export const fields: Field[] = [
  {
    icao: 'LOAN', name: 'Wiener Neustadt Ost', runways: [9, 27], dir: { 9: 'Links', 27: 'Rechts' },
    side: 'Platzrunde B (1500 ft) liegt nördlich der Piste.',
    altitude: { msl: 1500, elevation: 896, agl: 600, circuit: 'Platzrunde B', how: 'Die AIP nennt für Platzrunde B 1500 ft MSL (Platzhöhe 896 ft). Platzrunde A liegt bei mindestens 2000 ft, die Nachtplatzrunde N bei mindestens 2500 ft.' },
    note: 'Laut AIP fliegen Hubschrauber hier wie Flächenflugzeuge. Anflüge aus Norden kommen über Pulverturm (1500 ft) in Platzrunde B.',
    arrivals: {
      options: ['Über Pulverturm (1500 ft) in Platzrunde B', 'Über O und M (mindestens 2000 ft) in Platzrunde A', 'Über O, M und L (M mindestens 2000 ft) in Platzrunde A', 'Direkt in den Endanflug'],
      routes: [{ runway: 9, from: 'Norden', answer: 0 }, { runway: 27, from: 'Norden', answer: 0 }, { runway: 9, from: 'Süden', answer: 1 }, { runway: 27, from: 'Süden', answer: 2 }],
      how: 'Laut AIP: aus Norden über Pulverturm in Platzrunde B, aus Süden über O und M in Platzrunde A, für Piste 27 zusätzlich über L. Vor dem Einflug in die RMZ rechtzeitig melden.',
    },
    source: aip('LOAN', '261224'),
  },
  {
    icao: 'LOLH', name: 'Hofkirchen', runways: [8, 26], dir: { 8: 'Rechts', 26: 'Links' },
    side: 'Die Motorplatzrunde liegt südlich des Platzes (nördlich nur für Werkstattflüge).',
    altitude: { msl: 2000, elevation: 1175, agl: 800, how: 'Platzhöhe 1175 ft plus 800 ft über Grund = 1975 ft, rund 2000 ft MSL.' },
    note: 'Überflug von Hofkirchen im Traunkreis, Niederneukirchen und Weichstetten meiden.',
    source: aip('LOLH', '261002'),
  },
  {
    icao: 'LOKF', name: 'Feldkirchen/Ossiacher See', runways: [2, 20], dir: { 2: 'Links', 20: 'Rechts' },
    side: 'Die Platzrunde für Motorflug liegt westlich des Platzes (Segelflug östlich).',
    altitude: { msl: 2700, elevation: 1706, agl: 1000, how: 'Platzhöhe 1706 ft plus 1000 ft über Grund = 2706 ft, rund 2700 ft MSL.' },
    note: 'Ossiacher See und Stadt Feldkirchen mindestens 1500 ft über Grund überfliegen. PPR.',
    source: aip('LOKF', '261002'),
  },
  {
    icao: 'LOIJ', name: 'St. Johann in Tirol', runways: [13, 31], dir: { 13: 'Links', 31: 'Rechts' },
    side: 'Der Platz schreibt „Piste 31 rechts“. Für Piste 13 ist nichts Abweichendes angegeben (SERA.3225: dann links).',
    altitude: { msl: 4000, elevation: 2200, agl: 1800, how: 'Der Fliegerclub nennt für beide Richtungen 4000 ft (Platzhöhe 670 m, rund 2200 ft).' },
    note: 'Meldepunkte: Ellmau und Schwarzsee 5000 ft, Griesenau, Erpfendorf und Fieberbrunn 4500 ft.',
    source: { label: 'Fliegerclub St. Johann, An- und Abflug', url: 'https://www.loij.at/home/an-abflug/' },
  },
  {
    icao: 'LOIH', name: 'Hohenems', runways: [5, 23], dir: { 5: 'Links', 23: 'Rechts' },
    side: 'Die Platzrunde für Motorflug liegt nordwestlich der Piste (Segelflug südöstlich).',
    note: 'Hubschrauber ordnen sich bei An- und Abflug in die Platzrunde ein.',
    arrivals: {
      options: ['Über Whiskey, mindestens 3000 ft', 'Über Echo, mindestens 3000 ft', 'Über Sierra, mindestens 3000 ft', 'Über Sierra, mindestens 3500 ft'],
      routes: [{ runway: 5, from: 'Norden', answer: 0 }, { runway: 23, from: 'Norden', answer: 1 }, { runway: 5, from: 'Süden', answer: 2 }, { runway: 23, from: 'Süden', answer: 3 }],
      how: 'Aus Norden: Piste 05 über Whiskey, Piste 23 über Echo. Aus Süden immer über Sierra, für Piste 05 mindestens 3000 ft, für Piste 23 mindestens 3500 ft. Funkkontakt spätestens 2 Minuten vor dem Meldepunkt.',
    },
    source: { label: 'LOIH Lokale Verfahren', url: 'https://www.loih.at/daten/LOIH_Anflugverfahren.pdf' },
  },
]

export const lowi = { label: 'AIP Austria LOWI', url: 'https://eaip.austrocontrol.at/lo/261224/PART_3/AD_2/PRI/AD_2_LOWI/LO_AD_2_LOWI_en.pdf' }
