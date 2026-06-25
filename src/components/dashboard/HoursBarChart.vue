<template>
  <v-card variant="flat" class="pa-4">
    <div class="text-subtitle-1 font-weight-medium mb-4">Total Working Hours</div>
    <div v-if="rows.length === 0" class="text-medium-emphasis text-body-2">No attendance records available.</div>
    <div v-for="row in rows" :key="row.employee.id" class="mb-3">
      <div class="d-flex justify-space-between text-body-2 mb-1">
        <span>{{ row.employee.name }}</span>
        <span class="font-weight-medium">{{ formatHours(row.hours) }}</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill" :style="{ width: `${row.percent}%`, backgroundColor: row.employee.color }" />
      </div>
    </div>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Employee } from '@/types'
import { formatHours } from '@/utils/time'

const props = defineProps<{
  employees: Employee[]
  hoursByEmployee: Map<string, number>
}>()

const rows = computed(() => {
  const maxHours = Math.max(1, ...Array.from(props.hoursByEmployee.values()))
  return props.employees
    .map((employee) => {
      const hours = props.hoursByEmployee.get(employee.id) ?? 0
      return { employee, hours, percent: Math.round((hours / maxHours) * 100) }
    })
    .sort((a, b) => b.hours - a.hours)
})
</script>

<style scoped>
.bar-track { width: 100%; height: 8px; background-color: rgba(0, 0, 0, 0.06); border-radius: 999px; overflow: hidden; }
.bar-fill { height: 100%; border-radius: 999px; transition: width 0.3s ease; }
</style>