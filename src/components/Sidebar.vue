<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { LayoutDashboard, Users, FolderKanban, PanelLeft } from '@lucide/vue'
import { Button } from '@/components/ui/button'

const route = useRoute()
const isCollapsed = ref(false)

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/users', label: 'Users', icon: Users },
  { path: '/projects', label: 'Projects', icon: FolderKanban },
]

const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value
}
</script>

<template>
  <aside
    :class="[
      'fixed left-0 top-[57px] h-[calc(100vh-57px)] bg-card border-r border-border hidden sm:flex flex-col transition-all duration-300',
      isCollapsed ? 'w-16' : 'w-64'
    ]"
  >
    <nav class="flex-1 p-2">
      <ul class="flex flex-col gap-1">
        <li v-for="item in menuItems" :key="item.path">
          <RouterLink
            :to="item.path"
            :class="[
              'flex items-center gap-3 px-3 py-2 rounded-md text-foreground hover:bg-accent hover:text-accent-foreground transition-colors',
              { 'bg-accent text-accent-foreground font-medium': route.path === item.path },
              isCollapsed && 'justify-center px-2'
            ]"
            :title="item.label"
          >
            <component :is="item.icon" class="h-4 w-4 flex-shrink-0" />
            <span v-show="!isCollapsed" class="truncate">{{ item.label }}</span>
          </RouterLink>
        </li>
      </ul>
    </nav>
    <div class="flex items-center justify-end p-2">
      <Button
        variant="ghost"
        size="icon"
        @click="toggleSidebar"
        :class="['h-8 w-8', isCollapsed && 'rotate-180']"
      >
        <PanelLeft class="h-4 w-4" />
      </Button>
    </div>
  </aside>
</template>
