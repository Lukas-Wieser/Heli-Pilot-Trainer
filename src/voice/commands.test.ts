import { describe, expect, it } from 'vitest'
import { matchAnswer, parse } from './commands'

const buttons = ['Zurück', 'Weiter', 'Nicht gewusst', 'Gewusst', 'Weiter mit: Die Atmosphäre', 'Wiederholen']

const four = ['Alpha', 'Bravo', 'Charlie', 'Delta']

describe('Sprachbefehle', () => {
  it('Antworten per Zahl oder Buchstabe', () => {
    expect(parse('Antwort zwei', buttons, four)).toEqual({ type: 'option', n: 2 })
    expect(parse('C', buttons, four)).toEqual({ type: 'option', n: 3 })
    expect(parse('vier', buttons, [])).toBeNull()
  })
  it('exaktes Label vor Teiltreffer', () => {
    expect(parse('gewusst', buttons, [])).toEqual({ type: 'button', index: 3 })
    expect(parse('nicht gewusst', buttons, [])).toEqual({ type: 'button', index: 2 })
    expect(parse('weiter', buttons, [])).toEqual({ type: 'button', index: 1 })
    expect(parse('Atmosphäre', buttons, [])).toEqual({ type: 'button', index: 4 })
  })
  it('beim Diktieren zählt nur der genaue Knopfname', () => {
    expect(parse('weiter', buttons, [], [], true)).toEqual({ type: 'button', index: 1 })
    expect(parse('bis auf weiteres in der Atmosphäre', buttons, [], [], true)).toBeNull()
    expect(parse('Text EFZ 3', [], [], ['Alle Texte', 'EFZ 3 · Excavation'], true)).toEqual({ type: 'select', index: 1 })
  })
  it('Sonderbefehle und Fachwahl', () => {
    expect(parse('Nochmal.', buttons, four)).toEqual({ type: 'repeat' })
    expect(parse('Sprache aus', buttons, [])).toEqual({ type: 'off' })
    expect(parse('Fach Meteorologie', buttons, [], ['Alle Fächer', '050 Meteorologie'])).toEqual({ type: 'select', index: 1 })
    expect(parse('Banane', buttons, four)).toBeNull()
  })
})

describe('Antwort dem Inhalt nach', () => {
  const sides = ['Beide weichen nach rechts aus', 'Beide weichen nach links aus', 'Das höhere steigt', 'Das schnellere weicht aus']
  it('erkennt ganze und verkürzte Antworten', () => {
    expect(matchAnswer('beide weichen nach rechts aus', sides)).toBe(0)
    expect(matchAnswer('nach links', sides)).toBe(1)
    expect(matchAnswer('ich glaube das höhere muss steigen', sides)).toBe(2)
  })
  it('Zahlen und Einheiten', () => {
    expect(matchAnswer('achtzehn Jahre', ['18 Jahre', '17 Jahre', '21 Jahre', '16 Jahre'])).toBe(0)
    expect(matchAnswer('27 Fuß', ['Etwa 27 ft je hPa', 'Etwa 100 ft je hPa', 'Etwa 8 ft je hPa', 'Etwa 3 ft je hPa'])).toBe(0)
    expect(matchAnswer('1852 Meter', ['1852 m', '1609 m', '1000 m', '1800 m'])).toBe(0)
  })
  it('rät nicht bei Mehrdeutigem', () => {
    expect(matchAnswer('beide weichen aus', sides)).toBe(-1)
    expect(matchAnswer('Banane', sides)).toBe(-1)
  })
})
