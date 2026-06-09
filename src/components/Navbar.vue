<script setup>
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
</script>

<template>
  <nav class="bg-card border-b border-border sticky top-0 z-10 h-[57px]">
    <div class="flex items-center justify-between h-full px-4">
      <!-- Logo -->
      <a class="text-xl font-semibold text-foreground" href="#">
        Admin Panel
      </a>
      
      <!-- Right side -->
      <div class="flex items-center gap-4">
        <Avatar class="h-9 w-9">
          <AvatarImage src="https://i.pravatar.cc/150?u=admin" alt="Admin" />
          <AvatarFallback>AD</AvatarFallback>
        </Avatar>
      </div>
    </div>
  </nav>
</template>
