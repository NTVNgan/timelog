import type { Employee, EmployeeCreatePayload, EmployeeUpdatePayload } from '@/types'

export interface IEmployeeService {
  getAll(): Promise<Employee[]>
  getById(id: string): Promise<Employee | undefined>
  create(payload: EmployeeCreatePayload): Promise<Employee>
  update(id: string, payload: EmployeeUpdatePayload): Promise<Employee>
  delete(id: string): Promise<void>
}