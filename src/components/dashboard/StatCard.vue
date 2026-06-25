<template>
  <v-card variant="flat" class="pa-4 h-100">
    <div class="d-flex align-center ga-3">
      <v-avatar :color="color ?? 'primary'" variant="tonal" size="44">
        <v-icon :icon="icon" size="22" />
      </v-avatar>
      <div>
        <div class="text-caption text-medium-emphasis">{{ label }}</div>
        <div class="text-h6 font-weight-bold">{{ value }}</div>
      </div>
    </div>
  </v-card>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  value: string
  icon: string
  color?: string
}>()
</script>