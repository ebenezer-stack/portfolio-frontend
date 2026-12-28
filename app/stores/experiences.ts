import axios from 'axios'
import { acceptHMRUpdate, defineStore } from 'pinia'

export interface ApiExperience {
  id: string
  periode: string
  type: string
  poste: string
  organisation: string | null
  lieu: string | null
  description: string | null
  tags: string[]
  ordre: number
}

export const useExperiencesStore = defineStore('experiences', () => {
  const items = ref<ApiExperience[]>([])
  const loading = ref(false)
  const loaded = ref(false)
  const error = ref<string | null>(null)

  async function fetchExperiences() {
    if (items.value.length === 0) {
      loading.value = true
    }
    error.value = null

    try {
      const { data } = await axios.get<ApiExperience[]>('/experiences')
      items.value = Array.isArray(data) ? data : []
      loaded.value = true
      return items.value
    } catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Erreur lors du chargement des expériences'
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
    fetchExperiences
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useExperiencesStore, import.meta.hot))
}
