<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/users', label: 'Users', icon: '👥' },
  { path: '/projects', label: 'Projects', icon: '📁' },
]
</script>

<template>
  <aside class="w-64 bg-slate-800 text-white min-h-screen p-4">
    <div class="text-xl font-bold mb-8 px-2">Admin Panel</div>
    <nav>
      <RouterLink
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        class="flex items-center gap-3 px-3 py-2 rounded-lg mb-1 transition-colors"
        :class="route.path === item.path 
          ? 'bg-slate-700 text-white' 
          : 'text-slate-300 hover:bg-slate-700 hover:text-white'"
      >
        <span>{{ item.icon }}</span>
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>
