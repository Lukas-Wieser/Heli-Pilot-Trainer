import { loadTextToSpeech, loadVoiceStyle, setOrt } from './helper.js'
import { enough } from './ahead'
import { MIX, mixStyles, voiceSettingsFor } from './mix'
import { browserSpeaker, Speaker } from '../engines'
import { ENGLISH, sentences } from '../speakable'
import queueSource from './queue.js?raw'

// Modell: Supertonic 3 (OpenRAIL-M), fester Stand
const MODEL = 'https://huggingface.co/supertone-oss-archive/supertonic-3/resolve/aafc6e32416a594460b32413efc49d7fe4ce6d46'
const ORT = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/'
const STEPS = 5, PAUSE = 0.15
const RATE = 44100 // Abtastrate des Modells (tts.json)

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
  status('⏳ Lade Sprachmodell …')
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
    status('⏳ Starte Sprachmodell …')
    const { textToSpeech } = await loadTextToSpeech('model:', { executionProviders: [gpu ? 'webgpu' : 'wasm'] })
    return textToSpeech
  } finally {
    window.fetch = realFetch
    ort.InferenceSession.create = realCreate
    Object.values(urls).forEach(URL.revokeObjectURL)
  }
}

async function voiceStyle(name: string, status: Status) {
  const load = async (n: string) => (await cached(styleUrl(n), status)).json()
  // die Mischstimme entsteht auf dem Gerät aus zwei schon geladenen Stimmen
  const data = name === MIX.id ? mixStyles(await load(MIX.parts[0]), await load(MIX.parts[1])) : await load(name)
  const url = URL.createObjectURL(new Blob([JSON.stringify(data)]))
  try {
    const style = await loadVoiceStyle([url])
    style.seed = voiceSettingsFor(name).seed
    return style
  } finally { URL.revokeObjectURL(url) }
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

/** Ausgabe im Audio-Thread; Sätze werden angehängt und nacheinander gespielt (queue.js). */
async function openQueue(audio: AudioContext) {
  const url = URL.createObjectURL(new Blob([queueSource], { type: 'text/javascript' }))
  try { await audio.audioWorklet.addModule(url) } finally { URL.revokeObjectURL(url) }
  const node = new AudioWorkletNode(audio, 'speech-queue', { numberOfInputs: 0, outputChannelCount: [1] })
  node.connect(audio.destination)
  return node
}

// Fertig berechnete Sätze: was vorbereitet oder gerade gehört wurde, kostet beim Abspielen nichts mehr
const made = new Map<string, Float32Array>()
const KEEP = 5 * 60 * RATE // höchstens fünf Minuten
let kept = 0
function keep(key: string, samples: Float32Array) {
  made.set(key, samples)
  kept += samples.length
  for (const [k, v] of made) {
    if (kept <= KEEP) break
    made.delete(k)
    kept -= v.length
  }
}

// auf diesem Gerät gemessen, gilt auch für den nächsten Text
let factor = 1 // Rechenzeit je Sekunde Sprache
let perChar = 0.065 // Sekunden Sprache je Zeichen
const MAX_WAIT = 45 // länger wird vor dem Start nicht gerechnet, auch wenn dann Pausen bleiben

/** Lokale Stimme; bei Fehlern liest die Browser-Stimme weiter. */
export function supertonicSpeaker(style: string, status: Status, fallbackVoice?: string): Speaker {
  const fallback = browserSpeaker(fallbackVoice)
  const audio = new AudioContext({ sampleRate: RATE })
  let run = 0
  let output: Promise<AudioWorkletNode> | undefined
  let lastId = 0
  const silence = () => { output?.then(node => node.port.postMessage(null), () => {}) }
  let queue: Promise<unknown> = Promise.resolve() // das Modell rechnet nur einen Satz gleichzeitig
  const key = (text: string) => `${style}\n${text}`
  const pause = () => new Promise(resolve => setTimeout(resolve)) // Oberfläche zwischendurch reagieren lassen
  const paint = () => new Promise(resolve => setTimeout(resolve, 50))
  let computedAll = () => {}
  let busy = Promise.resolve() // erfüllt, wenn der laufende Text ganz berechnet ist

  const generate = (text: string, mine: number) => {
    const job = queue.then(async () => {
      const known = made.get(key(text))
      if (known) return { samples: known, took: 0 }
      if (mine !== run) return undefined
      engine ??= createEngine(status).catch(e => { engine = undefined; throw e })
      const tts = await engine
      styles[style] ??= voiceStyle(style, status)
      const english = text.startsWith(ENGLISH)
      const voice = await styles[style]
      const from = performance.now()
      const { wav } = await tts.call(english ? text.slice(1) : text, english ? 'en' : 'de', voice, STEPS, voiceSettingsFor(style).speed)
      const took = (performance.now() - from) / 1000
      const samples = trim(wav, tts.sampleRate).slice()
      const seconds = samples.length / RATE
      if (seconds > 0.5) {
        factor = (factor + took / seconds) / 2
        perChar = (perChar + seconds / text.length) / 2
      }
      keep(key(text), samples)
      return { samples, took }
    })
    queue = job.catch(() => {})
    return job
  }

  return {
    say(input, done) {
      const parts = sentences(input)
      const mine = ++run
      silence()
      fallback.stop()
      busy = new Promise(resolve => { computedAll = resolve })
      const finished = computedAll
      let played = Promise.resolve()
      const append = async (speech: Float32Array, follows: boolean) => {
        const node = await (output ??= openQueue(audio))
        await audio.resume()
        if (mine !== run) return
        const id = ++lastId
        const samples = new Float32Array(speech.length + Math.round(PAUSE * RATE)) // Pause als Stille anhängen
        samples.set(speech)
        played = new Promise(resolve => {
          node.port.onmessage = ({ data }) => {
            if (data.late) status(`🔊 liest vor (Mikrofon pausiert). Pause, weil das Gerät (${chip}) die Stimme langsamer berechnet, als sie spricht.`)
            else if (data.done === lastId) resolve()
          }
        })
        node.port.postMessage({ id, samples, follows }, [samples.buffer])
      }
      // Gestartet wird erst, wenn der Rest voraussichtlich ohne Lücke nachkommt
      const held: Float32Array[] = []
      let started = false
      let computed = 0
      const start = async () => {
        if (started) return
        started = true
        status('🔊 liest vor (Mikrofon pausiert)')
        for (let n = 0; n < held.length; n++) await append(held[n], n > 0)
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
          // das Ladezeichen muss gezeichnet sein, bevor das Rechnen den Hauptthread belegt
          if (parts.length && !made.has(key(parts[0]))) {
            status('⏳ Stimme wird vorbereitet …')
            await paint()
          }
          // alle Sätze nacheinander erzeugen, ohne auf die Wiedergabe zu warten
          while (i < parts.length && mine === run) {
            const speech = await generate(parts[i], mine)
            if (!speech || mine !== run) return
            computed += speech.took
            i++
            if (started) await append(speech.samples, true)
            else {
              held.push(speech.samples)
              const ready = held.reduce((sum, s) => sum + s.length / RATE + PAUSE, 0)
              const rest = parts.slice(i).map(t => {
                const known = made.get(key(t))
                return { seconds: known ? known.length / RATE : t.length * perChar, cached: !!known }
              })
              if (computed >= MAX_WAIT || enough({ ready, factor, rest })) await start()
              else status(`⏳ berechnet Vorlauf, damit ohne Pausen gelesen wird: Satz ${i} von ${parts.length} (${chip}, ${factor.toFixed(1).replace('.', ',')}-fache Sprechdauer)`)
            }
            await (started ? pause() : paint())
          }
          if (mine !== run) return
          await start()
          finished()
          await played
          if (mine === run) done()
        } catch (e) {
          console.error(e)
          await start().catch(() => {}) // schon berechnete Sätze noch sprechen
          await played
          if (mine !== run) return
          status('Natürliche Stimme nicht verfügbar, nutze Browser-Stimme.')
          fallback.say(parts.slice(i), done)
        }
      })()
    },
    prepare(input) {
      const mine = run
      void (async () => {
        await busy // der laufende Text geht vor
        for (const text of sentences(input)) {
          if (mine !== run || !engine) return
          await generate(text, mine)
          await pause()
        }
      })().catch(e => console.error(e))
    },
    stop() { run++; silence(); fallback.stop() },
  }
}
