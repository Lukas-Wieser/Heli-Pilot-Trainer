/** Befehle, die der MCP-Server an die laufende App schickt. */
import { chapters, questions, cards, subjectName } from '../data'
import { State, weakest } from '../store'
import { ENGLISH } from '../voice/speakable'
import { buttons, choose, overlay, label, options, readable, select, enterValue, valueInput } from '../ui/screen'

export interface AppInfo { state: State; view: string; chapter: string }
type Args = Record<string, any>

const settle = () => new Promise(r => setTimeout(r, 150))

export function screen({ view, chapter }: AppInfo) {
  const current = view === 'chapter' ? chapters.find(c => c.id === chapter) : undefined
  const sel = select()
  return {
    view,
    chapter: current && { id: current.id, title: current.title, subject: subjectName(current.s) },
    // Feste Nummern der sichtbaren Karte bzw. Frage (K-12, F-34, FF-5)
    nr: [...document.querySelectorAll(overlay() ? 'dialog[open] .nr' : 'main .panel .nr')].map(e => e.textContent),
    text: readable().map(t => t.replace(ENGLISH, '')),
    options: options().map((b, i) => ({
      n: i + 1, text: label(b), enabled: !b.disabled,
      result: b.classList.contains('right') ? 'richtig' : b.classList.contains('wrong') ? 'falsch' : b.classList.contains('chosen') ? 'gewählt' : undefined,
    })),
    buttons: buttons().map(label),
    input: valueInput() ? { expects: valueInput()!.dataset.value, hint: valueInput()!.placeholder } : undefined,
    select: sel && { value: sel.options[sel.selectedIndex]?.text, options: [...sel.options].map(o => o.text) },
    model: document.querySelector<HTMLElement>('main [data-model]')?.dataset.model,
    image: document.querySelector<HTMLImageElement>(overlay() ? 'dialog[open] .figure img' : 'main .figure img')?.alt,
  }
}

export async function handle(method: string, args: Args, info: () => AppInfo): Promise<unknown> {
  if (method === 'screen') return screen(info())
  if (method === 'progress') {
    const { state } = info()
    return {
      weakQuestions: weakest(questions, state).slice(0, 20).map(q => ({ subject: subjectName(q.s), topic: q.t, question: q.q, correct: q.a[0], ...state.progress[q.id] })),
      weakCards: weakest(cards, state).slice(0, 20).map(c => ({ question: c.q, answer: c.a })),
      chapters: chapters.map(c => ({ id: c.id, subject: subjectName(c.s), title: c.title, done: !!state.done[c.id] })),
      exams: state.exams.slice(-10),
    }
  }
  if (method === 'answer') {
    const option = options()[args.n - 1]
    if (!option || option.disabled) throw new Error('Diese Antwort ist gerade nicht wählbar.')
    option.click()
  } else if (method === 'enter') {
    if (!valueInput()) throw new Error('Hier wird gerade keine Eingabe erwartet.')
    enterValue(String(args.value))
    await settle()
    if (valueInput()) throw new Error(`„${args.value}“ ist keine gültige Zahl oder Zeit.`)
  } else if (method === 'press') {
    const all = buttons()
    const wanted = String(args.button).toLowerCase()
    const names = all.map(b => label(b).toLowerCase())
    let i = names.indexOf(wanted)
    if (i < 0) i = names.findIndex(n => n.includes(wanted))
    if (i < 0) throw new Error(`Kein Knopf „${args.button}“. Vorhanden: ${all.map(label).join(', ')}`)
    all[i].click()
  } else if (method === 'open_chapter') {
    if (!chapters.some(c => c.id === args.id)) throw new Error('Unbekanntes Kapitel.')
    window.dispatchEvent(new CustomEvent('pilot:open', { detail: args.id }))
  } else if (method === 'select') {
    const sel = select()
    const option = sel && [...sel.options].find(o => o.text.toLowerCase().includes(String(args.option).toLowerCase()))
    if (!sel || !option) throw new Error('Keine passende Auswahl auf diesem Bildschirm.')
    choose(sel, option.value)
  } else throw new Error(`Unbekannter Befehl ${method}`)
  await settle()
  return screen(info())
}
