<template>
  <v-dialog
    :model-value="modelValue"
    max-width="480"
    @update:model-value="(v) => emit('update:modelValue', v)"
  >
    <v-card :title="isEditMode ? 'Edit Employee' : 'Add New Employee'">
      <v-card-text>
        <v-form ref="formRef">
          <v-text-field v-model="form.name" label="Full Name" :rules="nameRules" class="mb-2" />
          <v-text-field v-model="form.email" label="Email" :rules="emailRules" class="mb-2" />
          <v-select v-model="form.role" label="Role" :items="ROLE_OPTIONS" class="mb-2" />
          <div class="mb-1 text-caption text-medium-emphasis">Avatar Color</div>
          <div class="d-flex ga-2">
            <button
              v-for="c in AVATAR_COLORS"
              :key="c"
              type="button"
              class="color-swatch"
              :style="{ backgroundColor: c, outline: form.color === c ? `2px solid ${c}` : 'none' }"
              :aria-label="`Choose ${c}`"
              @click="form.color = c"
            >
              <v-icon v-if="form.color === c" icon="mdi-check" size="16" color="white" />
            </button>
          </div>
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
import type { Employee, EmployeeCreatePayload, EmployeeRole } from '@/types'

const props = defineProps<{
  modelValue: boolean
  employee?: Employee | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  save: [payload: EmployeeCreatePayload]
}>()

const ROLE_OPTIONS: { title: string; value: EmployeeRole }[] = [
  { title: 'Developer', value: 'developer' },
  { title: 'Designer', value: 'designer' },
  { title: 'Manager', value: 'manager' },
  { title: 'QA', value: 'qa' },
  { title: 'HR', value: 'hr' },
]

const AVATAR_COLORS = ['#5B8DEF', '#F2789F', '#3DD9B3', '#F2B84B', '#9B7CF2', '#4BC0E0']

const form = ref<EmployeeCreatePayload>({
  name: '',
  email: '',
  role: 'developer',
  color: AVATAR_COLORS[0],
})

const formRef = ref()
const isEditMode = computed(() => Boolean(props.employee))

const nameRules = [(v: string) => !!v.trim() || 'Name is required']
const emailRules = [
  (v: string) => !!v.trim() || 'Email is required',
  (v: string) => /^\S+@\S+\.\S+$/.test(v) || 'Invalid email address',
]

watch(
  () => props.modelValue,
  (open) => {
    if (!open) return
    if (props.employee) {
      const { name, email, role, color } = props.employee
      form.value = { name, email, role, color }
    } else {
      form.value = {
        name: '',
        email: '',
        role: 'developer',
        color: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
      }
    }
    formRef.value?.resetValidation()
  },
)

async function handleSave() {
  const result = await formRef.value?.validate()
  if (!result?.valid) return
  emit('save', { ...form.value })
  emit('update:modelValue', false)
}

function handleCancel() {
  emit('update:modelValue', false)
}
</script>

<style scoped>
.color-swatch {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  outline-offset: 2px;
  border: none;
}
</style>