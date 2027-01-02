export const loadTextToSpeech: (dir: string, options?: object) => Promise<{ textToSpeech: any }>
export const loadVoiceStyle: (paths: string[]) => Promise<any>
export const setOrt: (runtime: unknown) => void
export const seeded: (seed: number) => () => number
