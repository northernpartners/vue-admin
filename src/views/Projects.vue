<script setup>
import { ref, onMounted } from 'vue'
import { loadData, saveData } from '../services/dataService'

const projects = ref([])
const users = ref([])
const loading = ref(true)
const editingProject = ref(null)
const assigningProject = ref(null)
const isAddingNew = ref(false)

const projectStatuses = ['active', 'pending', 'completed']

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
      <h1 class="text-2xl font-bold text-slate-800">Projects</h1>
      <button 
        @click="openAddModal"
        class="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
      >
        Add Project
      </button>
    </div>
    
    <div v-if="loading" class="text-slate-500">Loading...</div>
    
    <div v-else class="bg-white rounded-lg shadow overflow-hidden">
      <table class="w-full">
        <thead class="bg-slate-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Name</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Description</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Assigned Users</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
            <th class="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200">
          <tr v-for="project in projects" :key="project.id" class="group hover:bg-slate-50">
            <td class="px-6 py-4 text-sm text-slate-900">{{ project.name }}</td>
            <td class="px-6 py-4 text-sm text-slate-500">{{ project.description }}</td>
            <td class="px-6 py-4">
              <div class="flex -space-x-2">
                <img 
                  v-for="user in getAssignedUsers(project)" 
                  :key="user.id"
                  :src="user.avatar" 
                  :alt="user.name"
                  :title="user.name"
                  class="w-8 h-8 rounded-full border-2 border-white"
                />
                <span v-if="!getAssignedUsers(project).length" class="text-sm text-slate-400">None</span>
              </div>
            </td>
            <td class="px-6 py-4">
              <span 
                class="px-2 py-1 text-xs rounded-full"
                :class="project.status === 'active' 
                  ? 'bg-green-100 text-green-800' 
                  : project.status === 'completed'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-slate-100 text-slate-800'"
              >
                {{ project.status }}
              </span>
            </td>
            <td class="px-6 py-4">
              <div class="flex gap-3 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  @click="openEditModal(project)"
                  class="text-slate-400 hover:text-blue-600 cursor-pointer"
                  title="Edit"
                >
                  <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button 
                  @click="openAssignModal(project)"
                  class="text-slate-400 hover:text-blue-600 cursor-pointer"
                  title="Assign Users"
                >
                  <i class="fa-solid fa-user-plus"></i>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Edit/Add Project Modal -->
    <div v-if="editingProject" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg shadow-xl p-6 w-96">
        <h2 class="text-lg font-bold text-slate-800 mb-4">{{ isAddingNew ? 'Add Project' : 'Edit Project' }}</h2>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Name</label>
            <input 
              v-model="editingProject.name"
              type="text"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Description</label>
            <input 
              v-model="editingProject.description"
              type="text"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Status</label>
            <select 
              v-model="editingProject.status"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option v-for="status in projectStatuses" :key="status" :value="status">{{ status }}</option>
            </select>
          </div>
        </div>

        <div class="flex justify-end gap-2 mt-6">
          <button 
            @click="closeEditModal"
            class="px-4 py-2 text-sm text-slate-600 hover:text-slate-800"
          >
            Cancel
          </button>
          <button 
            @click="saveProject"
            class="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>

    <!-- Assign Users Modal -->
    <div v-if="assigningProject" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg shadow-xl p-6 w-96">
        <h2 class="text-lg font-bold text-slate-800 mb-4">Assign Users to {{ assigningProject.name }}</h2>
        
        <div class="space-y-2 max-h-64 overflow-y-auto">
          <label 
            v-for="user in users" 
            :key="user.id"
            class="flex items-center gap-3 p-2 rounded hover:bg-slate-50 cursor-pointer"
          >
            <input 
              type="checkbox" 
              :checked="assigningProject.assignedUsers.includes(user.id)"
              @change="toggleUser(user.id)"
              class="w-4 h-4 text-blue-600 rounded"
            />
            <img :src="user.avatar" :alt="user.name" class="w-8 h-8 rounded-full" />
            <span class="text-sm text-slate-700">{{ user.name }}</span>
          </label>
        </div>

        <div class="flex justify-end gap-2 mt-6">
          <button 
            @click="closeAssignModal"
            class="px-4 py-2 text-sm text-slate-600 hover:text-slate-800"
          >
            Cancel
          </button>
          <button 
            @click="saveAssignments"
            class="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
