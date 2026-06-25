import { describe, it, expect, beforeEach } from 'vitest'
import { MockEmployeeService } from '@/services/mock/mockEmployee.service'

describe('MockEmployeeService', () => {
  let service: MockEmployeeService

  beforeEach(() => {
    // Each test should start from a clean slate — without this, localStorage
    // state would leak between tests and make results order-dependent.
    localStorage.clear()
    service = new MockEmployeeService()
  })

  describe('getAll', () => {
    it('returns the seed employees on first call (empty storage)', async () => {
      const result = await service.getAll()
      expect(result.length).toBeGreaterThan(0)
    })

    it('returns previously created employees on subsequent calls', async () => {
      await service.create({ name: 'Test User', email: 'test@example.com', role: 'developer', color: '#000000' })
      const result = await service.getAll()
      expect(result.some((e) => e.name === 'Test User')).toBe(true)
    })
  })

  describe('getById', () => {
    it('returns the matching employee', async () => {
      const created = await service.create({ name: 'Jane Doe', email: 'jane@example.com', role: 'designer', color: '#ffffff' })
      const found = await service.getById(created.id)
      expect(found?.name).toBe('Jane Doe')
    })

    it('returns undefined for a non-existent id', async () => {
      const found = await service.getById('non-existent-id')
      expect(found).toBeUndefined()
    })
  })

  describe('create', () => {
    it('assigns a unique id and createdAt timestamp', async () => {
      const created = await service.create({ name: 'New Employee', email: 'new@example.com', role: 'qa', color: '#111111' })
      expect(created.id).toBeTruthy()
      expect(created.createdAt).toBeTruthy()
    })

    it('persists the new employee so it appears in getAll', async () => {
      const created = await service.create({ name: 'Persisted', email: 'persisted@example.com', role: 'manager', color: '#222222' })
      const all = await service.getAll()
      expect(all.find((e) => e.id === created.id)).toBeDefined()
    })
  })

  describe('update', () => {
    it('updates only the provided fields, keeping the rest unchanged', async () => {
      const created = await service.create({ name: 'Original Name', email: 'original@example.com', role: 'developer', color: '#333333' })
      const updated = await service.update(created.id, { email: 'updated@example.com' })

      expect(updated.email).toBe('updated@example.com')
      expect(updated.name).toBe('Original Name')
      expect(updated.role).toBe('developer')
    })

    it('throws an error when the id does not exist', async () => {
      await expect(service.update('non-existent-id', { name: 'X' })).rejects.toThrow()
    })
  })

  describe('delete', () => {
    it('removes the employee so it no longer appears in getAll', async () => {
      const created = await service.create({ name: 'To Be Deleted', email: 'delete@example.com', role: 'hr', color: '#444444' })
      await service.delete(created.id)

      const all = await service.getAll()
      expect(all.find((e) => e.id === created.id)).toBeUndefined()
    })

    it('does not throw when deleting a non-existent id', async () => {
      await expect(service.delete('non-existent-id')).resolves.not.toThrow()
    })
  })
})