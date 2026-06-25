<template>
  <v-dialog :model-value="modelValue" max-width="480" @update:model-value="(v) => emit('update:modelValue', v)">
    <v-card :title="isEditMode ? 'Edit time entry' : 'Add time entry'">
      <v-card-text>
        <v-form ref="formRef">
          <v-select
            v-model="form.employeeId"
            label="Employee"
            :items="employeeOptions"
            :rules="requiredRule"
            :disabled="isEditMode"
            class="mb-2"
          />
          <v-text-field v-model="form.date" label="Date" type="date" :rules="requiredRule" class="mb-2" />
          <div class="d-flex ga-3">
            <v-text-field v-model="form.checkIn" label="Check-in time" type="time" :rules="requiredRule" />
            <v-text-field
              v-model="form.checkOut"
              label="Check-out time (leave blank if still in progress)"
              type="time"
              :rules="checkOutAfterInRule"
            />
          </div>
          <v-textarea v-model="form.note" label="Note" rows="2" class="mb-2" />
        </v-form>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="handleCancel">Cancel</v-btn>
        <v-btn color="primary" variant="flat" @click="handleSave">Save</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { Employee, TimeEntry, TimeEntryCreatePayload } from '@/types'
import { todayISO } from '@/utils/time'

const props = defineProps<{
  modelValue: boolean
  employees: Employee[]
  entry?: TimeEntry | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  save: [payload: TimeEntryCreatePayload]
}>()

const form = ref<TimeEntryCreatePayload>({
  employeeId: '',
  date: todayISO(),
  checkIn: '08:30',
  checkOut: '17:30',
  note: '',
})

const formRef = ref()
const isEditMode = computed(() => Boolean(props.entry))

const employeeOptions = computed(() => props.employees.map((e) => ({ title: e.name, value: e.id })))

const requiredRule = [(v: string) => !!v || 'Required']
const checkOutAfterInRule = computed(() => [
  (v: string) => {
    if (!v) return true
    return v > form.value.checkIn || 'Check-out time must be after check-in time'
  },
])

watch(
  () => props.modelValue,
  (open) => {
    if (!open) return
    if (props.entry) {
      const { employeeId, date, checkIn, checkOut, note } = props.entry
      form.value = { employeeId, date, checkIn, checkOut, note }
    } else {
      form.value = {
        employeeId: props.employees[0]?.id ?? '',
        date: todayISO(),
        checkIn: '08:30',
        checkOut: '17:30',
        note: '',
      }
    }
    formRef.value?.resetValidation()
  },
)

async function handleSave() {
  const result = await formRef.value?.validate()
  if (!result?.valid) return
  emit('save', { ...form.value, checkOut: form.value.checkOut || null })
  emit('update:modelValue', false)
}

function handleCancel() {
  emit('update:modelValue', false)
}
</script>