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
  if (sortColumn.value !== column) return 'icon-[tabler--arrows-sort]'
  return sortDirection.value === 'asc' ? 'icon-[tabler--sort-ascending]' : 'icon-[tabler--sort-descending]'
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
      <button @click="openAddModal" class="btn btn-primary">
        Add User
      </button>
    </div>
    
    <div v-if="loading" class="flex justify-center py-8">
      <span class="loading loading-spinner loading-lg"></span>
    </div>
    
    <div v-else class="card">
      <div class="overflow-x-auto">
        <table class="table">
          <thead>
            <tr>
              <th @click="toggleSort('name')" class="cursor-pointer hover:bg-base-200 select-none">
                <div class="flex items-center gap-1">
                  User
                  <span :class="getSortIcon('name')" class="size-4 text-base-content/50"></span>
                </div>
              </th>
              <th @click="toggleSort('email')" class="cursor-pointer hover:bg-base-200 select-none">
                <div class="flex items-center gap-1">
                  Email
                  <span :class="getSortIcon('email')" class="size-4 text-base-content/50"></span>
                </div>
              </th>
              <th @click="toggleSort('role')" class="cursor-pointer hover:bg-base-200 select-none">
                <div class="flex items-center gap-1">
                  Role
                  <span :class="getSortIcon('role')" class="size-4 text-base-content/50"></span>
                </div>
              </th>
              <th @click="toggleSort('status')" class="cursor-pointer hover:bg-base-200 select-none">
                <div class="flex items-center gap-1">
                  Status
                  <span :class="getSortIcon('status')" class="size-4 text-base-content/50"></span>
                </div>
              </th>
              <th class="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in sortedUsers" :key="user.id" class="row-hover">
              <td>
                <div class="flex items-center gap-3">
                  <div class="avatar">
                    <div class="w-8 rounded-full">
                      <img :src="user.avatar" :alt="user.name" />
                    </div>
                  </div>
                  <span class="font-medium">{{ user.name }}</span>
                </div>
              </td>
              <td class="text-base-content/70">{{ user.email }}</td>
              <td class="text-base-content/70">{{ user.role }}</td>
              <td>
                <span 
                  class="badge badge-soft text-xs"
                  :class="user.status === 'active' ? 'badge-success' : 'badge-secondary'"
                >
                  {{ user.status }}
                </span>
              </td>
              <td>
                <div class="flex gap-2 justify-end">
                  <button 
                    @click="openEditModal(user)"
                    class="btn btn-circle btn-text btn-sm"
                    aria-label="Edit"
                  >
                    <span class="icon-[tabler--pencil] size-5"></span>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Backdrop -->
    <div v-if="editingUser" class="fixed inset-0 bg-base-300/60 z-40" @click="closeModal"></div>
    
    <!-- Edit User Modal -->
    <div 
      v-if="editingUser"
      class="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
    >
      <div class="modal-dialog overlay-open:mt-4 overlay-open:duration-300 mt-12 transition-all ease-out pointer-events-auto">
        <div class="modal-content">
          <div class="modal-header">
            <h3 class="modal-title">{{ isAddingNew ? 'Add User' : 'Edit User' }}</h3>
            <button @click="closeModal" type="button" class="btn btn-text btn-circle btn-sm absolute end-3 top-3" aria-label="Close">
              <span class="icon-[tabler--x] size-4"></span>
            </button>
          </div>
          <div class="modal-body space-y-4">
            <div>
              <label class="label label-text">Name</label>
              <input v-model="editingUser.name" type="text" class="input w-full" placeholder="Enter name" />
            </div>
            <div>
              <label class="label label-text">Email</label>
              <input v-model="editingUser.email" type="email" class="input w-full" placeholder="Enter email" />
            </div>
            <div>
              <label class="label label-text">Role</label>
              <select v-model="editingUser.role" class="select w-full">
                <option v-for="role in roles" :key="role" :value="role">{{ role }}</option>
              </select>
            </div>
            <div>
              <label class="label label-text">Status</label>
              <select v-model="editingUser.status" class="select w-full">
                <option v-for="status in statuses" :key="status" :value="status">{{ status }}</option>
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button @click="closeModal" type="button" class="btn btn-soft btn-secondary">Cancel</button>
            <button @click="saveUser" type="button" class="btn btn-primary">Save</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
