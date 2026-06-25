import type { IEmployeeService } from '../employee.service'
import type { Employee, EmployeeCreatePayload, EmployeeUpdatePayload } from '@/types'
import { delay, readStorage, writeStorage, generateId } from './storage.helper'
import { SEED_EMPLOYEES } from './seed'

const STORAGE_KEY = 'timelog:employees'

export class MockEmployeeService implements IEmployeeService {
  async getAll(): Promise<Employee[]> {
    await delay()
    return readStorage<Employee>(STORAGE_KEY, SEED_EMPLOYEES)
  }

  async getById(id: string): Promise<Employee | undefined> {
    await delay()
    const all = readStorage<Employee>(STORAGE_KEY, SEED_EMPLOYEES)
    return all.find((e) => e.id === id)
  }

  async create(payload: EmployeeCreatePayload): Promise<Employee> {
    await delay()
    const all = readStorage<Employee>(STORAGE_KEY, SEED_EMPLOYEES)

    const newEmployee: Employee = {
      ...payload,
      id: generateId('emp'),
      createdAt: new Date().toISOString(),
    }

    writeStorage(STORAGE_KEY, [...all, newEmployee])
    return newEmployee
  }

  async update(id: string, payload: EmployeeUpdatePayload): Promise<Employee> {
    await delay()
    const all = readStorage<Employee>(STORAGE_KEY, SEED_EMPLOYEES)
    const index = all.findIndex((e) => e.id === id)

    if (index === -1) {
      throw new Error(`Employee with id "${id}" not exist.`)
    }

    const updated: Employee = { ...all[index], ...payload }
    all[index] = updated
    writeStorage(STORAGE_KEY, all)
    return updated
  }

  async delete(id: string): Promise<void> {
    await delay()
    const all = readStorage<Employee>(STORAGE_KEY, SEED_EMPLOYEES)
    const filtered = all.filter((e) => e.id !== id)
    writeStorage(STORAGE_KEY, filtered)
  }
}