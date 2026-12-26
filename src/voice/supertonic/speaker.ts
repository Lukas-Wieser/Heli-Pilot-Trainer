import { loadTextToSpeech, loadVoiceStyle, setOrt } from './helper.js'
import { browserSpeaker, Speaker } from '../engines'
import { ENGLISH, sentences } from '../speakable'

// Modell: Supertonic 3 (OpenRAIL-M), fester Stand
const MODEL = 'https://huggingface.co/supertone-oss-archive/supertonic-3/resolve/aafc6e32416a594460b32413efc49d7fe4ce6d46'
const ORT = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/'
const STEPS = 5, SPEED = 1.1, PAUSE = 0.15

type Status = (text: string) => void

export const STYLES = ['F1', 'F2', 'F3', 'F4', 'F5', 'M1', 'M2', 'M3', 'M4', 'M5']
const FILES = ['tts.json', 'unicode_indexer.json', 'duration_predictor.onnx', 'text_encoder.onnx', 'vector_estimator.onnx', 'vocoder.onnx']
const modelUrl = (file: string) => `${MODEL}/onnx/${file}`
const styleUrl = (name: string) => `${MODEL}/voice_styles/${name}.json`

// Ersatz, falls der Browser-Cache fehlt oder voll ist (dann nur bis zum Neuladen)
const memory = new Map<string, Blob>()
const openCache = () => globalThis.caches?.open('supertonic-3').catch(() => undefined)

async function stored(url: string): Promise<Response | undefined> {
  const blob = memory.get(url)
  return blob ? new Response(blob) : (await openCache())?.match(url)
}

/** Holt eine Datei einmal und behält sie im Browser-Cache (braucht localhost oder https). */
async function cached(url: string, status: Status): Promise<Response> {
  const hit = await stored(url)
  if (hit) return hit
  const res = await fetch(url)
  if (!res.ok || !res.body) throw new Error(`${res.status} bei ${url}`)
  const total = Number(res.headers.get('content-length')) || 0
  const chunks: Uint8Array<ArrayBuffer>[] = []
  let got = 0
  for (const reader = res.body.getReader();;) {
    const { done, value } = await reader.read()
    if (done) break
    chunks.push(value); got += value.length
    if (total > 1e6) status(`Lade ${url.split('/').pop()}: ${Math.round(got / 1e6)} von ${Math.round(total / 1e6)} MB`)
  }
  const blob = new Blob(chunks)
  const kept = await (await openCache())?.put(url, new Response(blob)).then(() => true, () => false)
  if (!kept) memory.set(url, blob)
  return new Response(blob)
}

/** Liegt das Sprachmodell schon auf dem Gerät? Lädt selbst nichts. */
export async function isDownloaded(): Promise<boolean> {
  for (const f of FILES) if (!await stored(modelUrl(f))) return false
  return true
}

let downloading: Promise<void> | undefined
let report: Status = () => {}

/** Lädt Modell und alle Stimmen; nur auf ausdrücklichen Wunsch (Button). */
export function download(status: Status): Promise<void> {
  report = status // nach einem Ansichtswechsel meldet der laufende Download an die neue Anzeige
  return downloading ??= (async () => {
    for (const url of [...FILES.map(modelUrl), ...STYLES.map(styleUrl)]) await cached(url, t => report(t))
  })().finally(() => { downloading = undefined })
}

export const isDownloading = () => !!downloading

let engine: Promise<any> | undefined
let chip = '' // womit das Modell rechnet, für die Meldung bei Pausen
const styles: Record<string, Promise<any>> = {}

async function createEngine(status: Status) {
  status('Lade Sprachmodell …')
  const gpu = !!(await (navigator as any).gpu?.requestAdapter().catch(() => null))
  const ort = await import(/* @vite-ignore */ `${ORT}ort.${gpu ? 'webgpu' : 'wasm'}.min.mjs`)
  ort.env.wasm.wasmPaths = ORT
  setOrt(ort)
  chip = gpu ? 'Grafikchip' : 'Prozessor'
  // helper.js erwartet Pfade; Dateien vorher laden und als lokale URLs anbieten
  const urls: Record<string, string> = {}
  for (const f of FILES) urls[f] = URL.createObjectURL(await (await cached(modelUrl(f), status)).blob())
  const realFetch = window.fetch
  const realCreate = ort.InferenceSession.create
  window.fetch = (input, init) => realFetch(typeof input === 'string' && input.startsWith('model:/') ? urls[input.slice(7)] : input, init)
  ort.InferenceSession.create = (path: string, options: unknown) => realCreate.call(ort.InferenceSession, urls[path.slice(7)], options)
  try {
    status('Starte Sprachmodell …')
    const { textToSpeech } = await loadTextToSpeech('model:', { executionProviders: [gpu ? 'webgpu' : 'wasm'] })
    return textToSpeech
  } finally {
    window.fetch = realFetch
    ort.InferenceSession.create = realCreate
    Object.values(urls).forEach(URL.revokeObjectURL)
  }
}

async function voiceStyle(name: string, status: Status) {
  const url = URL.createObjectURL(await (await cached(styleUrl(name), status)).blob())
  try { return await loadVoiceStyle([url]) } finally { URL.revokeObjectURL(url) }
}

/** Stille am Anfang und Ende abschneiden (40 ms Rand bleiben). */
export function trim(wav: ArrayLike<number>, rate: number, threshold = 0.01): Float32Array {
  const all = Float32Array.from(wav)
  let a = 0, b = all.length - 1
  while (a < all.length && Math.abs(all[a]) < threshold) a++
  while (b > a && Math.abs(all[b]) < threshold) b--
  const margin = Math.round(rate * 0.04)
  return all.subarray(Math.max(0, a - margin), Math.min(all.length, b + margin + 1))
}

/** Lokale Stimme; bei Fehlern liest die Browser-Stimme weiter. */
export function supertonicSpeaker(style: string, status: Status, fallbackVoice?: string): Speaker {
  const fallback = browserSpeaker(fallbackVoice)
  const audio = new AudioContext()
  let run = 0
  const sources = new Set<AudioBufferSourceNode>()
  const silence = () => { sources.forEach(s => s.stop()); sources.clear() }
  let queue: Promise<unknown> = Promise.resolve() // das Modell rechnet nur einen Satz gleichzeitig

  return {
    say(input, done) {
      const parts = sentences(input)
      const mine = ++run
      silence()
      fallback.stop()
      const generate = (text: string) => {
        const job = queue.then(async () => {
          if (mine !== run) return undefined
          engine ??= createEngine(status).catch(e => { engine = undefined; throw e })
          const tts = await engine
          styles[style] ??= voiceStyle(style, status)
          const english = text.startsWith(ENGLISH)
          const { wav } = await tts.call(english ? text.slice(1) : text, english ? 'en' : 'de', await styles[style], STEPS, SPEED)
          return { samples: trim(wav, tts.sampleRate), rate: tts.sampleRate as number }
        })
        queue = job.catch(() => {})
        return job
      }
      // Sätze werden auf der Zeitachse der Audio-Ausgabe eingeplant. Die Übergänge hängen so nicht
      // am Hauptthread, den das Berechnen des nächsten Satzes blockiert.
      let end = 0
      let played = Promise.resolve()
      const schedule = ({ samples, rate }: { samples: Float32Array, rate: number }) => {
        const buffer = audio.createBuffer(1, samples.length, rate)
        buffer.getChannelData(0).set(samples)
        const source = audio.createBufferSource()
        source.buffer = buffer
        source.connect(audio.destination)
        const start = Math.max(audio.currentTime + 0.05, end)
        end = start + buffer.duration + PAUSE
        sources.add(source)
        played = new Promise(resolve => { source.onended = () => { sources.delete(source); resolve() } })
        source.start(start)
      }
      const finished = async () => {
        await played
        await new Promise(resolve => setTimeout(resolve, PAUSE * 1000))
      }
      void (async () => {
        let i = 0
        try {
          // ohne vorherigen Download nie selbst laden
          if (!engine && !await isDownloaded()) {
            if (mine !== run) return
            status('Natürliche Stimme noch nicht heruntergeladen (siehe „Stimme“), nutze Browser-Stimme.')
            fallback.say(parts, done)
            return
          }
          // alle Sätze nacheinander erzeugen, ohne auf die Wiedergabe zu warten
          for (; i < parts.length && mine === run; i++) {
            const speech = await generate(parts[i])
            if (!speech || mine !== run) return
            await audio.resume()
            if (mine !== run) return
            const late = i > 0 && audio.currentTime > end
            schedule(speech)
            if (i === 0 || late) status(late
              ? `🔊 liest vor (Mikrofon pausiert). Pause, weil das Gerät (${chip}) die Stimme langsamer berechnet, als sie spricht.`
              : '🔊 liest vor (Mikrofon pausiert)')
            await new Promise(resolve => setTimeout(resolve)) // Oberfläche zwischendurch reagieren lassen
          }
          await finished()
          if (mine === run) done()
        } catch (e) {
          console.error(e)
          await finished() // bereits eingeplante Sätze zu Ende sprechen
          if (mine !== run) return
          status('Natürliche Stimme nicht verfügbar, nutze Browser-Stimme.')
          fallback.say(parts.slice(i), done)
        }
      })()
    },
    stop() { run++; silence(); fallback.stop() },
  }
}
