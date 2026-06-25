import { MockEmployeeService } from './mock/mockEmployee.service'
import { MockTimeEntryService } from './mock/mockTimeEntry.service'
import type { IEmployeeService } from './employee.service'
import type { ITimeEntryService } from './timeEntry.service'

export const employeeService: IEmployeeService = new MockEmployeeService()
export const timeEntryService: ITimeEntryService = new MockTimeEntryService()