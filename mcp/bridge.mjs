// HTTP-Brücke zwischen MCP-Server und App. Nur auf diesem Rechner erreichbar.
import { createServer } from 'node:http'

const LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/
const HOST = /^(localhost|127\.0\.0\.1)(:\d+)?$/

export function createBridge({ port = 8765, timeout = 10_000 } = {}) {
  let app // offene Event-Verbindung der App
  let next = 0
  const pending = new Map()

  const server = createServer((req, res) => {
    const origin = req.headers.origin ?? ''
    // Nur die lokal laufende App, keine fremden Webseiten (auch nicht per DNS-Rebinding)
    if (!LOCAL.test(origin) || !HOST.test(req.headers.host ?? '')) return res.writeHead(403).end()
    res.setHeader('access-control-allow-origin', origin)
    res.setHeader('access-control-allow-headers', 'content-type')
    res.setHeader('access-control-allow-private-network', 'true')
    if (req.method === 'OPTIONS') return res.writeHead(204).end()

    if (req.method === 'GET' && req.url === '/events') {
      app?.end() // die zuletzt verbundene App gewinnt
      app = res
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache' })
      res.write('retry: 2000\n\n')
      req.on('close', () => { if (app === res) app = undefined })
    } else if (req.method === 'POST' && req.url === '/result') {
      let body = ''
      req.on('data', d => { body += d; if (body.length > 2e6) req.destroy() })
      req.on('end', () => {
        try {
          const { id, result, error } = JSON.parse(body)
          const p = pending.get(id)
          if (p) { pending.delete(id); error ? p.reject(new Error(error)) : p.resolve(result) }
          res.writeHead(204).end()
        } catch { res.writeHead(400).end() }
      })
    } else res.writeHead(404).end()
  })

  function call(method, args = {}) {
    if (!app) return Promise.reject(new Error('Die App ist nicht verbunden. Starte sie mit "npm run dev" und klick oben auf "MCP".'))
    const id = ++next
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => { pending.delete(id); reject(new Error('Die App antwortet nicht.')) }, timeout)
      pending.set(id, { resolve: v => { clearTimeout(timer); resolve(v) }, reject: e => { clearTimeout(timer); reject(e) } })
      app.write(`data: ${JSON.stringify({ id, method, args })}\n\n`)
    })
  }

  server.on('error', e => console.error(`Brücke: ${e.message}`)) // z. B. Port schon belegt
  server.listen(port, '127.0.0.1')
  return { call, server }
}
