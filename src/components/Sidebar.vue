<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const menuItems = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/users', label: 'Users' },
  { path: '/projects', label: 'Projects' },
]
</script>

<template>
  <aside class="w-64 fixed left-0 top-[57px] h-[calc(100vh-57px)] bg-card border-r border-border hidden sm:flex flex-col">
    <nav class="flex-1 p-4">
      <ul class="flex flex-col gap-1">
        <li v-for="item in menuItems" :key="item.path">
          <RouterLink 
            :to="item.path"
            class="flex items-center gap-3 px-3 py-2 rounded-md text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            :class="{ 'bg-accent text-accent-foreground font-medium': route.path === item.path }"
          >
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>
    </nav>
  </aside>
</template>
