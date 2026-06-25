import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useTimeEntryStore } from '@/stores/timeEntry.store'
import type { TimeEntry } from '@/types'

// Mock the entire service module — the store should never touch the real
// MockTimeEntryService/localStorage in this test file. We only care about
// how the store reacts to whatever the service resolves with.
vi.mock('@/services', () => ({
  timeEntryService: {
    getAll: vi.fn(),
    getById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
}))

import { timeEntryService } from '@/services'

function makeEntry(overrides: Partial<TimeEntry> = {}): TimeEntry {
  return {
    id: 'te_1',
    employeeId: 'emp_1',
    date: '2026-06-25',
    checkIn: '08:00',
    checkOut: '16:00',
    note: '',
    createdAt: '2026-06-25T08:00:00.000Z',
    ...overrides,
  }
}

describe('useTimeEntryStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  describe('fetchEntries', () => {
    it('populates entries and clears the loading state on success', async () => {
      vi.mocked(timeEntryService.getAll).mockResolvedValue([makeEntry()])
      const store = useTimeEntryStore()

      await store.getEntries()

      expect(store.entries.length).toBe(1)
      expect(store.isLoading).toBe(false)
      expect(store.error).toBeNull()
    })

    it('sets an error message when the service call fails', async () => {
      vi.mocked(timeEntryService.getAll).mockRejectedValue(new Error('Network error'))
      const store = useTimeEntryStore()

      await store.getEntries()

      expect(store.error).toBe('Network error')
      expect(store.entries).toEqual([])
    })
  })

  describe('activeEntries (getter)', () => {
    it('only includes entries with checkOut === null', async () => {
      vi.mocked(timeEntryService.getAll).mockResolvedValue([
        makeEntry({ id: 'te_1', checkOut: null }),
        makeEntry({ id: 'te_2', checkOut: '17:00' }),
      ])
      const store = useTimeEntryStore()
      await store.getEntries()

      expect(store.activeEntries.map((e) => e.id)).toEqual(['te_1'])
    })
  })

  describe('totalHoursToday (getter)', () => {
    it('only sums entries dated today', async () => {
      const today = new Date().toISOString().slice(0, 10)
      vi.mocked(timeEntryService.getAll).mockResolvedValue([
        makeEntry({ id: 'te_1', date: today, checkIn: '08:00', checkOut: '12:00' }), // 4h
        makeEntry({ id: 'te_2', date: '2020-01-01', checkIn: '08:00', checkOut: '16:00' }), // not today
      ])
      const store = useTimeEntryStore()
      await store.getEntries()

      expect(store.totalHoursToday).toBe(4)
    })
  })

  describe('totalHoursByEmployee (getter)', () => {
    it('sums hours per employee across multiple entries', async () => {
      vi.mocked(timeEntryService.getAll).mockResolvedValue([
        makeEntry({ id: 'te_1', employeeId: 'emp_1', checkIn: '08:00', checkOut: '12:00' }), // 4h
        makeEntry({ id: 'te_2', employeeId: 'emp_1', checkIn: '13:00', checkOut: '17:00' }), // 4h
        makeEntry({ id: 'te_3', employeeId: 'emp_2', checkIn: '09:00', checkOut: '17:00' }), // 8h
      ])
      const store = useTimeEntryStore()
      await store.getEntries()

      expect(store.totalHoursByEmployee.get('emp_1')).toBe(8)
      expect(store.totalHoursByEmployee.get('emp_2')).toBe(8)
    })

    it('does not include an entry key for an employee with zero entries', async () => {
      vi.mocked(timeEntryService.getAll).mockResolvedValue([makeEntry({ employeeId: 'emp_1' })])
      const store = useTimeEntryStore()
      await store.getEntries()

      // This documents the exact behaviour seen on the dashboard chart:
      // an employee with no entries simply has no key in the map, and the
      // component layer falls back to 0 via `?? 0` when reading it.
      expect(store.totalHoursByEmployee.has('emp_with_no_entries')).toBe(false)
    })
  })

  describe('checkIn / checkOut flow', () => {
    it('creates an entry with checkOut null when checking in', async () => {
      const created = makeEntry({ id: 'te_new', checkOut: null })
      vi.mocked(timeEntryService.create).mockResolvedValue(created)
      const store = useTimeEntryStore()

      const result = await store.checkIn('emp_1', '08:30')

      expect(timeEntryService.create).toHaveBeenCalledWith(
        expect.objectContaining({ employeeId: 'emp_1', checkIn: '08:30' }),
      )
      expect(result.checkOut).toBeNull()
      expect(store.entries).toContainEqual(created)
    })

    it('updates the matching entry in state when checking out', async () => {
      const initial = makeEntry({ id: 'te_1', checkOut: null })
      vi.mocked(timeEntryService.getAll).mockResolvedValue([initial])
      const store = useTimeEntryStore()
      await store.getEntries()

      const updated = { ...initial, checkOut: '17:00' }
      vi.mocked(timeEntryService.update).mockResolvedValue(updated)

      await store.checkOut('te_1', '17:00')

      expect(store.entries.find((e) => e.id === 'te_1')?.checkOut).toBe('17:00')
    })

    it('rethrows the error so the caller can react to a failed check-out', async () => {
      vi.mocked(timeEntryService.update).mockRejectedValue(new Error('Update failed'))
      const store = useTimeEntryStore()

      await expect(store.checkOut('te_1', '17:00')).rejects.toThrow('Update failed')
      expect(store.error).toBe('Update failed')
    })
  })

  describe('removeEntry', () => {
    it('removes the entry from state after a successful delete', async () => {
      vi.mocked(timeEntryService.getAll).mockResolvedValue([makeEntry({ id: 'te_1' })])
      const store = useTimeEntryStore()
      await store.getEntries()

      vi.mocked(timeEntryService.delete).mockResolvedValue(undefined)
      await store.removeEntry('te_1')

      expect(store.entries.find((e) => e.id === 'te_1')).toBeUndefined()
    })
  })
})