import { describe, it, expect } from 'vitest'
import { severityLabel, severityScore, severityClasses } from '../severityColor'

describe('severityLabel', () => {
  it('returns Safe for undefined', () => expect(severityLabel(undefined)).toBe('Safe'))
  it('returns Caution',           () => expect(severityLabel('caution')).toBe('Caution'))
  it('returns Dangerous',         () => expect(severityLabel('dangerous')).toBe('Dangerous'))
  it('is case-insensitive',       () => expect(severityLabel('CAUTION')).toBe('Caution'))
})

describe('severityScore', () => {
  it('safe = 1',      () => expect(severityScore('safe')).toBe(1))
  it('caution = 2',   () => expect(severityScore('caution')).toBe(2))
  it('dangerous = 3', () => expect(severityScore('dangerous')).toBe(3))
})

describe('severityClasses', () => {
  it('returns chart hex for each level', () => {
    expect(severityClasses('safe').chart).toBe('#16a34a')
    expect(severityClasses('caution').chart).toBe('#d97706')
    expect(severityClasses('dangerous').chart).toBe('#dc2626')
  })
})
