<script setup>
import Navbar from './components/Navbar.vue'
import Sidebar from './components/Sidebar.vue'
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar />
    <div class="flex">
      <Sidebar />
      <main class="flex-1 p-6 sm:ml-64">
        <RouterView />
      </main>
    </div>
  </div>
</template>
