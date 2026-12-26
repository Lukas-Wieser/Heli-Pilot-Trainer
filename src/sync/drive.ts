/** Google Drive: eine Datei im versteckten App-Ordner. Die App sieht sonst nichts im Drive. */
import type { State } from '../store'

const SCOPE = 'https://www.googleapis.com/auth/drive.appdata'
const FILES = 'https://www.googleapis.com/drive/v3/files'
const UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files'
const NAME = 'lernstand.json'
const TOKEN = 'pilot-trainer:drive-token'

interface TokenResponse { access_token?: string; expires_in?: number; error?: string }
interface TokenClient { requestAccessToken: (o?: { prompt?: string }) => void }
declare global {
  interface Window { google?: { accounts: { oauth2: {
    initTokenClient: (o: { client_id: string; scope: string; callback: (r: TokenResponse) => void; error_callback?: (e: { type: string }) => void }) => TokenClient
    hasGrantedAllScopes: (r: TokenResponse, scope: string) => boolean
    revoke: (token: string, done?: () => void) => void
  } } } }
}

let script: Promise<void> | undefined
/** Googles Anmeldeskript, erst geladen, wenn der Sync eingeschaltet ist. */
export function prepare(): Promise<void> {
  return script ??= new Promise((ok, fail) => {
    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.onload = () => ok()
    s.onerror = () => { script = undefined; s.remove(); fail(new Error('Google ist nicht erreichbar. Bist du offline?')) }
    document.head.append(s)
  })
}

/** Gültiges Zugriffstoken (läuft nach einer Stunde ab) oder null. */
export function token(): string | null {
  try {
    const t = JSON.parse(localStorage.getItem(TOKEN) ?? 'null')
    return t && t.until > Date.now() ? t.value : null
  } catch { return null }
}

/** Muss direkt aus einem Klick kommen, sonst blockiert der Browser das Google-Fenster. */
export function login(clientId: string): Promise<void> {
  const oauth = window.google?.accounts.oauth2
  if (!oauth) return prepare().then(() => { throw new Error('Anmeldung war noch nicht geladen. Bitte nochmal tippen.') })
  return new Promise((ok, fail) => {
    oauth.initTokenClient({
      client_id: clientId, scope: SCOPE,
      callback: r => {
        if (!r.access_token || !oauth.hasGrantedAllScopes(r, SCOPE)) return fail(new Error('Zugriff auf den App-Ordner wurde nicht erlaubt.'))
        localStorage.setItem(TOKEN, JSON.stringify({ value: r.access_token, until: Date.now() + ((r.expires_in ?? 3600) - 60) * 1000 }))
        ok()
      },
      error_callback: e => fail(new Error(e.type === 'popup_closed' ? 'Anmeldung abgebrochen.' : 'Das Google-Fenster konnte nicht geöffnet werden. Bitte nochmal tippen.')),
    }).requestAccessToken({ prompt: '' })
  })
}

export function logout() {
  const t = token()
  if (t) window.google?.accounts.oauth2.revoke(t)
  localStorage.removeItem(TOKEN)
}

async function call(url: string, init: RequestInit = {}): Promise<Response> {
  const t = token()
  if (!t) throw new Error('Anmeldung abgelaufen.')
  const res = await fetch(url, { ...init, cache: 'no-store', headers: { ...init.headers, Authorization: `Bearer ${t}` } })
  if (res.status === 401) localStorage.removeItem(TOKEN)
  if (!res.ok) throw new Error(`Google Drive antwortet mit Fehler ${res.status}.`)
  return res
}

/** Alle gespeicherten Stände; mehr als einer nur, wenn zwei Geräte gleichzeitig zum ersten Mal gespeichert haben. */
export async function download(): Promise<{ id: string; state: State }[]> {
  const q = new URLSearchParams({ spaces: 'appDataFolder', q: `name='${NAME}'`, fields: 'files(id)', orderBy: 'createdTime' })
  const { files } = await (await call(`${FILES}?${q}`)).json() as { files: { id: string }[] }
  return Promise.all(files.map(async ({ id }) => {
    const state = await (await call(`${FILES}/${id}?alt=media`)).json()
    if (!state?.progress || !Array.isArray(state.exams)) throw new Error('Die Datei in Google Drive ist beschädigt.')
    return { id, state: state as State }
  }))
}

export async function upload(state: State, id?: string): Promise<void> {
  if (id) {
    await call(`${UPLOAD}/${id}?uploadType=media`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(state) })
    return
  }
  // Name und Inhalt in einem Aufruf, damit nie eine leere Datei zurückbleibt
  const edge = 'pilot-trainer-grenze'
  const part = (data: unknown) => `--${edge}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(data)}\r\n`
  await call(`${UPLOAD}?uploadType=multipart`, {
    method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${edge}` },
    body: `${part({ name: NAME, parents: ['appDataFolder'] })}${part(state)}--${edge}--`,
  })
}
