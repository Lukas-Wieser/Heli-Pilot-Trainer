/** Allgemeiner Einflug in die Platzrunde, je nachdem auf welcher Seite des Platzes man ankommt. */
const fm = { label: 'fliegermagazin, Wie fliegt man eine Platzrunde?', url: 'https://www.fliegermagazin.de/wissen/platzrunde-wie-fliegt-man-richtig-am-flugplatz/' }
const ak = { label: 'aerokurier, Anflug zur Landung', url: 'https://www.aerokurier.de/praxis/gedraengel-in-der-platzrunde-anflug-zur-landung/' }
const sky = { label: 'SKYbrary, Uncontrolled Aerodromes', url: 'https://skybrary.aero/articles/uncontrolled-aerodromes-procedures' }
const daec = { label: 'DAeC/BWLV, Platzrunden', url: 'https://www.daec.de/media/files/Dateien/Verband/Bundesausschuss_Flugsicherheit/FoB-Platzrunden_BA_Flusi_und_BWLV_Stand_12.9.24.pdf' }

/** Flugwege im Schema: [längs in Startrichtung, quer zur Seite der Platzrunde] */
export const paths = {
  begin: [[290, 150], [70, 150]],
  side: [[130, 280], [0, 150], [-90, 150]],
  reverse: [[-290, 60], [-215, 235], [-180, 262], [100, 262], [118, 245], [23, 150], [-70, 150]],
  around: [[-110, -160], [-250, -130], [-290, -60], [-290, 60], [-215, 235], [-180, 262], [100, 262], [118, 245], [23, 150], [-70, 150]],
  over: [[-30, -160], [-30, 215], [5, 262], [55, 262], [-57, 150], [-120, 150]],
  middle: [[35, -160], [35, 115], [15, 142], [-10, 150], [-95, 150]],
  crosswind: [[105, -160], [165, -10], [165, 150], [75, 150]],
} satisfies Record<string, [number, number][]>
export type EntryPath = keyof typeof paths

const final = 'Direkt in den Endanflug', base = 'Direkt in den Queranflug', sink = 'Im Sinkflug von oben in den Gegenanflug'
const crosswind = 'Direkt in den Querabflug'
const over = 'Den Platz mindestens 500 ft über der Platzrunde überfliegen, außerhalb sinken, dann in den Gegenanflug'
const around = 'Weiträumig außen um die Platzrunde herum, dann in den Gegenanflug'

export type EntryCase = 'begin' | 'side' | 'opposite' | 'final'
interface Way { answer: string; path: EntryPath; why: string; source: { label: string; url: string } }
export interface Entry {
  /** Richtung, aus der man kommt: Winkel zur Pistenrichtung, positiv zur Seite der Platzrunde */
  bearing: number
  /** Richtige Wege; je Aufgabe wird einer davon angeboten */
  ways: Way[]
  wrong: string[]
}
const notCrosswind = 'Vom Querabflug wird abgeraten: Dort steigen startende Flugzeuge gerade auf Platzrundenhöhe.'
export const entries: Record<EntryCase, Entry> = {
  begin: {
    bearing: 0, wrong: [over, final, sink],
    ways: [{ answer: 'Geradeaus in den Beginn des Gegenanflugs', path: 'begin', source: fm, why: 'Du kommst dort an, wo der Gegenanflug beginnt, und fliegst schon ungefähr in seine Richtung.' }],
  },
  side: {
    bearing: 90, wrong: [over, final, sink],
    ways: [{ answer: 'Im 45-Grad-Winkel in die Mitte des Gegenanflugs', path: 'side', source: ak, why: 'Du kommst von der Seite der Platzrunde. Mit 45 Grad siehst du den Verkehr und brauchst nur eine kleine Kurve.' }],
  },
  opposite: {
    bearing: 270, wrong: [crosswind, final, sink],
    ways: [
      { answer: around, path: 'around', source: daec, why: `Du kommst von der Gegenseite, außen herum ist am vorsichtigsten. Bei wenig Verkehr geht auch: auf Platzrundenhöhe über die Platzmitte in den Gegenanflug. ${notCrosswind}` },
      { answer: 'Auf Platzrundenhöhe über die Platzmitte, dann in den Gegenanflug', path: 'middle', source: sky, why: `Das ist in Ordnung, wenn im Gegenanflug kein Verkehr stört. Du musst schon vor dem Platz auf Platzrundenhöhe sein. Vorsichtiger ist es weiträumig außen herum. ${notCrosswind}` },
      { answer: over, path: 'over', source: sky, why: `Sinken erst weit außerhalb, nie von oben in die Platzrunde. Vorsichtiger ist es weiträumig außen herum. ${notCrosswind}` },
    ],
  },
  final: {
    bearing: 180, wrong: [final, base, sink],
    ways: [{ answer: around, path: 'reverse', source: fm, why: 'Du kommst aus der Gegenrichtung zum Gegenanflug. Überfliegen mindestens 500 ft über der Platzrunde geht auch. Ein Direktanflug braucht eine Absprache.' }],
  },
}
