import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { TimeEntry, TimeEntryCreatePayload, TimeEntryUpdatePayload, TimeEntryFilter } from '@/types'
import { timeEntryService } from '@/services'
import { calculateHours, todayISO, currentWeekRange, isDateInRange } from '@/utils/time'

export const useTimeEntryStore = defineStore('timeEntry', () => {
  const entries = ref<TimeEntry[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const activeEntries = computed(() => entries.value.filter((e) => e.checkOut === null))

  const hoursOf = computed(() => {
    return (entry: TimeEntry) => calculateHours(entry.checkIn, entry.checkOut)
  })

  const totalHoursToday = computed(() => {
    const today = todayISO()
    return entries.value
      .filter((e) => e.date === today)
      .reduce((sum, e) => sum + calculateHours(e.checkIn, e.checkOut), 0)
  })

  const totalHoursThisWeek = computed(() => {
    const { fromDate, toDate } = currentWeekRange()
    return entries.value
      .filter((e) => isDateInRange(e.date, fromDate, toDate))
      .reduce((sum, e) => sum + calculateHours(e.checkIn, e.checkOut), 0)
  })

  const totalHoursByEmployee = computed(() => {
    const map = new Map<string, number>()
    for (const entry of entries.value) {
      const hours = calculateHours(entry.checkIn, entry.checkOut)
      map.set(entry.employeeId, (map.get(entry.employeeId) ?? 0) + hours)
    }
    return map
  })

  async function getEntries(filter?: TimeEntryFilter): Promise<void> {
    isLoading.value = true
    error.value = null
    try {
      entries.value = await timeEntryService.getAll(filter)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unable to load attendance data.'
    } finally {
      isLoading.value = false
    }
  }

  async function checkIn(employeeId: string, time: string, note = ''): Promise<TimeEntry> {
    error.value = null
    const payload: TimeEntryCreatePayload = {
      employeeId,
      date: todayISO(),
      checkIn: time,
      note,
    }
    try {
      const created = await timeEntryService.create(payload)
      entries.value.push(created)
      return created
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unable to check-in.'
      throw err
    }
  }

  async function checkOut(entryId: string, time: string): Promise<TimeEntry> {
    error.value = null
    try {
      const updated = await timeEntryService.update(entryId, { checkOut: time })
      const index = entries.value.findIndex((e) => e.id === entryId)
      if (index !== -1) entries.value[index] = updated
      return updated
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unable to check-out.'
      throw err
    }
  }

  async function addManualEntry(payload: TimeEntryCreatePayload): Promise<TimeEntry> {
    error.value = null
    try {
      const created = await timeEntryService.create(payload)
      entries.value.push(created)
      return created
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unable to create a record.'
      throw err
    }
  }

  async function editEntry(id: string, payload: TimeEntryUpdatePayload): Promise<TimeEntry> {
    error.value = null
    try {
      const updated = await timeEntryService.update(id, payload)
      const index = entries.value.findIndex((e) => e.id === id)
      if (index !== -1) entries.value[index] = updated
      return updated
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unable to update a record.'
      throw err
    }
  }

  async function removeEntry(id: string): Promise<void> {
    error.value = null
    try {
      await timeEntryService.delete(id)
      entries.value = entries.value.filter((e) => e.id !== id)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unable to remove a record.'
      throw err
    }
  }

  return {
    entries,
    isLoading,
    error,
    activeEntries,
    hoursOf,
    totalHoursToday,
    totalHoursThisWeek,
    totalHoursByEmployee,
    getEntries,
    checkIn,
    checkOut,
    addManualEntry,
    editEntry,
    removeEntry,
  }
})