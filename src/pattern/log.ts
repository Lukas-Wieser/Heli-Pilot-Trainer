import type { Log } from './tasks'
export const record = (log: Log, key: string, ok: boolean): Log => ({ ...log, [key]: [...(log[key] ?? []), ok].slice(-20) })
