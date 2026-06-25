//union type
export type EmployeeRole = 'developer' | 'designer' | 'manager' | 'qa' | 'hr'

export interface Employee {
  id: string
  name: string
  email: string
  role: EmployeeRole
  color: string
  createdAt: string
}

// payload use for create - not use id/crreatedAt because service will generate itself
export type EmployeeCreatePayload = Omit<Employee, 'id' | 'createdAt'>
// payload for update - allow fix each part, partial to field optional
export type EmployeeUpdatePayload = Partial<EmployeeCreatePayload>