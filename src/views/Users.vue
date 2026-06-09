<script setup>
import { ref, computed, onMounted } from 'vue'
import { loadData, saveData } from '../services/dataService'

const users = ref([])
const loading = ref(true)
const editingUser = ref(null)
const isAddingNew = ref(false)

const sortColumn = ref('name')
const sortDirection = ref('asc')

const roles = ['Admin', 'Editor', 'Viewer']
const statuses = ['active', 'inactive']

const sortedUsers = computed(() => {
  return [...users.value].sort((a, b) => {
    let aVal = a[sortColumn.value]
    let bVal = b[sortColumn.value]
    if (typeof aVal === 'string') aVal = aVal.toLowerCase()
    if (typeof bVal === 'string') bVal = bVal.toLowerCase()
    if (aVal < bVal) return sortDirection.value === 'asc' ? -1 : 1
    if (aVal > bVal) return sortDirection.value === 'asc' ? 1 : -1
    return 0
  })
})

const toggleSort = (column) => {
  if (sortColumn.value === column) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortColumn.value = column
    sortDirection.value = 'asc'
  }
}

const getSortIcon = (column) => {
  if (sortColumn.value !== column) return '⇅'
  return sortDirection.value === 'asc' ? '↑' : '↓'
}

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
      <h1 class="text-2xl font-bold">Users</h1>
      <button @click="openAddModal" class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
        Add User
      </button>
    </div>
    
    <div v-if="loading" class="flex justify-center py-8">
      <span class="text-gray-400">Loading...</span>
    </div>
    
    <div v-else class="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th @click="toggleSort('name')" class="px-4 py-3 text-left text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-100">
                <div class="flex items-center gap-1">
                  User
                  <span>{{ getSortIcon('name') }}</span>
                </div>
              </th>
              <th @click="toggleSort('email')" class="px-4 py-3 text-left text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-100">
                <div class="flex items-center gap-1">
                  Email
                  <span>{{ getSortIcon('email') }}</span>
                </div>
              </th>
              <th @click="toggleSort('role')" class="px-4 py-3 text-left text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-100">
                <div class="flex items-center gap-1">
                  Role
                  <span>{{ getSortIcon('role') }}</span>
                </div>
              </th>
              <th @click="toggleSort('status')" class="px-4 py-3 text-left text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-100">
                <div class="flex items-center gap-1">
                  Status
                  <span>{{ getSortIcon('status') }}</span>
                </div>
              </th>
              <th class="px-4 py-3 text-right text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="user in sortedUsers" :key="user.id" class="hover:bg-gray-50">
              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <img :src="user.avatar" :alt="user.name" class="w-8 h-8 rounded-full" />
                  <span class="font-medium text-gray-900">{{ user.name }}</span>
                </div>
              </td>
              <td class="px-4 py-3 text-sm text-gray-600">{{ user.email }}</td>
              <td class="px-4 py-3 text-sm text-gray-600">{{ user.role }}</td>
              <td class="px-4 py-3">
                <span 
                  class="px-2 py-1 text-xs rounded-full"
                  :class="user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'"
                >
                  {{ user.status }}
                </span>
              </td>
              <td class="px-4 py-3 text-right">
                <button 
                  @click="openEditModal(user)"
                  class="p-1 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded"
                  aria-label="Edit"
                >
                  Edit
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Backdrop -->
    <div v-if="editingUser" class="fixed inset-0 bg-black/50 z-40" @click="closeModal"></div>
    
    <!-- Edit User Modal -->
    <div 
      v-if="editingUser"
      class="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div class="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div class="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 class="text-lg font-semibold">{{ isAddingNew ? 'Add User' : 'Edit User' }}</h3>
          <button @click="closeModal" type="button" class="text-gray-400 hover:text-gray-600" aria-label="Close">✕</button>
        </div>
        <div class="p-4 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input v-model="editingUser.name" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter name" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input v-model="editingUser.email" type="email" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter email" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <select v-model="editingUser.role" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option v-for="role in roles" :key="role" :value="role">{{ role }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select v-model="editingUser.status" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option v-for="status in statuses" :key="status" :value="status">{{ status }}</option>
            </select>
          </div>
        </div>
        <div class="flex justify-end gap-2 p-4 border-t border-gray-200">
          <button @click="closeModal" type="button" class="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Cancel</button>
          <button @click="saveUser" type="button" class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save</button>
        </div>
      </div>
    </div>
  </div>
</template>
