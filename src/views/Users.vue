<script setup>
import { ref, computed, onMounted } from 'vue'
import { loadData, saveData } from '@/services/dataService'
import { Pencil, UserPlus } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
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
      <Button @click="openAddModal">Add User</Button>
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
                  User
                  <span>{{ getSortIcon('name') }}</span>
                </div>
              </th>
              <th @click="toggleSort('email')" class="px-4 py-3 text-left text-sm font-medium text-muted-foreground cursor-pointer hover:bg-muted/80">
                <div class="flex items-center gap-1">
                  Email
                  <span>{{ getSortIcon('email') }}</span>
                </div>
              </th>
              <th @click="toggleSort('role')" class="px-4 py-3 text-left text-sm font-medium text-muted-foreground cursor-pointer hover:bg-muted/80">
                <div class="flex items-center gap-1">
                  Role
                  <span>{{ getSortIcon('role') }}</span>
                </div>
              </th>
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
            <tr v-for="user in sortedUsers" :key="user.id" class="hover:bg-muted group">
              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <Avatar class="size-8">
                    <AvatarImage :src="user.avatar" :alt="user.name" />
                    <AvatarFallback>{{ user.name[0] }}</AvatarFallback>
                  </Avatar>
                  <span class="font-medium text-foreground">{{ user.name }}</span>
                </div>
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">{{ user.email }}</td>
              <td class="px-4 py-3 text-sm text-muted-foreground">{{ user.role }}</td>
              <td class="px-4 py-3">
                <Badge :variant="user.status === 'active' ? 'default' : 'secondary'">
                  {{ user.status }}
                </Badge>
              </td>
              <td class="px-4 py-3 text-right">
                <div class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    @click="openEditModal(user)"
                    variant="ghost"
                    size="sm"
                    class="hover:bg-white hover:border-gray-300 cursor-pointer"
                  >
                    <Pencil class="size-4" />
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    class="hover:bg-white hover:border-gray-300 cursor-pointer"
                  >
                    <UserPlus class="size-4" />
                    Assign
                  </Button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Dialog :open="!!editingUser" @update:open="() => closeModal()">
      <DialogContent v-if="editingUser" class="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{{ isAddingNew ? 'Add User' : 'Edit User' }}</DialogTitle>
          <DialogDescription>
            {{ isAddingNew ? 'Create a new user account.' : 'Make changes to the user here.' }}
          </DialogDescription>
        </DialogHeader>
        <FieldGroup class="py-4">
          <Field>
            <FieldLabel for="name">Name</FieldLabel>
            <Input id="name" v-model="editingUser.name" placeholder="Enter name" />
          </Field>
          <Field>
            <FieldLabel for="email">Email</FieldLabel>
            <Input id="email" v-model="editingUser.email" type="email" placeholder="Enter email" />
          </Field>
          <Field>
            <FieldLabel for="role">Role</FieldLabel>
            <Select v-model="editingUser.role">
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem v-for="role in roles" :key="role" :value="role">
                    {{ role }}
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel for="status">Status</FieldLabel>
            <Select v-model="editingUser.status">
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem v-for="status in statuses" :key="status" :value="status">
                    {{ status }}
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        </FieldGroup>
        <DialogFooter>
          <Button type="button" variant="outline" @click="closeModal">Cancel</Button>
          <Button type="button" @click="saveUser">Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
