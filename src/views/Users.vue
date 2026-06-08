<script setup>
import { ref, onMounted } from 'vue'
import { loadData, saveData } from '../services/dataService'

const users = ref([])
const loading = ref(true)
const editingUser = ref(null)
const isAddingNew = ref(false)

const roles = ['Admin', 'Editor', 'Viewer']
const statuses = ['active', 'inactive']

onMounted(async () => {
  users.value = await loadData('users.json')
  loading.value = false
})

const openEditModal = (user) => {
  isAddingNew.value = false
  editingUser.value = { ...user }
}

const openAddModal = () => {
  isAddingNew.value = true
  const maxId = users.value.reduce((max, u) => Math.max(max, u.id), 0)
  editingUser.value = {
    id: maxId + 1,
    name: '',
    email: '',
    role: 'Viewer',
    status: 'active',
    avatar: `https://i.pravatar.cc/150?u=${Date.now()}`
  }
}

const closeModal = () => {
  editingUser.value = null
  isAddingNew.value = false
}

const saveUser = () => {
  if (isAddingNew.value) {
    users.value.push({ ...editingUser.value })
  } else {
    const idx = users.value.findIndex(u => u.id === editingUser.value.id)
    if (idx !== -1) {
      users.value[idx] = { ...editingUser.value }
    }
  }
  saveData('users.json', users.value)
  closeModal()
}
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-slate-800">Users</h1>
      <button 
        @click="openAddModal"
        class="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
      >
        Add User
      </button>
    </div>
    
    <div v-if="loading" class="text-slate-500">Loading...</div>
    
    <div v-else class="bg-white rounded-lg shadow overflow-hidden">
      <table class="w-full">
        <thead class="bg-slate-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">User</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Email</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Role</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
            <th class="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200">
          <tr v-for="user in users" :key="user.id" class="group hover:bg-slate-50">
            <td class="px-6 py-4 text-sm text-slate-900">
              <div class="flex items-center gap-3">
                <img :src="user.avatar" :alt="user.name" class="w-8 h-8 rounded-full" />
                <span>{{ user.name }}</span>
              </div>
            </td>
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
            <td class="px-6 py-4">
              <div class="flex gap-3 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  @click="openEditModal(user)"
                  class="text-slate-400 hover:text-blue-600 cursor-pointer"
                  title="Edit"
                >
                  <i class="fa-solid fa-pen-to-square"></i>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Edit User Modal -->
    <div v-if="editingUser" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg shadow-xl p-6 w-96">
        <h2 class="text-lg font-bold text-slate-800 mb-4">{{ isAddingNew ? 'Add User' : 'Edit User' }}</h2>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Name</label>
            <input 
              v-model="editingUser.name"
              type="text"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input 
              v-model="editingUser.email"
              type="email"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Role</label>
            <select 
              v-model="editingUser.role"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option v-for="role in roles" :key="role" :value="role">{{ role }}</option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Status</label>
            <select 
              v-model="editingUser.status"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option v-for="status in statuses" :key="status" :value="status">{{ status }}</option>
            </select>
          </div>
        </div>

        <div class="flex justify-end gap-2 mt-6">
          <button 
            @click="closeModal"
            class="px-4 py-2 text-sm text-slate-600 hover:text-slate-800"
          >
            Cancel
          </button>
          <button 
            @click="saveUser"
            class="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
