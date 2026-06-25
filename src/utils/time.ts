export function calculateHours(checkIn: string, checkOut: string | null): number {
  if (!checkOut) return 0

  const [inH, inM] = checkIn.split(':').map(Number)
  const [outH, outM] = checkOut.split(':').map(Number)

  if ([inH, inM, outH, outM].some((n) => Number.isNaN(n))) return 0

  const minutesIn = inH * 60 + inM
  const minutesOut = outH * 60 + outM
  const diff = minutesOut - minutesIn

  if (diff <= 0) return 0

  return Math.round((diff / 60) * 100) / 100
}

export function formatHours(hours: number): string {
  if (hours <= 0) return '0h'
  const h = Math.floor(hours)
  const m = Math.round((hours - h) * 60)
  if (m === 0) return `${h}h`
  return `${h}h ${m}m`
}

export function todayISO(): string {
  const d = new Date()
  const offset = d.getTimezoneOffset()
  const local = new Date(d.getTime() - offset * 60 * 1000)
  return local.toISOString().slice(0, 10)
}

export function currentWeekRange(referenceDate: Date = new Date()): { fromDate: string; toDate: string } {
  const day = referenceDate.getDay()
  const diffToMonday = day === 0 ? -6 : 1 - day

  const monday = new Date(referenceDate)
  monday.setDate(referenceDate.getDate() + diffToMonday)
  monday.setHours(0, 0, 0, 0)

  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)

  return {
    fromDate: toISODate(monday),
    toDate: toISODate(sunday),
  }
}

function toISODate(d: Date): string {
  const offset = d.getTimezoneOffset()
  const local = new Date(d.getTime() - offset * 60 * 1000)
  return local.toISOString().slice(0, 10)
}

export function isDateInRange(date: string, fromDate?: string, toDate?: string): boolean {
  if (fromDate && date < fromDate) return false
  if (toDate && date > toDate) return false
  return true
}