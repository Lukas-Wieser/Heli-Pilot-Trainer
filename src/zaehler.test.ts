import { expect, test } from 'vitest'
import { pfad } from './zaehler'

test('Zählpfad: Version, ganze Tage seit dem Bau, veraltet', () => {
  const stand = '2027-01-01T10:00:00Z'
  expect(pfad('0.1.14', stand, Date.parse('2027-01-01T11:00:00Z'), false)).toBe('/v0.1.14/alter-0-tage')
  expect(pfad('0.1.14', stand, Date.parse('2027-01-04T11:00:00Z'), true)).toBe('/v0.1.14/alter-3-tage/veraltet')
  expect(pfad('0.1.14', stand, Date.parse('2026-12-31T00:00:00Z'), false)).toBe('/v0.1.14/alter-0-tage')
})
