import type { TimeEntry, TimeEntryCreatePayload, TimeEntryUpdatePayload, TimeEntryFilter } from '@/types'

export interface ITimeEntryService {
  getAll(filter?: TimeEntryFilter): Promise<TimeEntry[]>
  getById(id: string): Promise<TimeEntry | undefined>
  create(payload: TimeEntryCreatePayload): Promise<TimeEntry>
  update(id: string, payload: TimeEntryUpdatePayload): Promise<TimeEntry>
  delete(id: string): Promise<void>
}