<template>
  <v-card variant="flat" class="pa-4">
    <div class="text-subtitle-1 font-weight-medium mb-3">Quick Check-In / Check-Out</div>

    <v-list density="comfortable" class="bg-transparent">
      <v-list-item v-for="employee in employees" :key="employee.id" class="px-0">
        <template #prepend>
          <EmployeeAvatar :name="employee.name" :color="employee.color" :size="36" />
        </template>

        <v-list-item-title class="ml-3">{{ employee.name }}</v-list-item-title>
        <v-list-item-subtitle v-if="activeEntryFor(employee.id)" class="ml-3 text-success">
          In progress · {{ elapsedLabel(activeEntryFor(employee.id)!) }}
        </v-list-item-subtitle>
        <v-list-item-subtitle v-else class="ml-3">Not check-in today</v-list-item-subtitle>

        <template #append>
          <v-btn
            :color="activeEntryFor(employee.id) ? 'error' : 'primary'"
            :variant="activeEntryFor(employee.id) ? 'tonal' : 'flat'"
            size="small"
            @click="handleAction(employee.id)"
          >
            {{ activeEntryFor(employee.id) ? 'Check-out' : 'Check-in' }}
          </v-btn>
        </template>
      </v-list-item>
    </v-list>
  </v-card>
</template>

<script setup lang="ts">
import type { Employee, TimeEntry } from '@/types'
import EmployeeAvatar from '@/components/common/EmployeeAvatar.vue'
import { calculateHours, formatHours } from '@/utils/time'

const props = defineProps<{
  employees: Employee[]
  activeEntries: TimeEntry[]
}>()

const emit = defineEmits<{
  checkIn: [employeeId: string]
  checkOut: [entryId: string]
}>()

function activeEntryFor(employeeId: string): TimeEntry | undefined {
  return props.activeEntries.find((e) => e.employeeId === employeeId)
}

function handleAction(employeeId: string) {
  const active = activeEntryFor(employeeId)
  if (active) {
    emit('checkOut', active.id)
  } else {
    emit('checkIn', employeeId)
  }
}

function elapsedLabel(entry: TimeEntry): string {
  const now = new Date()
  const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  const hours = calculateHours(entry.checkIn, currentTime)
  return `${formatHours(hours)} (từ ${entry.checkIn})`
}
</script>