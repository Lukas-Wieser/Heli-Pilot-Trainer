import { expect, it } from 'vitest'
import { seeded } from './helper.js'
import { mixStyles, voiceSettingsFor } from './mix'

it('mittelt ttl und dp je zur Hälfte', () => {
  const style = (v: number) => ({ style_ttl: { dims: [1, 1, 2], data: [[[v, v * 2]]] }, style_dp: { dims: [1, 1, 1], data: [[[v]]] } })
  expect(mixStyles(style(1), style(3))).toEqual(style(2))
})

it('nur die Mischstimme hat eigenes Tempo und festen Seed', () => {
  expect(voiceSettingsFor('M5+M1')).toEqual({ speed: 1.12, seed: 42 })
  expect(voiceSettingsFor('F1')).toEqual({ speed: 1.1 })
})

it('gleicher Seed, gleiche Zufallsfolge', () => {
  const a = seeded(42), b = seeded(42)
  expect([a(), a(), a()]).toEqual([b(), b(), b()])
})
