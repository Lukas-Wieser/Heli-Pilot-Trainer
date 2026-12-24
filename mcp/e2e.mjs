// Test mit echtem MCP-Client und echter App: node mcp/e2e.mjs <playwright-core> <chromium>
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'

const { chromium } = await import(process.argv[2])
const html = readFileSync('dist/index.html')
const web = createServer((q, r) => { r.setHeader('content-type', 'text/html'); r.end(html) }).listen(5198)
const client = new Client({ name: 'test', version: '1' })
await client.connect(new StdioClientTransport({ command: 'node', args: ['mcp/server.mjs'] }))
const call = async (name, args = {}) => {
  const r = await client.callTool({ name, arguments: args })
  return r.isError ? `FEHLER ${r.content[0].text}` : JSON.parse(r.content[0].text)
}
console.log((await call('get_screen')))
const browser = await chromium.launch({ executablePath: process.argv[3] })
const page = await browser.newPage()
await page.goto('http://localhost:5198/')
await page.click('text=🔌 MCP')
await page.waitForSelector('text=MCP verbunden')
console.log((await call('get_screen')).buttons.slice(0, 9))
await call('open_chapter', { id: 'met1' })
const quiz = await call('press', { button: 'Weiter' })
console.log(quiz.view, quiz.chapter.title, quiz.text[0], quiz.options)
console.log((await call('answer', { n: 1 })).options)
console.log((await call('press', { button: 'Banane' })).slice(0, 60))
await call('press', { button: 'Wiederholen' })
console.log((await call('select', { option: 'Meteorologie' })).select.value)
console.log(Object.keys(await call('get_progress')))
const evil = await fetch('http://127.0.0.1:8765/events', { headers: { origin: 'https://example.com' } })
console.log('fremde Seite:', evil.status)
await browser.close(); await client.close(); web.close()
