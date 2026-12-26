import { expect, test } from 'vitest'
import { swipeKey } from './swipe'

test('Wischen nach links ist weiter, nach rechts zurück', () => {
  expect(swipeKey(-120, 10, 200, 400)).toBe('ArrowRight')
  expect(swipeKey(120, -10, 200, 400)).toBe('ArrowLeft')
})

test('Scrollen, Antippen und langsames Ziehen blättern nicht', () => {
  expect(swipeKey(-80, 200, 200, 400)).toBeUndefined()
  expect(swipeKey(-100, 70, 200, 400)).toBeUndefined()
  expect(swipeKey(-20, 0, 100, 400)).toBeUndefined()
  expect(swipeKey(-100, 0, 900, 400)).toBeUndefined()
  expect(swipeKey(-200, 0, 900, 400)).toBe('ArrowRight')
})
