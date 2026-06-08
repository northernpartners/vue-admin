const STORAGE_KEYS = {
  'users.json': 'vue-admin-users',
  'projects.json': 'vue-admin-projects'
}

export async function loadData(filename) {
  const storageKey = STORAGE_KEYS[filename]
  
  if (storageKey) {
    const stored = localStorage.getItem(storageKey)
    if (stored) {
      return JSON.parse(stored)
    }
  }

  const response = await fetch(`/data/${filename}`)
  const data = await response.json()
  
  if (storageKey) {
    localStorage.setItem(storageKey, JSON.stringify(data))
  }
  
  return data
}

export function saveData(filename, data) {
  const storageKey = STORAGE_KEYS[filename]
  if (storageKey) {
    localStorage.setItem(storageKey, JSON.stringify(data))
  }
}

export function clearStorage(filename = null) {
  if (filename) {
    const storageKey = STORAGE_KEYS[filename]
    if (storageKey) {
      localStorage.removeItem(storageKey)
    }
  } else {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key))
  }
}
