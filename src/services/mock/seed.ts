import type { Employee, TimeEntry } from '@/types'
import { todayISO } from '@/utils/time'

export const SEED_EMPLOYEES: Employee[] = [
  {
    id: 'emp_1',
    name: 'A',
    email: 'a@timelog.dev',
    role: 'developer',
    color: '#5B8DEF',
    createdAt: '2025-01-10T08:00:00.000Z',
  },
  {
    id: 'emp_2',
    name: 'B',
    email: 'b@timelog.dev',
    role: 'designer',
    color: '#F2789F',
    createdAt: '2025-01-12T08:00:00.000Z',
  },
  {
    id: 'emp_3',
    name: 'C',
    email: 'c@timelog.dev',
    role: 'manager',
    color: '#3DD9B3',
    createdAt: '2025-01-15T08:00:00.000Z',
  },
  {
    id: 'emp_4',
    name: 'D',
    email: 'd@timelog.dev',
    role: 'qa',
    color: '#F2B84B',
    createdAt: '2025-01-20T08:00:00.000Z',
  },
]

const today = todayISO()

export const SEED_TIME_ENTRIES: TimeEntry[] = [
  {
    id: 'te_1',
    employeeId: 'emp_1',
    date: today,
    checkIn: '08:30',
    checkOut: null,
    note: 'Create Dashboard page',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'te_2',
    employeeId: 'emp_2',
    date: today,
    checkIn: '09:00',
    checkOut: '17:30',
    note: 'Design for Employees page',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'te_3',
    employeeId: 'emp_3',
    date: today,
    checkIn: '08:00',
    checkOut: '16:00',
    note: 'Meet team + review sprint',
    createdAt: new Date().toISOString(),
  },
]