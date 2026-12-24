import type { Ctx } from '../App'
import { answer } from '../store'
import { RotorHead } from '../models/rotorhead/RotorHead'

export const Models = ({ update, go, model }: Ctx) =>
  <RotorHead type={model} onAnswer={(id, ok) => update(s => answer(s, id, ok))} onClose={() => go('learn')} closeLabel="Zum Lernpfad" />
