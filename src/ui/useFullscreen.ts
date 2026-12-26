import { RefObject, useEffect, useState } from 'react'

/** Vollbild per CSS-Klasse (geht überall, auch am iPhone); wo möglich blendet der Browser zusätzlich seine Leisten aus. */
export function useFullscreen(el: RefObject<HTMLElement | null>) {
  const [full, setFull] = useState(false)
  const toggle = () => {
    setFull(!full)
    if (!full) el.current!.requestFullscreen?.().catch(() => {})
    else if (document.fullscreenElement) document.exitFullscreen()
  }
  useEffect(() => {
    if (!full) return
    const leave = () => { if (!document.fullscreenElement) setFull(false) }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setFull(false) }
    document.addEventListener('fullscreenchange', leave)
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('fullscreenchange', leave)
      window.removeEventListener('keydown', key)
      document.body.style.overflow = ''
    }
  }, [full])
  return [full, toggle] as const
}
