<template>
  <v-dialog
    :model-value="modelValue"
    max-width="400"
    @update:model-value="(v) => emit('update:modelValue', v)"
  >
    <v-card :title="title ?? 'Delete'">
      <v-card-text>
        {{ message ?? 'Are you sure you want to delete this item? This action cannot be undone' }}
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="emit('update:modelValue', false)">Cancel</v-btn>
        <v-btn color="error" variant="flat" @click="handleConfirm">Delete</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: boolean
  title?: string
  message?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: []
}>()

function handleConfirm() {
  emit('confirm')
  emit('update:modelValue', false)
}
</script>