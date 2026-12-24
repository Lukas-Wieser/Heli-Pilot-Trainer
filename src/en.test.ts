import { describe, expect, it } from 'vitest'
import { en } from './en'

describe('englische Funkbegriffe', () => {
  it('ergänzt ganze Wörter einmal', () => {
    expect(en('Im Gegenanflug, dann Gegenanflug.')).toBe('Im Gegenanflug (downwind), dann Gegenanflug.')
    expect(en('Piste 09 zeigt nach Osten.')).toBe('Piste 09 zeigt nach Osten.')
    expect(en('Die Pisten und Landungen')).toBe('Die Pisten und Landungen (landing)')
  })
  it('nennt in der Platzrunde den Abflug upwind', () => {
    expect(en('Abflug, Querabflug')).toBe('Abflug (upwind), Querabflug (crosswind)')
    expect(en('Querabflug (crosswind), Piste 09')).toBe('Querabflug (crosswind), Piste 09')
  })
  it('lässt Zusammensetzungen und schon Übersetztes stehen', () => {
    expect(en('Pistenkennung')).toBe('Pistenkennung')
    expect(en('Gegenanflug (downwind)')).toBe('Gegenanflug (downwind)')
  })
})
