import axios from 'axios'
import { acceptHMRUpdate, defineStore } from 'pinia'

export interface ApiTechnology {
  id: string
  nom: string
  categorie: string | null
  logo_url: string | null
  icone: string | null
  couleur: string | null
}

export interface ApiPortfolioFeature {
  id: string
  titre: string
  description: string | null
  image: string | null
  image_url: string | null
  ordre: number
}

export interface ApiPortfolio {
  id: string
  titre: string
  client: string | null
  role: string | null
  duree: string | null
  statut: string | null
  categorie: string | null
  technologies: string[]
  technologies_list?: ApiTechnology[]
  fonctionnalites?: ApiPortfolioFeature[]
  date_realisation: string | null
  resume: string | null
  description: string | null
  challenge: string | null
  solution: string | null
  resultats: string | null
  lien_demo: string | null
  lien_github: string | null
  mis_en_avant: boolean
  image_principale: string | null
  image_principale_url: string | null
  images_secondaires: string[] | null
  images_secondaires_urls: string[]
  created_at?: string
}

export function stripHtml(html?: string | null): string {
  if (!html) return ''
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function extractYear(date?: string | null, fallback?: string | null): string {
  const source = date || fallback
  if (!source) return ''
  const match = source.match(/^(\d{4})/)
  return match?.[1] ?? ''
}

export function getProjectSummary(project: ApiPortfolio, maxLength = 180): string {
  const raw = project.resume?.trim() || stripHtml(project.description)
  if (!raw) return ''
  if (raw.length <= maxLength) return raw
  return `${raw.slice(0, maxLength).trimEnd()}...`
}

export function getProjectTechs(project: ApiPortfolio): ApiTechnology[] {
  if (Array.isArray(project.technologies_list) && project.technologies_list.length > 0) {
    return project.technologies_list
  }
  if (!Array.isArray(project.technologies)) return []
  return project.technologies.map(name => ({
    id: name,
    nom: name,
    categorie: null,
    logo_url: null,
    icone: null,
    couleur: null
  }))
}

export const useProjectsStore = defineStore('projects', () => {
  const items = ref<ApiPortfolio[]>([])
  const current = ref<ApiPortfolio | null>(null)
  const loading = ref(false)
  const loaded = ref(false)
  const error = ref<string | null>(null)

  const featuredProjects = computed(() => {
    const highlighted = items.value.filter(p => p.mis_en_avant)
    if (highlighted.length > 0) return highlighted.slice(0, 5)
    return items.value.slice(0, 3)
  })

  async function fetchProjects() {
    if (items.value.length === 0) {
      loading.value = true
    }
    error.value = null

    try {
      const { data } = await axios.get<ApiPortfolio[]>('/portfolios')
      items.value = Array.isArray(data) ? data : []
      loaded.value = true
      return items.value
    } catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Erreur lors du chargement des projets'
      return items.value
    } finally {
      loading.value = false
    }
  }

  async function fetchProjectById(id: string) {
    loading.value = true
    error.value = null

    try {
      const { data } = await axios.get<ApiPortfolio>(`/portfolios/${id}`)
      current.value = data
      return data
    } catch (err: unknown) {
      current.value = null
      error.value = err instanceof Error ? err.message : 'Projet introuvable'
      return null
    } finally {
      loading.value = false
    }
  }

  return {
    items,
    current,
    loading,
    loaded,
    error,
    featuredProjects,
    fetchProjects,
    fetchProjectById
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useProjectsStore, import.meta.hot))
}
