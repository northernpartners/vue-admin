<script setup>
import { ref, onMounted } from 'vue'
import { loadData } from '../services/dataService'

const users = ref([])
const loading = ref(true)

onMounted(async () => {
  users.value = await loadData('users.json')
  loading.value = false
})
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-slate-800 mb-6">Users</h1>
    
    <div v-if="loading" class="text-slate-500">Loading...</div>
    
    <div v-else class="bg-white rounded-lg shadow overflow-hidden">
      <table class="w-full">
        <thead class="bg-slate-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Name</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Email</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Role</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200">
          <tr v-for="user in users" :key="user.id" class="hover:bg-slate-50">
            <td class="px-6 py-4 text-sm text-slate-900">{{ user.name }}</td>
            <td class="px-6 py-4 text-sm text-slate-500">{{ user.email }}</td>
            <td class="px-6 py-4 text-sm text-slate-500">{{ user.role }}</td>
            <td class="px-6 py-4">
              <span 
                class="px-2 py-1 text-xs rounded-full"
                :class="user.status === 'active' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-slate-100 text-slate-800'"
              >
                {{ user.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
