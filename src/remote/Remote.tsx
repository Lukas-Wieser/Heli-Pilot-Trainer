import { useEffect, useRef, useState } from 'react'
import { AppInfo, handle } from './handle'

const BRIDGE = 'http://127.0.0.1:8765'
const KEY = 'pilot-trainer:remote'
// Die Brücke nimmt nur die lokal laufende App an; am Handy und auf der Website gibt es den Schalter nicht
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname)

/** Schalter "MCP": verbindet die App mit dem lokalen MCP-Server, damit Claude sie fernsteuern kann. */
export function Remote(info: AppInfo) {
  const [on, setOn] = useState(() => localStorage.getItem(KEY) === '1')
  const [connected, setConnected] = useState(false)
  const latest = useRef(info)
  latest.current = info

  useEffect(() => {
    localStorage.setItem(KEY, on ? '1' : '0')
    if (!on || !LOCAL) return
    const events = new EventSource(`${BRIDGE}/events`)
    events.onopen = () => setConnected(true)
    events.onerror = () => setConnected(false) // EventSource verbindet selbst neu
    events.onmessage = async e => {
      const { id, method, args } = JSON.parse(e.data)
      let reply: object
      try { reply = { id, result: await handle(method, args, () => latest.current) } }
      catch (err) { reply = { id, error: (err as Error).message } }
      await fetch(`${BRIDGE}/result`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(reply) })
    }
    return () => { events.close(); setConnected(false) }
  }, [on])

  return LOCAL && (
    <button className={`remote ${on && connected ? 'connected' : ''}`} onClick={() => setOn(!on)}
      title="Fernsteuerung durch Claude über den MCP-Server">
      {!on ? '🔌 MCP' : connected ? '🔌 MCP verbunden' : '🔌 MCP wartet'}
    </button>
  )
}
