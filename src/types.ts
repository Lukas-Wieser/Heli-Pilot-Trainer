export interface Subject { id: string; name: string; heli?: boolean }
/** Antworten: Index 0 ist immer die richtige, die App mischt beim Anzeigen. */
/** photo: Wolkenbild aus assets/wolken, zu dem gefragt wird. */
export interface Question { nr: number; id: string; s: string; t: string; q: string; a: string[]; e: string; photo?: string }
export interface Card { id: string; s: string; t: string; q: string; a: string; /** fehlt, wenn die Antwort schon englisch oder sprachneutral ist */ en?: string }

export interface InfoCard { nr: number; title: string; points: string[]; text?: string; fig?: string; model?: 'vollgelenkig' | 'halbstarr' | 'lagerlos'; tip?: string; /** Knopf zum Trainer: true = Halbkreisflug */ trainer?: true | 'qcodes' | 'wolken' }
export type Step = { card: InfoCard } | { quiz: string }
export interface Chapter { id: string; s: string; title: string; intro: string; short?: boolean; shuffle?: boolean; steps: Step[] }
