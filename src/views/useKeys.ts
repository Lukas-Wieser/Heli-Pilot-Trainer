import { useEffect } from 'react'

export function useKeys(handler: (key: string) => void) {
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open]')) return // Fenster über dem Trainer: Tasten gehören dem Fenster
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (e.target instanceof HTMLTextAreaElement && !e.target.disabled) return
      if (e.target instanceof HTMLSelectElement || e.target instanceof HTMLButtonElement && (e.key === 'Enter' || e.key === ' ')) return
      // Pfeiltasten gehören dem Cursor, solange in ein Feld getippt wird
      if (e.target instanceof HTMLInputElement && !e.target.disabled && e.key.startsWith('Arrow')) return
      if (e.key === ' ') e.preventDefault()
      handler(e.key)
    }
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  })
}
