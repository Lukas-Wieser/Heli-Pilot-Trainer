import { expect, test } from 'vitest'
import { at, cdi, established, fixTask, interceptTask, radial, relative, step, track } from './nav'

test('Radial und Seitenpeilung', () => {
  expect(radial(at(240, 5))).toBeCloseTo(240)
  expect(relative({ ...at(180, 5), hdg: 90 })).toBeCloseTo(270)
})

test('CDI: Nadel zeigt zum gewählten Kurs', () => {
  // Kurs 360 von der Station, Luftfahrzeug östlich davon: Kurs liegt links
  expect(cdi(at(5, 5), 0)).toMatchObject({ flag: 'FROM' })
  expect(cdi(at(5, 5), 0).needle).toBeCloseTo(-5)
  // Südlich und westlich, Kurs 360 zur Station: Kurs liegt rechts
  expect(cdi(at(185, 5), 0)).toMatchObject({ flag: 'TO' })
  expect(cdi(at(185, 5), 0).needle).toBeCloseTo(5)
  expect(cdi(at(90, 5), 0).flag).toBe('OFF')
  expect(cdi(at(40, 5), 0).needle).toBe(-10)
})

test('Flug mit Wind', () => {
  const f = step({ x: 0, y: 0, hdg: 0 }, 0, { from: 270, kt: 30 }, 3600)
  expect(f.y).toBeCloseTo(90)
  expect(f.x).toBeCloseTo(30)
  expect(track(0, { from: 270, kt: 0 })).toBeCloseTo(0)
  expect(step({ x: 0, y: 0, hdg: 350 }, 20, { from: 0, kt: 0 }, 2).hdg).toBeCloseTo(356)
})

test('Angeschnitten nur auf dem Radial mit passendem Kurs', () => {
  const calm = { from: 0, kt: 0 }, t = { radial: 90, inbound: true }
  expect(established({ ...at(90, 5), hdg: 270 }, calm, t)).toBe(true)
  expect(established({ ...at(90, 5), hdg: 90 }, calm, t)).toBe(false)
  expect(established({ ...at(110, 5), hdg: 270 }, calm, t)).toBe(false)
})

test('Aufgaben: vier verschiedene Antworten, Start abseits des Radials', () => {
  for (let i = 0; i < 500; i++) {
    for (const s of ['VOR', 'NDB'] as const) {
      const t = fixTask(s)
      expect(new Set(t.options).size).toBe(4)
      expect(t.options).toContain(t.answer)
    }
    const { task, start } = interceptTask()
    expect(established(start, { from: 0, kt: 0 }, task)).toBe(false)
  }
})
