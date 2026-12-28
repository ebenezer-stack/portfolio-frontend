import axios from 'axios'
import { defineStore } from 'pinia'

interface PublicProfileResponse {
  nom?: string | null
  prenom?: string | null
  avatar?: string | null
  avatar_url?: string | null
  cv?: string | null
  cv_url?: string | null
}

export const useProfileStore = defineStore('profile', {
  state: () => ({
    avatar: null as string | null,
    avatarUrl: null as string | null,
    cv: null as string | null,
    cvUrl: null as string | null,
    loading: false,
    loaded: false
  }),

  actions: {
    async fetchPublicProfile(force = false) {
      if (this.loaded && !force) return
      this.loading = true
      try {
        const { data } = await axios.get<PublicProfileResponse>('/profile/public')
        this.avatar = data.avatar ?? null
        this.avatarUrl = data.avatar_url ?? null
        this.cv = data.cv ?? null
        this.cvUrl = data.cv_url ?? null
        this.loaded = true
      } catch {
        this.avatar = null
        this.avatarUrl = null
        this.cv = null
        this.cvUrl = null
      } finally {
        this.loading = false
      }
    }
  }
})
