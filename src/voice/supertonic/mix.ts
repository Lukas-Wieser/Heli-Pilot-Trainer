/** Eigene Mischstimme aus zwei Supertonic-Stimmen, mit eigenem Tempo und festem Seed. */
export const MIX = { id: 'M5+M1', label: 'Mann, neu (Mischung aus 5 und 1)', parts: ['M5', 'M1'] as const }

export const voiceSettingsFor = (name: string): { speed: number; seed?: number } =>
  name === MIX.id ? { speed: 1.12, seed: 42 } : { speed: 1.1 }

const mean = (a: any, b: any): any => Array.isArray(a) ? a.map((x, i) => mean(x, b[i])) : (a + b) / 2

/** Mittelt die Style-Werte ttl und dp zweier Stimmen 50:50. */
export function mixStyles(a: any, b: any) {
  const blend = (key: 'style_ttl' | 'style_dp') => ({ ...a[key], data: mean(a[key].data, b[key].data) })
  return { style_ttl: blend('style_ttl'), style_dp: blend('style_dp') }
}
