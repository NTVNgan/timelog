import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { Employee, EmployeeCreatePayload, EmployeeUpdatePayload } from '@/types'
import { employeeService } from '@/services'

export const useEmployeeStore = defineStore('employee', () => {
  // State
  const employees = ref<Employee[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  // Getters
  const employeeCount = computed(() => employees.value.length)
  const getEmployeeById = computed(() => {
    return (id: string) => employees.value.find((e) => e.id === id)
  })
  // Actions
  async function getEmployees(): Promise<void> {
    isLoading.value = true
    error.value = null
    try {
      employees.value = await employeeService.getAll()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unable to load employee list.'
    } finally {
      isLoading.value = false
    }
  }

  async function addEmployee(payload: EmployeeCreatePayload): Promise<Employee> {
    error.value = null
    try {
      const created = await employeeService.create(payload)
      employees.value.push(created)
      return created
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unable to create employees.'
      throw err
    }
  }

  async function editEmployee(id: string, payload: EmployeeUpdatePayload): Promise<Employee> {
    error.value = null
    try {
      const updated = await employeeService.update(id, payload)
      const index = employees.value.findIndex((e) => e.id === id)
      if (index !== -1) employees.value[index] = updated
      return updated
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unable to update employees.'
      throw err
    }
  }

  async function removeEmployee(id: string): Promise<void> {
    error.value = null
    try {
      await employeeService.delete(id)
      employees.value = employees.value.filter((e) => e.id !== id)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unable to remove employees.'
      throw err
    }
  }

  return {
    employees,
    isLoading,
    error,
    employeeCount,
    getEmployeeById,
    getEmployees,
    addEmployee,
    editEmployee,
    removeEmployee,
  }
})