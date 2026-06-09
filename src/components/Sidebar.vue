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
  <aside class="w-64 fixed left-0 top-[57px] h-[calc(100vh-57px)] bg-white border-r border-gray-200 hidden sm:flex flex-col">
    <nav class="flex-1 p-4">
      <ul class="space-y-1">
        <li v-for="item in menuItems" :key="item.path">
          <RouterLink 
            :to="item.path"
            class="flex items-center gap-3 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100"
            :class="{ 'bg-gray-100 font-medium': route.path === item.path }"
          >
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>
    </nav>
  </aside>
</template>
