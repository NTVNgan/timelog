<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" :rail="rail" permanent @click="rail = false">
      <v-list-item prepend-icon="mdi-timer-check-outline" title="TimeLog" subtitle="Time & Attendance" nav>
        <template #append>
          <v-btn variant="text" icon="mdi-chevron-left" size="small" @click.stop="rail = !rail" />
        </template>
      </v-list-item>

      <v-divider />

      <v-list nav density="comfortable">
        <v-list-item
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :prepend-icon="item.icon"
          :title="item.title"
          :active="route.path === item.to"
          rounded="lg"
        />
      </v-list>
    </v-navigation-drawer>

    <v-app-bar flat color="surface" border>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-toolbar-title class="text-subtitle-1 font-weight-medium">
        {{ navItems.find((i) => i.to === route.path)?.title ?? 'TimeLog' }}
      </v-toolbar-title>
    </v-app-bar>

    <v-main class="bg-background">
      <v-container fluid class="py-6">
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const drawer = ref(true)
const rail = ref(false)

const navItems = [
  { title: 'Dashboard', icon: 'mdi-view-dashboard-outline', to: '/' },
  { title: 'Employees', icon: 'mdi-account-group-outline', to: '/employees' },
  { title: 'Time Entries', icon: 'mdi-clock-outline', to: '/time-entries' },
]
</script>