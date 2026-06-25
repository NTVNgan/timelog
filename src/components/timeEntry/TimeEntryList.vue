<template>
  <v-data-table
    :headers="headers"
    :items="rows"
    :loading="loading"
    no-data-text="No time entries yet."
    loading-text="Loading time entries..."
    items-per-page="10"
  >
    <template #item.employeeId="{ item }">
      <div v-if="item.employee" class="d-flex align-center ga-3 py-1">
        <EmployeeAvatar :name="item.employee.name" :color="item.employee.color" :size="32" />
        <span>{{ item.employee.name }}</span>
      </div>
      <span v-else class="text-medium-emphasis">Deleted</span>
    </template>

    <template #item.checkOut="{ item }">
      <v-chip v-if="!item.checkOut" size="small" color="success" variant="tonal">In progress</v-chip>
      <span v-else>{{ item.checkOut }}</span>
    </template>

    <template #item.hours="{ item }">
      {{ formatHours(calculateHours(item.checkIn, item.checkOut)) }}
    </template>

    <template #item.note="{ item }">
      <span class="text-truncate d-inline-block" style="max-width: 200px">{{ item.note || '—' }}</span>
    </template>

    <template #item.actions="{ item }">
      <v-btn icon="mdi-pencil-outline" variant="text" size="small" aria-label="Edit entry" @click="emit('edit', item)" />
      <v-btn icon="mdi-trash-can-outline" variant="text" size="small" color="error" aria-label="Delete entry" @click="emit('delete', item)" />
    </template>
  </v-data-table>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TimeEntry, Employee } from '@/types'
import EmployeeAvatar from '@/components/common/EmployeeAvatar.vue'
import { calculateHours, formatHours } from '@/utils/time'

const props = defineProps<{
  entries: TimeEntry[]
  employees: Employee[]
  loading?: boolean
}>()

const emit = defineEmits<{
  edit: [entry: TimeEntry]
  delete: [entry: TimeEntry]
}>()

const headers = [
  { title: 'Employee', key: 'employeeId', sortable: true },
  { title: 'Date', key: 'date', sortable: true },
  { title: 'Check-in', key: 'checkIn', sortable: true },
  { title: 'Check-out', key: 'checkOut', sortable: true },
  { title: 'Total hours', key: 'hours', sortable: false },
  { title: 'Note', key: 'note', sortable: false },
  { title: '', key: 'actions', sortable: false, align: 'end' as const },
]

const rows = computed(() =>
  props.entries
    .map((entry) => ({ ...entry, employee: props.employees.find((e) => e.id === entry.employeeId) }))
    .sort((a, b) => b.date.localeCompare(a.date) || b.checkIn.localeCompare(a.checkIn)),
)
</script>
