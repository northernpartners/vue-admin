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
    class="overlay [--auto-close:sm] overlay-minified:w-17 sm:shadow-none overlay-open:translate-x-0 drawer drawer-start hidden w-64 sm:fixed sm:z-0 sm:flex sm:translate-x-0 sm:top-[57px] sm:h-[calc(100vh-57px)] bg-base-100 border-e border-base-content/10"
    role="dialog" 
    tabindex="-1"
  >
    <div class="drawer-body px-2 pt-4 flex-1">
      <ul class="menu p-0">
        <li v-for="item in menuItems" :key="item.path">
          <RouterLink 
            :to="item.path"
            :class="route.path === item.path ? 'menu-active' : ''"
          >
            <span :class="item.icon" class="size-5"></span>
            <span class="overlay-minified:hidden">{{ item.label }}</span>
          </RouterLink>
        </li>
      </ul>
    </div>
    <div class="drawer-footer p-2 border-t border-base-content/10 hidden sm:flex overlay-minified:justify-center">
      <button 
        type="button" 
        class="btn btn-text btn-sm gap-2 w-full overlay-minified:btn-circle overlay-minified:w-auto"
        aria-haspopup="dialog"
        aria-expanded="false"
        aria-controls="main-sidebar"
        aria-label="Toggle sidebar"
        data-overlay-minifier="#main-sidebar"
      >
        <span class="icon-[tabler--layout-sidebar-left-collapse] size-5 overlay-minified:hidden"></span>
        <span class="overlay-minified:hidden">Collapse</span>
        <span class="icon-[tabler--layout-sidebar-left-expand] size-5 hidden overlay-minified:block"></span>
      </button>
    </div>
  </aside>
</template>
