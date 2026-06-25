export type TimeEntryStatus = 'in-progress' | 'completed'

export interface TimeEntry {
  id: string
  employeeId: string
  date: string
  checkIn: string
  checkOut: string | null
  note: string
  createdAt: string
}

export type TimeEntryCreatePayload = Omit<TimeEntry, 'id' | 'createdAt' | 'checkOut'> & {
  checkOut?: string | null
}

export type TimeEntryUpdatePayload = Partial<Omit<TimeEntry, 'id' | 'createdAt' | 'employeeId'>>

export interface TimeEntryFilter {
  employeeId?: string
  fromDate?: string
  toDate?: string
}