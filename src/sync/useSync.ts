import { Dispatch, SetStateAction, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { State } from '../store'
import { download, login, logout, prepare, token, upload } from './drive'
import { merge, same } from './merge'

const KEY = 'pilot-trainer:sync'
/** Fest eingebaute OAuth-Client-ID (kein Geheimnis). Leer: jede Person trägt ihre eigene ein. */
export const BUILT_IN_ID: string = '711779748504-jvdpbse2vbkp5imn9ffasd9p1qcrl367.apps.googleusercontent.com'

export interface Sync {
  enabled: boolean; clientId: string; needsLogin: boolean; status: string
  enable: (on: boolean) => void; signIn: () => void; setClientId: (id: string) => void; now: () => void
}

const saved = (): { enabled: boolean; clientId: string } => {
  try { return { enabled: false, clientId: '', ...JSON.parse(localStorage.getItem(KEY) ?? '{}') } }
  catch { return { enabled: false, clientId: '' } }
}

/** Synchronisiert beim Start, beim Wechsel zur App und kurz nach jeder Änderung, solange die Anmeldung gilt. */
export function useSync(state: State, setState: Dispatch<SetStateAction<State>>): Sync {
  const [config, setConfig] = useState(saved)
  const [status, setStatus] = useState('')
  const [needsLogin, setNeedsLogin] = useState(() => !token())
  const current = useRef(state)
  current.current = state
  const running = useRef(false)
  const synced = useRef<State>(undefined)
  const clientId = BUILT_IN_ID || config.clientId.trim()

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(config)), [config])
  useEffect(() => { if (config.enabled) prepare().catch(() => {}) }, [config.enabled])

  const run = useCallback(async () => {
    setNeedsLogin(!token())
    if (!token() || running.current) return
    running.current = true
    try {
      setStatus('Synchronisiere …')
      const files = await download()
      const remote = files.map(f => f.state).reduce<State | undefined>((a, b) => a ? merge(a, b) : b, undefined)
      const all = remote ? merge(current.current, remote) : current.current
      if (remote) setState(s => { const m = merge(s, remote); return same(m, s) ? s : m })
      if (!files.length || !same(all, files[0].state)) await upload(all, files[0]?.id)
      synced.current = all
      setStatus(`Zuletzt synchronisiert um ${new Date().toLocaleTimeString('de-AT', { hour: '2-digit', minute: '2-digit' })} Uhr.`)
    } catch (e) {
      setStatus(e instanceof TypeError ? 'Keine Verbindung zu Google Drive. Wird später nachgeholt.' : (e as Error).message)
    } finally {
      running.current = false
      setNeedsLogin(!token())
    }
  }, [setState])

  useEffect(() => {
    if (!config.enabled) return
    void run()
    const wake = () => void run()
    document.addEventListener('visibilitychange', wake)
    window.addEventListener('online', wake)
    return () => { document.removeEventListener('visibilitychange', wake); window.removeEventListener('online', wake) }
  }, [config.enabled, run])

  useEffect(() => {
    if (!config.enabled || (synced.current && same(state, synced.current))) return
    const t = setTimeout(() => void run(), 5000)
    return () => clearTimeout(t)
  }, [state, config.enabled, run])

  const now = useCallback(() => {
    if (token()) return void run()
    if (!clientId) return setStatus('Zuerst die Client-ID unter Einstellungen eintragen.')
    login(clientId).then(run, (e: Error) => setStatus(e.message))
  }, [clientId, run])

  /** Anmelden und dabei den Sync einschalten; bei Abbruch bleibt er aus. */
  const signIn = useCallback(() => {
    setStatus('')
    const popup = window.google ? login(clientId) : prepare().then(() => login(clientId))
    popup.then(() => { setNeedsLogin(false); setConfig(c => ({ ...c, enabled: true })) }, (e: Error) => setStatus(e.message))
  }, [clientId])

  return useMemo(() => ({
    enabled: config.enabled, clientId: config.clientId, needsLogin, status, now, signIn,
    enable: on => {
      if (!on) { logout(); synced.current = undefined; setNeedsLogin(true); setStatus('') }
      setConfig(c => ({ ...c, enabled: on }))
    },
    setClientId: id => setConfig(c => ({ ...c, clientId: id })),
  }), [config, needsLogin, status, now, signIn])
}
