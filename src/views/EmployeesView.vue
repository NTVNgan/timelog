<template>
  <div>
    <div class="d-flex justify-space-between align-center mb-4">
      <div>
        <div class="text-h6 font-weight-bold">Employees</div>
        <div class="text-body-2 text-medium-emphasis">
          {{ store.employeeCount }} employees
        </div>
      </div>
      <v-btn color="primary" variant="flat" prepend-icon="mdi-plus" @click="openCreateDialog">
        Add employee
      </v-btn>
    </div>

    <v-alert v-if="store.error" type="error" variant="tonal" class="mb-4" closable>
      {{ store.error }}
    </v-alert>

    <v-card variant="flat">
      <EmployeeList
        :employees="store.employees"
        :loading="store.isLoading"
        @edit="openEditDialog"
        @delete="openDeleteDialog"
      />
    </v-card>

    <EmployeeFormDialog v-model="formDialogOpen" :employee="editingEmployee" @save="handleSave" />

    <ConfirmDialog
      v-model="confirmDialogOpen"
      title="Delete employee"
      :message="`Delete ${deletingEmployee?.name}? Related time entries will not be deleted.`"
      @confirm="handleConfirmDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useEmployeeStore } from '@/stores/employee.store'
import EmployeeList from '@/components/employee/EmployeeList.vue'
import EmployeeFormDialog from '@/components/employee/EmployeeFormDialog.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import type { Employee, EmployeeCreatePayload } from '@/types'

const store = useEmployeeStore()

const formDialogOpen = ref(false)
const confirmDialogOpen = ref(false)
const editingEmployee = ref<Employee | null>(null)
const deletingEmployee = ref<Employee | null>(null)

onMounted(() => {
  store.getEmployees()
})

function openCreateDialog() {
  editingEmployee.value = null
  formDialogOpen.value = true
}

function openEditDialog(employee: Employee) {
  editingEmployee.value = employee
  formDialogOpen.value = true
}

function openDeleteDialog(employee: Employee) {
  deletingEmployee.value = employee
  confirmDialogOpen.value = true
}

async function handleSave(payload: EmployeeCreatePayload) {
  if (editingEmployee.value) {
    await store.editEmployee(editingEmployee.value.id, payload)
  } else {
    await store.addEmployee(payload)
  }
}

async function handleConfirmDelete() {
  if (!deletingEmployee.value) return
  await store.removeEmployee(deletingEmployee.value.id)
  deletingEmployee.value = null
}
</script>

