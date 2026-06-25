<template>
  <v-data-table
    :headers="headers"
    :items="employees"
    :loading="loading"
    no-data-text="No result"
    loading-text="Loading..."
    items-per-page="10"
  >
    <template #item.name="{ item }">
      <div class="d-flex align-center ga-3 py-1">
        <EmployeeAvatar :name="item.name" :color="item.color" :size="36" />
        <span class="font-weight-medium">{{ item.name }}</span>
      </div>
    </template>

    <template #item.role="{ item }">
      <v-chip size="small" variant="tonal">{{ ROLE_LABELS[item.role] }}</v-chip>
    </template>

    <template #item.actions="{ item }">
      <v-btn icon="mdi-pencil-outline" variant="text" size="small" aria-label="Edit" @click="emit('edit', item)" />
      <v-btn icon="mdi-trash-can-outline" variant="text" size="small" color="error" aria-label="Delete" @click="emit('delete', item)" />
    </template>
  </v-data-table>
</template>

<script setup lang="ts">
import type { Employee } from '@/types'
import EmployeeAvatar from '@/components/common/EmployeeAvatar.vue'

defineProps<{
  employees: Employee[]
  loading?: boolean
}>()

const emit = defineEmits<{
  edit: [employee: Employee]
  delete: [employee: Employee]
}>()

const ROLE_LABELS: Record<string, string> = {
  developer: 'Developer',
  designer: 'Designer',
  manager: 'Manager',
  qa: 'QA',
  hr: 'HR',
}

const headers = [
  { title: 'Name', key: 'name', sortable: true },
  { title: 'Email', key: 'email', sortable: true },
  { title: 'Role', key: 'role', sortable: true },
  { title: '', key: 'actions', sortable: false, align: 'end' as const },
]
</script>