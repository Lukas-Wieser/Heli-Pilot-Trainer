import { expect, it } from 'vitest'
import { sentences, speakable } from './speakable'

it('liest Einheiten, Abkürzungen und Zahlen aus', () => {
  expect(speakable('1013,25 hPa und 1,225 kg/m³')).toBe('eintausenddreizehn Komma zwei fünf Hektopascal und eins Komma zwei zwei fünf Kilogramm pro Kubikmeter')
  expect(speakable('−56,5 °C in 36 090 ft')).toBe('minus sechsundfünfzig Komma fünf  Grad Celsius in sechsunddreißigtausendneunzig Fuß')
  expect(speakable('121,500 MHz, Code 7700, Kurs 070°')).toBe('einhunderteinundzwanzig Komma fünf null null Megahertz, Code sieben sieben null null, Kurs null sieben null Grad')
  expect(speakable('5–7 km, 1 NM, 1 h')).toBe('fünf bis sieben Kilometer, eine nautische Meile, eine Stunde')
  expect(speakable('(EU) 923/2012, A3E, CO2, Jahr 1944')).toBe('(EU) neunhundertdreiundzwanzig Schrägstrich zweitausendzwölf, A3E, CO2, Jahr neunzehnhundertvierundvierzig')
})

it('trennt in Sätze', () => {
  expect(sentences(['Ab 18 Jahren. 2 Piloten.'])).toEqual(['Ab achtzehn Jahren.', 'zwei Piloten.'])
})
it('Flugflächen Ziffer für Ziffer', () => {
  expect(speakable('Als FL 115 mit 1013 hPa')).toContain('Flugfläche eins eins fünf')
})
