import { ENGLISH } from '../voice/speakable'

/** Liest und bedient den sichtbaren Bildschirm. Grundlage für Sprachbedienung und Fernsteuerung. */
export const $$ = <T extends Element>(sel: string) => [...document.querySelectorAll<T>(sel)]

export const label = (b: HTMLElement) => {
  const el = (b.querySelector('strong') ?? b).cloneNode(true) as HTMLElement
  el.querySelectorAll('kbd').forEach(k => k.remove())
  return el.textContent ?? ''
}

/** Offenes Fenster über dem Trainer ("Regeln nachlesen"): solange es offen ist, zählt nur sein Inhalt. */
export const overlay = () => document.querySelector<HTMLElement>('dialog[open]')

export const buttons = () => $$<HTMLButtonElement>(overlay() ? 'dialog[open] button' : 'header button, main button:not([data-novoice])')
  .filter(b => !b.disabled && !['option', 'voice', 'remote', 'zoom'].some(c => b.classList.contains(c)))

export const options = () => overlay() ? [] : $$<HTMLButtonElement>('main .panel .option').slice(0, 4)

/** Freies Eingabefeld (Rechentrainer), solange es auf eine Antwort wartet. */
export const valueInput = () => overlay() ? null : document.querySelector<HTMLInputElement>('main input[data-value]:not(:disabled)')
export const enterValue = (text: string) => window.dispatchEvent(new CustomEvent('pilot:value', { detail: text }))

/** Feld für freies Diktat (Übersetzen); deaktiviert, sobald die Lösung sichtbar ist. */
export const dictationField = () => overlay() ? null : document.querySelector<HTMLTextAreaElement>('main textarea[data-dictate]')
export const dictate = (text: string) => window.dispatchEvent(new CustomEvent('pilot:dictate', { detail: text }))

export const select = () => document.querySelector<HTMLSelectElement>('main select:not([data-novoice])')

export function choose(el: HTMLSelectElement, value: string) {
  Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value')!.set!.call(el, value)
  el.dispatchEvent(new Event('change', { bubbles: true }))
}

/** Text des ersten Abschnitts: das, was man gerade bearbeitet. */
/** menuTitles = false: Überschriften von Menüseiten (data-novoice) auslassen, fürs Vorlesen. */
export function readable(answers = true, menuTitles = true): string[] {
  const panel = overlay() ?? document.querySelector('main .panel, main .hero')
  if (!panel) return []
  // Gibt es einen Erklärtext, ersetzt er Stichpunkte und Merksatz
  const skip = (el: Element) => el.matches('.points li, .tip') && !!(el.closest('article') ?? panel).querySelector('.lead')
  return [...panel.querySelectorAll<HTMLElement>('h1, h2, .points li, .tip, .option, .answer, p:not(.answer):not(.tip)')]
    .filter(el => !el.matches('.fact') && (menuTitles || !el.matches('[data-novoice]')) && !skip(el) && (answers || !el.classList.contains('option'))).map(el => {
    if (el.classList.contains('option')) return `${el.querySelector('kbd')?.textContent}. ${label(el)}`
    const text = el.textContent ?? ''
    return text && el.lang === 'en' ? ENGLISH + text : text
  }).filter(Boolean)
}
