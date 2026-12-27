import { expect, test } from 'vitest'
import { news } from './neuigkeiten'

test('Versionshinweise: ids absteigend', () => {
  news.slice(1).forEach((n, i) => expect(n.id).toBeLessThan(news[i].id))
})
