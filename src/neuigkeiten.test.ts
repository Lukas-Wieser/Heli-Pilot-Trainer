import { expect, test } from 'vitest'
import { news, unseen } from './neuigkeiten'

test('Versionshinweise: ids absteigend, nur Ungesehenes', () => {
  news.slice(1).forEach((n, i) => expect(n.id).toBeLessThan(news[i].id))
  expect(unseen(0)[0]).toBe(news[0])
  expect(unseen(news[0].id)).toEqual([])
  expect(unseen(2)).toEqual(news.filter(n => n.id > 2))
})
