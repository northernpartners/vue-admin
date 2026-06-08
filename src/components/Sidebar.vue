<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: 'icon-[tabler--chart-line]' },
  { path: '/users', label: 'Users', icon: 'icon-[tabler--users]' },
  { path: '/projects', label: 'Projects', icon: 'icon-[tabler--folder]' },
]
</script>

<template>
  <aside 
    id="main-sidebar"
    class="overlay [--auto-close:sm] sm:shadow-none overlay-open:translate-x-0 drawer drawer-start hidden max-w-64 sm:fixed sm:z-0 sm:flex sm:translate-x-0 sm:top-[57px] sm:h-[calc(100vh-57px)] bg-base-100 border-e border-base-content/10"
    role="dialog" 
    tabindex="-1"
  >
    <div class="drawer-body px-2 pt-4">
      <ul class="menu p-0">
        <li v-for="item in menuItems" :key="item.path">
          <RouterLink 
            :to="item.path"
            :class="route.path === item.path ? 'menu-active' : ''"
          >
            <span :class="item.icon" class="size-5"></span>
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>
    </div>
  </aside>
</template>
