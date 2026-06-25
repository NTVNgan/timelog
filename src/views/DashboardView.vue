<template>
  <div>
    <v-row>
      <v-col cols="12" sm="4">
        <StatCard
          label="Total hours today"
          :value="formatHours(timeEntryStore.totalHoursToday)"
          icon="mdi-calendar-today-outline"
          color="primary"
        />
      </v-col>
      <v-col cols="12" sm="4">
        <StatCard
          label="Total hours this week"
          :value="formatHours(timeEntryStore.totalHoursThisWeek)"
          icon="mdi-calendar-week-outline"
          color="secondary"
        />
      </v-col>
      <v-col cols="12" sm="4">
        <StatCard
          label="Currently working"
          :value="`${activeCount} people`"
          icon="mdi-account-clock-outline"
          color="success"
        />
      </v-col>
    </v-row>

    <v-row class="mt-2">
      <v-col cols="12" md="7">
        <CheckInOutPanel
          :employees="employeeStore.employees"
          :active-entries="timeEntryStore.activeEntries"
          @check-in="handleCheckIn"
          @check-out="handleCheckOut"
        />
      </v-col>
      <v-col cols="12" md="5">
        <HoursBarChart
          :employees="employeeStore.employees"
          :hours-by-employee="timeEntryStore.totalHoursByEmployee"
        />
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useEmployeeStore } from '@/stores/employee.store'
import { useTimeEntryStore } from '@/stores/timeEntry.store'
import StatCard from '@/components/dashboard/StatCard.vue'
import HoursBarChart from '@/components/dashboard/HoursBarChart.vue'
import CheckInOutPanel from '@/components/timeEntry/CheckInOutPanel.vue'
import { formatHours } from '@/utils/time'

const employeeStore = useEmployeeStore()
const timeEntryStore = useTimeEntryStore()

onMounted(async () => {
  await Promise.all([employeeStore.getEmployees(), timeEntryStore.getEntries()])
})

const activeCount = computed(() => timeEntryStore.activeEntries.length)

async function handleCheckIn(employeeId: string) {
  const now = new Date()
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  await timeEntryStore.checkIn(employeeId, time)
}

async function handleCheckOut(entryId: string) {
  const now = new Date()
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  await timeEntryStore.checkOut(entryId, time)
}
</script>
