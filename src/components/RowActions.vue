<script setup>
import { Button } from '@/components/ui/button'

defineProps({
  editLabel: {
    type: String,
    default: 'Edit'
  },
  actionLabel: {
    type: String,
    default: null
  }
})

defineEmits(['edit', 'action'])
</script>

<template>
  <div class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
    <Button
      @click="$emit('edit')"
      variant="ghost"
      size="sm"
      class="hover:bg-white hover:border-gray-300 cursor-pointer"
    >
      <slot name="edit-icon">
        <svg class="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
      </slot>
      {{ editLabel }}
    </Button>
    <Button
      v-if="actionLabel"
      @click="$emit('action')"
      variant="ghost"
      size="sm"
      class="hover:bg-white hover:border-gray-300 cursor-pointer"
    >
      <slot name="action-icon">
        <svg class="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" x2="20" y1="8" y2="14"/><line x1="23" x2="17" y1="11" y2="11"/></svg>
      </slot>
      {{ actionLabel }}
    </Button>
  </div>
</template>
