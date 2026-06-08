<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const collapsed = ref(false)

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: 'fa-solid fa-chart-line' },
  { path: '/users', label: 'Users', icon: 'fa-solid fa-users' },
  { path: '/projects', label: 'Projects', icon: 'fa-solid fa-folder-open' },
]

const toggleCollapse = () => {
  collapsed.value = !collapsed.value
}
</script>

<template>
  <aside 
    class="bg-slate-800 text-white min-h-screen p-4 transition-all duration-300"
    :class="collapsed ? 'w-16' : 'w-64'"
  >
    <div class="flex items-center mb-8 px-2" :class="collapsed ? 'justify-center' : 'justify-between'">
      <span v-show="!collapsed" class="text-xl font-bold whitespace-nowrap overflow-hidden">Admin Panel</span>
      <button 
        @click="toggleCollapse" 
        class="text-slate-400 hover:text-white cursor-pointer"
        :title="collapsed ? 'Expand' : 'Collapse'"
      >
        <i :class="collapsed ? 'fa-solid fa-angles-right' : 'fa-solid fa-angles-left'"></i>
      </button>
    </div>
    <nav>
      <RouterLink
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        class="flex items-center gap-3 py-2 rounded-lg mb-1 transition-colors"
        :class="[
          route.path === item.path 
            ? 'bg-slate-700 text-white' 
            : 'text-slate-300 hover:bg-slate-700 hover:text-white',
          collapsed ? 'justify-center px-0' : 'px-3'
        ]"
        :title="collapsed ? item.label : ''"
      >
        <i :class="item.icon" class="w-5 text-center"></i>
        <span v-show="!collapsed" class="whitespace-nowrap overflow-hidden">{{ item.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>
