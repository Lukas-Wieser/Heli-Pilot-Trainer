import type { Ctx } from '../App'
import { licences } from '../coverage'

export function LicenceSelect({ licence, setLicence }: Pick<Ctx, 'licence' | 'setLicence'>) {
  return (
    <div className="row licence" role="group" aria-label="Lernen für">
      <span>Lernen für:</span>
      {(['all', ...licences] as const).map(l =>
        <button key={l} className={l === licence ? 'primary' : ''} aria-pressed={l === licence} onClick={() => setLicence(l)}>{l === 'all' ? 'Alle' : `${l}(H)`}</button>)}
    </div>
  )
}
