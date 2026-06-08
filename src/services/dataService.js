const dataCache = new Map()

export async function loadData(filename) {
  if (dataCache.has(filename)) {
    return dataCache.get(filename)
  }

  const response = await fetch(`/data/${filename}`)
  const data = await response.json()
  dataCache.set(filename, data)
  return data
}

export function clearCache(filename = null) {
  if (filename) {
    dataCache.delete(filename)
  } else {
    dataCache.clear()
  }
}
