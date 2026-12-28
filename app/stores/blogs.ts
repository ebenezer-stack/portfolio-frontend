import axios from 'axios'
import { acceptHMRUpdate, defineStore } from 'pinia'

export interface ApiBlogFichier {
  id: string
  titre?: string | null
  type: 'document' | 'video'
  source: 'local' | 'externe'
  extension?: string | null
  taille_formatee?: string | null
  url?: string | null
  embed_url?: string | null
}

export interface ApiBlog {
  id: string
  titre: string
  resume?: string | null
  extrait?: string | null
  contenu: string
  categorie?: string | null
  couverture_url?: string | null
  galerie_urls?: string[]
  temps_lecture?: string | null
  fichiers?: ApiBlogFichier[]
  created_at: string
  updated_at?: string
}

export function formatBlogDate(dateStr?: string | null, intlLocale = 'fr-FR'): string {
  if (!dateStr) return ''
  const parsed = new Date(dateStr)
  if (Number.isNaN(parsed.getTime())) return ''
  return new Intl.DateTimeFormat(intlLocale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(parsed)
}

export function getBlogExcerpt(blog: ApiBlog, maxLength = 170): string {
  const raw = blog.extrait?.trim()
    || blog.resume?.trim()
    || (blog.contenu || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  if (!raw) return ''
  if (raw.length <= maxLength) return raw
  return `${raw.slice(0, maxLength).trimEnd()}...`
}

export const useBlogsStore = defineStore('blogs', () => {
  const items = ref<ApiBlog[]>([])
  const current = ref<ApiBlog | null>(null)
  const loading = ref(false)
  const loaded = ref(false)
  const error = ref<string | null>(null)

  const latestBlogs = computed(() => items.value.slice(0, 3))

  async function fetchBlogs() {
    if (items.value.length === 0) {
      loading.value = true
    }
    error.value = null

    try {
      const { data } = await axios.get<ApiBlog[]>('/blogs')
      items.value = Array.isArray(data) ? data : []
      loaded.value = true
      return items.value
    } catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Erreur lors du chargement des articles'
      return items.value
    } finally {
      loading.value = false
    }
  }

  async function fetchBlogById(id: string) {
    loading.value = true
    error.value = null

    try {
      const { data } = await axios.get<ApiBlog>(`/blogs/${id}`)
      current.value = data
      return data
    } catch (err: unknown) {
      current.value = null
      error.value = err instanceof Error ? err.message : 'Article introuvable'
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
    latestBlogs,
    fetchBlogs,
    fetchBlogById
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useBlogsStore, import.meta.hot))
}
