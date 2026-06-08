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
  if (sortColumn.value !== column) return 'icon-[tabler--arrows-sort]'
  return sortDirection.value === 'asc' ? 'icon-[tabler--sort-ascending]' : 'icon-[tabler--sort-descending]'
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
      <button @click="openAddModal" class="btn btn-primary">
        Add Project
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
                  Name
                  <span :class="getSortIcon('name')" class="size-4 text-base-content/50"></span>
                </div>
              </th>
              <th @click="toggleSort('description')" class="cursor-pointer hover:bg-base-200 select-none">
                <div class="flex items-center gap-1">
                  Description
                  <span :class="getSortIcon('description')" class="size-4 text-base-content/50"></span>
                </div>
              </th>
              <th>Assigned Users</th>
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
            <tr v-for="project in sortedProjects" :key="project.id" class="row-hover">
              <td class="font-medium">{{ project.name }}</td>
              <td class="text-base-content/70">{{ project.description }}</td>
              <td>
                <div class="avatar-group -space-x-3">
                  <div v-for="user in getAssignedUsers(project)" :key="user.id" class="avatar">
                    <div class="w-8 rounded-full">
                      <img :src="user.avatar" :alt="user.name" :title="user.name" />
                    </div>
                  </div>
                  <div v-if="!getAssignedUsers(project).length" class="text-base-content/50 text-sm">None</div>
                </div>
              </td>
              <td>
                <span 
                  class="badge badge-soft text-xs"
                  :class="project.status === 'active' 
                    ? 'badge-success' 
                    : project.status === 'completed'
                      ? 'badge-info'
                      : 'badge-secondary'"
                >
                  {{ project.status }}
                </span>
              </td>
              <td>
                <div class="flex gap-2 justify-end">
                  <button 
                    @click="openEditModal(project)"
                    class="btn btn-circle btn-text btn-sm"
                    aria-label="Edit"
                  >
                    <span class="icon-[tabler--pencil] size-5"></span>
                  </button>
                  <button 
                    @click="openAssignModal(project)"
                    class="btn btn-circle btn-text btn-sm"
                    aria-label="Assign Users"
                  >
                    <span class="icon-[tabler--user-plus] size-5"></span>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Edit Project Backdrop -->
    <div v-if="editingProject" class="fixed inset-0 bg-base-300/60 z-40" @click="closeEditModal"></div>
    
    <!-- Edit/Add Project Modal -->
    <div 
      v-if="editingProject"
      class="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
    >
      <div class="modal-dialog overlay-open:mt-4 overlay-open:duration-300 mt-12 transition-all ease-out pointer-events-auto">
        <div class="modal-content">
          <div class="modal-header">
            <h3 class="modal-title">{{ isAddingNew ? 'Add Project' : 'Edit Project' }}</h3>
            <button @click="closeEditModal" type="button" class="btn btn-text btn-circle btn-sm absolute end-3 top-3" aria-label="Close">
              <span class="icon-[tabler--x] size-4"></span>
            </button>
          </div>
          <div class="modal-body space-y-4">
            <div>
              <label class="label label-text">Name</label>
              <input v-model="editingProject.name" type="text" class="input w-full" placeholder="Enter project name" />
            </div>
            <div>
              <label class="label label-text">Description</label>
              <input v-model="editingProject.description" type="text" class="input w-full" placeholder="Enter description" />
            </div>
            <div>
              <label class="label label-text">Status</label>
              <select v-model="editingProject.status" class="select w-full">
                <option v-for="status in projectStatuses" :key="status" :value="status">{{ status }}</option>
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button @click="closeEditModal" type="button" class="btn btn-soft btn-secondary">Cancel</button>
            <button @click="saveProject" type="button" class="btn btn-primary">Save</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Assign Users Backdrop -->
    <div v-if="assigningProject" class="fixed inset-0 bg-base-300/60 z-40" @click="closeAssignModal"></div>
    
    <!-- Assign Users Modal -->
    <div 
      v-if="assigningProject"
      class="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
    >
      <div class="modal-dialog overlay-open:mt-4 overlay-open:duration-300 mt-12 transition-all ease-out pointer-events-auto">
        <div class="modal-content">
          <div class="modal-header">
            <h3 class="modal-title">Assign Users to {{ assigningProject.name }}</h3>
            <button @click="closeAssignModal" type="button" class="btn btn-text btn-circle btn-sm absolute end-3 top-3" aria-label="Close">
              <span class="icon-[tabler--x] size-4"></span>
            </button>
          </div>
          <div class="modal-body max-h-64 overflow-y-auto">
            <label 
              v-for="user in users" 
              :key="user.id"
              class="flex items-center gap-3 p-2 rounded-lg hover:bg-base-200 cursor-pointer"
            >
              <input 
                type="checkbox" 
                :checked="assigningProject.assignedUsers.includes(user.id)"
                @change="toggleUser(user.id)"
                class="checkbox checkbox-primary"
              />
              <div class="avatar">
                <div class="w-8 rounded-full">
                  <img :src="user.avatar" :alt="user.name" />
                </div>
              </div>
              <span>{{ user.name }}</span>
            </label>
          </div>
          <div class="modal-footer">
            <button @click="closeAssignModal" type="button" class="btn btn-soft btn-secondary">Cancel</button>
            <button @click="saveAssignments" type="button" class="btn btn-primary">Save</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
