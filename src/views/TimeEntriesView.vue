<template>
  <div>
    <div class="d-flex justify-space-between align-center mb-4 flex-wrap ga-3">
      <div>
        <div class="text-h6 font-weight-bold">Time entries</div>
        <div class="text-body-2 text-medium-emphasis">
          {{ filteredEntries.length }} entries
        </div>
      </div>
      <div class="d-flex ga-3">
        <v-select
          v-model="employeeFilter"
          :items="employeeOptions"
          label="Filter by employee"
          density="compact"
          hide-details
          style="min-width: 220px"
        />
        <v-btn color="primary" variant="flat" prepend-icon="mdi-plus" @click="openCreateDialog">
          Add entry
        </v-btn>
      </div>
    </div>

    <v-alert v-if="timeEntryStore.error" type="error" variant="tonal" class="mb-4" closable>
      {{ timeEntryStore.error }}
    </v-alert>

    <v-card variant="flat">
      <TimeEntryList
        :entries="filteredEntries"
        :employees="employeeStore.employees"
        :loading="timeEntryStore.isLoading"
        @edit="openEditDialog"
        @delete="openDeleteDialog"
      />
    </v-card>

    <TimeEntryFormDialog
      v-model="formDialogOpen"
      :employees="employeeStore.employees"
      :entry="editingEntry"
      @save="handleSave"
    />

    <ConfirmDialog
      v-model="confirmDialogOpen"
      title="Delete time entry"
      message="Are you sure you want to delete this entry?"
      @confirm="handleConfirmDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useEmployeeStore } from '@/stores/employee.store'
import { useTimeEntryStore } from '@/stores/timeEntry.store'
import TimeEntryList from '@/components/timeEntry/TimeEntryList.vue'
import TimeEntryFormDialog from '@/components/timeEntry/TimeEntryFormDialog.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import type { TimeEntry, TimeEntryCreatePayload } from '@/types'

const employeeStore = useEmployeeStore()
const timeEntryStore = useTimeEntryStore()

const formDialogOpen = ref(false)
const confirmDialogOpen = ref(false)
const editingEntry = ref<TimeEntry | null>(null)
const deletingEntry = ref<TimeEntry | null>(null)
const employeeFilter = ref<string | null>(null)

onMounted(async () => {
  await Promise.all([employeeStore.getEmployees(), timeEntryStore.getEntries()])
})

const employeeOptions = computed(() => [
  { title: 'All employees', value: null },
  ...employeeStore.employees.map((e) => ({ title: e.name, value: e.id })),
])

const filteredEntries = computed(() => {
  if (!employeeFilter.value) return timeEntryStore.entries
  return timeEntryStore.entries.filter((e) => e.employeeId === employeeFilter.value)
})

function openCreateDialog() {
  editingEntry.value = null
  formDialogOpen.value = true
}

function openEditDialog(entry: TimeEntry) {
  editingEntry.value = entry
  formDialogOpen.value = true
}

function openDeleteDialog(entry: TimeEntry) {
  deletingEntry.value = entry
  confirmDialogOpen.value = true
}

async function handleSave(payload: TimeEntryCreatePayload) {
  if (editingEntry.value) {
    await timeEntryStore.editEntry(editingEntry.value.id, payload)
  } else {
    await timeEntryStore.addManualEntry(payload)
  }
}

async function handleConfirmDelete() {
  if (!deletingEntry.value) return
  await timeEntryStore.removeEntry(deletingEntry.value.id)
  deletingEntry.value = null
}
</script>

