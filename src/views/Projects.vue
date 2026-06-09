<script setup>
import { ref, computed, onMounted } from 'vue'
import { loadData, saveData } from '../services/dataService'

const projects = ref([])
const users = ref([])
const loading = ref(true)
const editingProject = ref(null)
const assigningProject = ref(null)
const isAddingNew = ref(false)

const sortColumn = ref('name')
const sortDirection = ref('asc')

const projectStatuses = ['active', 'pending', 'completed']

const sortedProjects = computed(() => {
  return [...projects.value].sort((a, b) => {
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
  const [projectsData, usersData] = await Promise.all([
    loadData('projects.json'),
    loadData('users.json')
  ])
  projects.value = projectsData
  users.value = usersData
  loading.value = false
})

const getAssignedUsers = (project) => {
  return users.value.filter(u => project.assignedUsers?.includes(u.id))
}

const openAddModal = () => {
  isAddingNew.value = true
  const maxId = projects.value.reduce((max, p) => Math.max(max, p.id), 0)
  editingProject.value = {
    id: maxId + 1,
    name: '',
    description: '',
    status: 'pending',
    assignedUsers: []
  }
}

const openEditModal = (project) => {
  isAddingNew.value = false
  editingProject.value = { ...project, assignedUsers: [...(project.assignedUsers || [])] }
}

const closeEditModal = () => {
  editingProject.value = null
  isAddingNew.value = false
}

const saveProject = () => {
  if (isAddingNew.value) {
    projects.value.push({ ...editingProject.value })
  } else {
    const idx = projects.value.findIndex(p => p.id === editingProject.value.id)
    if (idx !== -1) {
      projects.value[idx] = { ...editingProject.value }
    }
  }
  saveData('projects.json', projects.value)
  closeEditModal()
}

const openAssignModal = (project) => {
  assigningProject.value = { ...project, assignedUsers: [...(project.assignedUsers || [])] }
}

const closeAssignModal = () => {
  assigningProject.value = null
}

const toggleUser = (userId) => {
  const idx = assigningProject.value.assignedUsers.indexOf(userId)
  if (idx === -1) {
    assigningProject.value.assignedUsers.push(userId)
  } else {
    assigningProject.value.assignedUsers.splice(idx, 1)
  }
}

const saveAssignments = () => {
  const project = projects.value.find(p => p.id === assigningProject.value.id)
  if (project) {
    project.assignedUsers = [...assigningProject.value.assignedUsers]
  }
  saveData('projects.json', projects.value)
  closeAssignModal()
}
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">Projects</h1>
      <button @click="openAddModal" class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
        Add Project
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
                  Name
                  <span>{{ getSortIcon('name') }}</span>
                </div>
              </th>
              <th @click="toggleSort('description')" class="px-4 py-3 text-left text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-100">
                <div class="flex items-center gap-1">
                  Description
                  <span>{{ getSortIcon('description') }}</span>
                </div>
              </th>
              <th class="px-4 py-3 text-left text-sm font-medium text-gray-700">Assigned Users</th>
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
            <tr v-for="project in sortedProjects" :key="project.id" class="hover:bg-gray-50">
              <td class="px-4 py-3 font-medium text-gray-900">{{ project.name }}</td>
              <td class="px-4 py-3 text-sm text-gray-600">{{ project.description }}</td>
              <td class="px-4 py-3">
                <div class="flex -space-x-2">
                  <img v-for="user in getAssignedUsers(project)" :key="user.id" :src="user.avatar" :alt="user.name" :title="user.name" class="w-8 h-8 rounded-full border-2 border-white" />
                  <span v-if="!getAssignedUsers(project).length" class="text-sm text-gray-400">None</span>
                </div>
              </td>
              <td class="px-4 py-3">
                <span 
                  class="px-2 py-1 text-xs rounded-full"
                  :class="project.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : project.status === 'completed'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-800'"
                >
                  {{ project.status }}
                </span>
              </td>
              <td class="px-4 py-3 text-right">
                <div class="flex gap-2 justify-end">
                  <button 
                    @click="openEditModal(project)"
                    class="p-1 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded"
                    aria-label="Edit"
                  >
                    Edit
                  </button>
                  <button 
                    @click="openAssignModal(project)"
                    class="p-1 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded"
                    aria-label="Assign Users"
                  >
                    Assign
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Edit Project Backdrop -->
    <div v-if="editingProject" class="fixed inset-0 bg-black/50 z-40" @click="closeEditModal"></div>
    
    <!-- Edit/Add Project Modal -->
    <div 
      v-if="editingProject"
      class="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div class="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div class="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 class="text-lg font-semibold">{{ isAddingNew ? 'Add Project' : 'Edit Project' }}</h3>
          <button @click="closeEditModal" type="button" class="text-gray-400 hover:text-gray-600" aria-label="Close">✕</button>
        </div>
        <div class="p-4 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input v-model="editingProject.name" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter project name" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <input v-model="editingProject.description" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter description" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select v-model="editingProject.status" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option v-for="status in projectStatuses" :key="status" :value="status">{{ status }}</option>
            </select>
          </div>
        </div>
        <div class="flex justify-end gap-2 p-4 border-t border-gray-200">
          <button @click="closeEditModal" type="button" class="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Cancel</button>
          <button @click="saveProject" type="button" class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save</button>
        </div>
      </div>
    </div>

    <!-- Assign Users Backdrop -->
    <div v-if="assigningProject" class="fixed inset-0 bg-black/50 z-40" @click="closeAssignModal"></div>
    
    <!-- Assign Users Modal -->
    <div 
      v-if="assigningProject"
      class="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div class="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div class="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 class="text-lg font-semibold">Assign Users to {{ assigningProject.name }}</h3>
          <button @click="closeAssignModal" type="button" class="text-gray-400 hover:text-gray-600" aria-label="Close">✕</button>
        </div>
        <div class="p-4 max-h-64 overflow-y-auto space-y-2">
          <label 
            v-for="user in users" 
            :key="user.id"
            class="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
          >
            <input 
              type="checkbox" 
              :checked="assigningProject.assignedUsers.includes(user.id)"
              @change="toggleUser(user.id)"
              class="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <img :src="user.avatar" :alt="user.name" class="w-8 h-8 rounded-full" />
            <span class="text-gray-900">{{ user.name }}</span>
          </label>
        </div>
        <div class="flex justify-end gap-2 p-4 border-t border-gray-200">
          <button @click="closeAssignModal" type="button" class="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Cancel</button>
          <button @click="saveAssignments" type="button" class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save</button>
        </div>
      </div>
    </div>
  </div>
</template>
