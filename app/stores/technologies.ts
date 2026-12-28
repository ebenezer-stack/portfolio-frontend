import axios from 'axios'
import { acceptHMRUpdate, defineStore } from 'pinia'
import type { ApiTechnology } from './projects'

export const useTechnologiesStore = defineStore('technologies', () => {
  const items = ref<ApiTechnology[]>([])
  const loading = ref(false)
  const loaded = ref(false)
  const error = ref<string | null>(null)

  async function fetchTechnologies() {
    if (items.value.length === 0) {
      loading.value = true
    }
    error.value = null

    try {
      const { data } = await axios.get<ApiTechnology[]>('/technologies')
      items.value = Array.isArray(data) ? data : []
      loaded.value = true
      return items.value
    } catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Erreur lors du chargement des technologies'
      return items.value
    } finally {
      loading.value = false
    }
  }

  return {
    items,
    loading,
    loaded,
    error,
    fetchTechnologies
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useTechnologiesStore, import.meta.hot))
}
