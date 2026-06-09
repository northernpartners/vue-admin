<script setup>
import { ref, computed, onMounted } from 'vue'
import { loadData, saveData } from '@/services/dataService'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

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
      <Button @click="openAddModal">Add Project</Button>
    </div>
    
    <div v-if="loading" class="flex justify-center py-8">
      <span class="text-gray-400">Loading...</span>
    </div>
    
    <div v-else class="bg-card rounded-lg border border-border shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-muted/50">
            <tr>
              <th @click="toggleSort('name')" class="px-4 py-3 text-left text-sm font-medium text-muted-foreground cursor-pointer hover:bg-muted/80">
                <div class="flex items-center gap-1">
                  Name
                  <span>{{ getSortIcon('name') }}</span>
                </div>
              </th>
              <th @click="toggleSort('description')" class="px-4 py-3 text-left text-sm font-medium text-muted-foreground cursor-pointer hover:bg-muted/80">
                <div class="flex items-center gap-1">
                  Description
                  <span>{{ getSortIcon('description') }}</span>
                </div>
              </th>
              <th class="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Assigned Users</th>
              <th @click="toggleSort('status')" class="px-4 py-3 text-left text-sm font-medium text-muted-foreground cursor-pointer hover:bg-muted/80">
                <div class="flex items-center gap-1">
                  Status
                  <span>{{ getSortIcon('status') }}</span>
                </div>
              </th>
              <th class="px-4 py-3 text-right text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="project in sortedProjects" :key="project.id" class="hover:bg-muted group">
              <td class="px-4 py-3 font-medium text-foreground">{{ project.name }}</td>
              <td class="px-4 py-3 text-sm text-muted-foreground">{{ project.description }}</td>
              <td class="px-4 py-3">
                <div class="flex -space-x-2">
                  <Avatar v-for="user in getAssignedUsers(project)" :key="user.id" class="size-8 border-2 border-background">
                    <AvatarImage :src="user.avatar" :alt="user.name" :title="user.name" />
                    <AvatarFallback>{{ user.name[0] }}</AvatarFallback>
                  </Avatar>
                  <span v-if="!getAssignedUsers(project).length" class="text-sm text-muted-foreground">None</span>
                </div>
              </td>
              <td class="px-4 py-3">
                <Badge 
                  :variant="project.status === 'active' ? 'default' : project.status === 'completed' ? 'secondary' : 'outline'"
                >
                  {{ project.status }}
                </Badge>
              </td>
              <td class="px-4 py-3 text-right">
                <div class="flex gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button 
                    @click="openEditModal(project)"
                    variant="ghost"
                    size="sm"
                    class="hover:bg-white hover:border-gray-300 cursor-pointer"
                  >
                    Edit
                  </Button>
                  <Button 
                    @click="openAssignModal(project)"
                    variant="ghost"
                    size="sm"
                    class="hover:bg-white hover:border-gray-300 cursor-pointer"
                  >
                    Assign
                  </Button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Dialog :open="!!editingProject" @update:open="() => closeEditModal()">
      <DialogContent v-if="editingProject" class="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{{ isAddingNew ? 'Add Project' : 'Edit Project' }}</DialogTitle>
          <DialogDescription>
            {{ isAddingNew ? 'Create a new project.' : 'Make changes to the project here.' }}
          </DialogDescription>
        </DialogHeader>
        <FieldGroup class="py-4">
          <Field>
            <FieldLabel for="project-name">Name</FieldLabel>
            <Input id="project-name" v-model="editingProject.name" placeholder="Enter project name" />
          </Field>
          <Field>
            <FieldLabel for="project-description">Description</FieldLabel>
            <Input id="project-description" v-model="editingProject.description" placeholder="Enter description" />
          </Field>
          <Field>
            <FieldLabel for="project-status">Status</FieldLabel>
            <Select v-model="editingProject.status">
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem v-for="status in projectStatuses" :key="status" :value="status">
                    {{ status }}
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        </FieldGroup>
        <DialogFooter>
          <Button type="button" variant="outline" @click="closeEditModal">Cancel</Button>
          <Button type="button" @click="saveProject">Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <Dialog :open="!!assigningProject" @update:open="() => closeAssignModal()">
      <DialogContent v-if="assigningProject" class="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign Users</DialogTitle>
          <DialogDescription>
            Select users to assign to {{ assigningProject?.name }}
          </DialogDescription>
        </DialogHeader>
        <div class="py-4 max-h-64 overflow-y-auto flex flex-col gap-2">
          <div 
            v-for="user in users" 
            :key="user.id"
            class="flex items-center gap-3 p-2 rounded-lg hover:bg-accent"
          >
            <Checkbox 
              :checked="assigningProject?.assignedUsers?.includes(user.id)"
              @update:checked="toggleUser(user.id)"
            />
            <Avatar class="size-8">
              <AvatarImage :src="user.avatar" :alt="user.name" />
              <AvatarFallback>{{ user.name[0] }}</AvatarFallback>
            </Avatar>
            <span>{{ user.name }}</span>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" @click="closeAssignModal">Cancel</Button>
          <Button type="button" @click="saveAssignments">Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
