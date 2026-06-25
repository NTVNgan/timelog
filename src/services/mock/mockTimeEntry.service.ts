import type { ITimeEntryService } from '../timeEntry.service'
import type { TimeEntry, TimeEntryCreatePayload, TimeEntryUpdatePayload, TimeEntryFilter } from '@/types'
import { delay, readStorage, writeStorage, generateId } from './storage.helper'
import { SEED_TIME_ENTRIES } from './seed'
import { isDateInRange } from '@/utils/time'

const STORAGE_KEY = 'timelog:timeEntries'

export class MockTimeEntryService implements ITimeEntryService {
  async getAll(filter?: TimeEntryFilter): Promise<TimeEntry[]> {
    await delay()
    const all = readStorage<TimeEntry>(STORAGE_KEY, SEED_TIME_ENTRIES)

    if (!filter) return all

    return all.filter((entry) => {
      if (filter.employeeId && entry.employeeId !== filter.employeeId) return false
      if (!isDateInRange(entry.date, filter.fromDate, filter.toDate)) return false
      return true
    })
  }

  async getById(id: string): Promise<TimeEntry | undefined> {
    await delay()
    const all = readStorage<TimeEntry>(STORAGE_KEY, SEED_TIME_ENTRIES)
    return all.find((e) => e.id === id)
  }

  async create(payload: TimeEntryCreatePayload): Promise<TimeEntry> {
    await delay()
    const all = readStorage<TimeEntry>(STORAGE_KEY, SEED_TIME_ENTRIES)

    const newEntry: TimeEntry = {
      ...payload,
      checkOut: payload.checkOut ?? null,
      id: generateId('te'),
      createdAt: new Date().toISOString(),
    }

    writeStorage(STORAGE_KEY, [...all, newEntry])
    return newEntry
  }

  async update(id: string, payload: TimeEntryUpdatePayload): Promise<TimeEntry> {
    await delay()
    const all = readStorage<TimeEntry>(STORAGE_KEY, SEED_TIME_ENTRIES)
    const index = all.findIndex((e) => e.id === id)

    if (index === -1) {
      throw new Error(`TimeEntry with id "${id}" does not exist.`)
    }

    const updated: TimeEntry = { ...all[index], ...payload }
    all[index] = updated
    writeStorage(STORAGE_KEY, all)
    return updated
  }

  async delete(id: string): Promise<void> {
    await delay()
    const all = readStorage<TimeEntry>(STORAGE_KEY, SEED_TIME_ENTRIES)
    const filtered = all.filter((e) => e.id !== id)
    writeStorage(STORAGE_KEY, filtered)
  }
}