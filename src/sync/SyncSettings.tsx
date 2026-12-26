import { BUILT_IN_ID, Sync } from './useSync'

export function SyncSettings({ sync }: { sync: Sync }) {
  return (
    <section className="panel" data-novoice>
      <h2>Synchronisieren mit Google Drive</h2>
      <p>Hält den Lernstand auf Handy und PC gleich. Er liegt in einem versteckten App-Ordner deines Google Drive; auf deine anderen Dateien hat die App keinen Zugriff.</p>
      <label><input type="checkbox" checked={sync.enabled} onChange={e => sync.enable(e.target.checked)} /> Synchronisieren einschalten</label>
      {sync.enabled && <>
        {!BUILT_IN_ID && <p><label>OAuth-Client-ID<br />
          <input type="text" value={sync.clientId} onChange={e => sync.setClientId(e.target.value)} placeholder="…apps.googleusercontent.com" spellCheck={false} autoComplete="off" className="sync-id" />
        </label></p>}
        <div className="row"><button onClick={sync.now}>{sync.needsLogin ? 'Bei Google anmelden' : 'Jetzt synchronisieren'}</button></div>
        {sync.status && <p role="status">{sync.status}</p>}
      </>}
    </section>
  )
}
