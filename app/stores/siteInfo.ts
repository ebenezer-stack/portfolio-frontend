import axios from 'axios'
import { defineStore } from 'pinia'
import type { SocialLink } from '~/data/profile'

interface ContactResponse {
  telephone1?: string | null
  telephone2?: string | null
  email?: string | null
  email2?: string | null
  adresse?: string | null
}

interface LienResponse {
  github?: string | null
  linkedin?: string | null
  x?: string | null
  instagram?: string | null
  facebook?: string | null
  tiktok?: string | null
  whatsapp?: string | null
  show_github?: boolean | number | null
  show_linkedin?: boolean | number | null
  show_x?: boolean | number | null
  show_instagram?: boolean | number | null
  show_facebook?: boolean | number | null
  show_tiktok?: boolean | number | null
  show_whatsapp?: boolean | number | null
  stat_experts?: string | null
  stat_projets?: string | null
  stat_satisfaction?: string | null
}

function isEnabled(flag: boolean | number | null | undefined, url?: string | null) {
  if (!url || !url.trim()) return false
  if (flag === undefined || flag === null) return true
  return Boolean(flag)
}

export const useSiteInfoStore = defineStore('siteInfo', {
  state: () => ({
    address: null as string | null,
    email: null as string | null,
    phone: null as string | null,
    socials: [] as SocialLink[],
    stats: {
      years: null as string | null,
      projects: null as string | null,
      quality: null as string | null
    },
    loading: false,
    loaded: false
  }),

  actions: {
    async fetchSiteInfo(force = false) {
      if (this.loaded && !force) return
      this.loading = true
      try {
        const [contactRes, lienRes] = await Promise.all([
          axios.get<ContactResponse>('/contacts'),
          axios.get<LienResponse>('/liens')
        ])

        const contact = contactRes.data
        this.address = contact?.adresse?.trim() || null
        this.email = contact?.email?.trim() || null
        this.phone = contact?.telephone1?.trim() || null

        const lien = lienRes.data
        const list: SocialLink[] = []
        if (lien) {
          if (isEnabled(lien.show_github, lien.github)) {
            list.push({ label: 'GitHub', to: lien.github!.trim() })
          }
          if (isEnabled(lien.show_linkedin, lien.linkedin)) {
            list.push({ label: 'LinkedIn', to: lien.linkedin!.trim() })
          }
          if (isEnabled(lien.show_x, lien.x)) {
            list.push({ label: 'X / Twitter', to: lien.x!.trim() })
          }
          if (isEnabled(lien.show_instagram, lien.instagram)) {
            list.push({ label: 'Instagram', to: lien.instagram!.trim() })
          }
          if (isEnabled(lien.show_facebook, lien.facebook)) {
            list.push({ label: 'Facebook', to: lien.facebook!.trim() })
          }
          if (isEnabled(lien.show_tiktok, lien.tiktok)) {
            list.push({ label: 'TikTok', to: lien.tiktok!.trim() })
          }
          if (isEnabled(lien.show_whatsapp, lien.whatsapp)) {
            const wa = lien.whatsapp!.trim()
            const href = wa.startsWith('http') ? wa : `https://wa.me/${wa.replace(/\D/g, '')}`
            list.push({ label: 'WhatsApp', to: href })
          }
        }
        this.socials = list
        this.stats = {
          years: lien?.stat_experts?.trim() || null,
          projects: lien?.stat_projets?.trim() || null,
          quality: lien?.stat_satisfaction?.trim() || null
        }
        this.loaded = true
      } catch {
        this.address = null
        this.email = null
        this.phone = null
        this.socials = []
        this.stats = { years: null, projects: null, quality: null }
      } finally {
        this.loading = false
      }
    }
  }
})
