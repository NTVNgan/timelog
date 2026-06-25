import { describe, it, expect } from 'vitest'
import {
  calculateHours,
  formatHours,
  todayISO,
  currentWeekRange,
  isDateInRange,
} from '@/utils/time'

describe('calculateHours', () => {
  it('returns the correct duration for a normal shift', () => {
    expect(calculateHours('08:30', '17:00')).toBe(8.5)
  })

  it('returns 0 when checkOut is null (still in progress)', () => {
    expect(calculateHours('08:30', null)).toBe(0)
  })

  it('returns 0 when checkOut is an empty string', () => {
    expect(calculateHours('08:30', '')).toBe(0)
  })

  it('returns 0 when checkOut is earlier than checkIn', () => {
    expect(calculateHours('17:00', '08:00')).toBe(0)
  })

  it('returns 0 when checkIn equals checkOut (same-minute edge case)', () => {
    // Known limitation: precision is to the minute, not the second.
    // Documented intentionally — see calculateHours implementation comment.
    expect(calculateHours('11:18', '11:18')).toBe(0)
  })

  it('returns 0 when the time string is malformed', () => {
    expect(calculateHours('08:30', 'invalid')).toBe(0)
  })

  it('rounds the result to 2 decimal places', () => {
    // 08:00 -> 17:25 = 9h25m = 9.41666... hours
    expect(calculateHours('08:00', '17:25')).toBe(9.42)
  })

  it('handles a shift that crosses a full hour boundary correctly', () => {
    expect(calculateHours('08:45', '09:15')).toBe(0.5)
  })
})

describe('formatHours', () => {
  it('formats whole hours without minutes', () => {
    expect(formatHours(8)).toBe('8h')
  })

  it('formats hours with minutes', () => {
    expect(formatHours(7.5)).toBe('7h 30m')
  })

  it('returns "0h" for zero hours', () => {
    expect(formatHours(0)).toBe('0h')
  })

  it('returns "0h" for negative input (defensive case)', () => {
    expect(formatHours(-2)).toBe('0h')
  })
})

describe('todayISO', () => {
  it('returns a string in YYYY-MM-DD format', () => {
    const result = todayISO()
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})

describe('currentWeekRange', () => {
  it('returns Monday to Sunday when reference date is a Thursday', () => {
    const thursday = new Date('2026-06-25T10:00:00')
    const { fromDate, toDate } = currentWeekRange(thursday)
    expect(fromDate).toBe('2026-06-22') // Monday
    expect(toDate).toBe('2026-06-28') // Sunday
  })

  it('returns the same week when reference date is a Sunday (edge case)', () => {
    const sunday = new Date('2026-06-28T10:00:00')
    const { fromDate, toDate } = currentWeekRange(sunday)
    expect(fromDate).toBe('2026-06-22')
    expect(toDate).toBe('2026-06-28')
  })

  it('returns the same week when reference date is a Monday (edge case)', () => {
    const monday = new Date('2026-06-22T10:00:00')
    const { fromDate, toDate } = currentWeekRange(monday)
    expect(fromDate).toBe('2026-06-22')
    expect(toDate).toBe('2026-06-28')
  })
})

describe('isDateInRange', () => {
  it('returns true when no range is given', () => {
    expect(isDateInRange('2026-06-25')).toBe(true)
  })

  it('returns true when date is within range', () => {
    expect(isDateInRange('2026-06-25', '2026-06-22', '2026-06-28')).toBe(true)
  })

  it('returns false when date is before fromDate', () => {
    expect(isDateInRange('2026-06-20', '2026-06-22', '2026-06-28')).toBe(false)
  })

  it('returns false when date is after toDate', () => {
    expect(isDateInRange('2026-06-30', '2026-06-22', '2026-06-28')).toBe(false)
  })

  it('only checks fromDate when toDate is not given', () => {
    expect(isDateInRange('2026-06-25', '2026-06-22')).toBe(true)
    expect(isDateInRange('2026-06-20', '2026-06-22')).toBe(false)
  })
})