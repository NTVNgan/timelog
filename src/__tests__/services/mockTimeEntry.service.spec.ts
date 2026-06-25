import { describe, it, expect, beforeEach } from 'vitest'
import { MockTimeEntryService } from '@/services/mock/mockTimeEntry.service'

describe('MockTimeEntryService', () => {
  let service: MockTimeEntryService

  beforeEach(() => {
    localStorage.clear()
    service = new MockTimeEntryService()
  })

  describe('create', () => {
    it('defaults checkOut to null when not provided (check-in scenario)', async () => {
      const created = await service.create({ employeeId: 'emp_1', date: '2026-06-25', checkIn: '08:30', note: '' })
      expect(created.checkOut).toBeNull()
    })

    it('keeps the provided checkOut when given (manual entry scenario)', async () => {
      const created = await service.create({
        employeeId: 'emp_1',
        date: '2026-06-25',
        checkIn: '08:30',
        checkOut: '17:00',
        note: '',
      })
      expect(created.checkOut).toBe('17:00')
    })
  })

  describe('getAll with filter', () => {
    beforeEach(async () => {
      await service.create({ employeeId: 'emp_1', date: '2026-06-20', checkIn: '08:00', checkOut: '16:00', note: '' })
      await service.create({ employeeId: 'emp_1', date: '2026-06-25', checkIn: '08:00', checkOut: '16:00', note: '' })
      await service.create({ employeeId: 'emp_2', date: '2026-06-25', checkIn: '09:00', checkOut: '17:00', note: '' })
    })

    it('returns all entries when no filter is given', async () => {
      const result = await service.getAll()
      expect(result.length).toBe(6)
    })

    it('filters by employeeId', async () => {
      const result = await service.getAll({ employeeId: 'emp_1' })
      expect(result.every((e) => e.employeeId === 'emp_1')).toBe(true)
      expect(result.length).toBe(3)
    })

    it('filters by date range', async () => {
      const result = await service.getAll({ fromDate: '2026-06-22', toDate: '2026-06-28' })
      expect(result.length).toBe(5) // excludes the 2026-06-20 entry
    })

    it('combines employeeId and date range filters', async () => {
      const result = await service.getAll({ employeeId: 'emp_1', fromDate: '2026-06-22', toDate: '2026-06-28' })
      expect(result.length).toBe(2)
      expect(result[0].date).toBe('2026-06-25')
    })
  })

  describe('update', () => {
    it('sets checkOut on an in-progress entry (check-out scenario)', async () => {
      const created = await service.create({ employeeId: 'emp_1', date: '2026-06-25', checkIn: '08:30', note: '' })
      const updated = await service.update(created.id, { checkOut: '17:00' })

      expect(updated.checkOut).toBe('17:00')
      expect(updated.checkIn).toBe('08:30') // unchanged
    })

    it('throws an error when the id does not exist', async () => {
      await expect(service.update('non-existent-id', { checkOut: '17:00' })).rejects.toThrow()
    })
  })
})