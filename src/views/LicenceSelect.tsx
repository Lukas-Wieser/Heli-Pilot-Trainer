import type { Ctx } from '../App'
import { filterName, filters } from '../coverage'

export function LicenceSelect({ licence, setLicence }: Pick<Ctx, 'licence' | 'setLicence'>) {
  return (
    <div className="row licence" role="group" aria-label="Lernen für">
      <span>Lernen für:</span>
      {filters.map(l =>
        <button key={l} className={l === licence ? 'primary' : ''} aria-pressed={l === licence} onClick={() => setLicence(l)}>{filterName(l)}</button>)}
    </div>
  )
}
