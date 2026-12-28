import axios from 'axios'
import type { Locale } from '~/data/i18n'

// Cache mémoire partagé (clé: `${locale}::${texteOriginal}`)
const translationCache = reactive<Record<string, string>>({})
const pendingKeys = new Set<string>()
let activeRequests = 0

const LOADER_LABELS: Record<Locale, string> = {
  fr: 'Chargement...',
  en: 'Translating content...',
  zh: '正在翻译内容...'
}

function cacheKey(locale: Locale, text: string): string {
  return `${locale}::${text.trim()}`
}

export function useAutoTranslate() {
  const { locale } = useI18n()
  const loader = useGlobalLoader()

  /**
   * Retourne la version traduite si disponible en cache, sinon le texte original.
   */
  function tr(text?: string | null): string {
    if (!text) return ''
    if (locale.value === 'fr') return text
    return translationCache[cacheKey(locale.value, text)] ?? text
  }

  /**
   * Traduit un lot de textes (bruts ou HTML Quill) vers la langue active via l'API Laravel
   * et affiche le GlobalLoader pendant la traduction afin que le texte apparaisse déjà traduit.
   */
  async function translateTexts(texts: Array<string | null | undefined>, targetLocale?: Locale) {
    if (!import.meta.client) return

    const target = targetLocale ?? locale.value
    if (target === 'fr') return

    const uniqueMissing: string[] = []
    const seen = new Set<string>()

    for (const raw of texts) {
      const text = raw?.trim()
      if (!text || seen.has(text)) continue
      seen.add(text)

      const key = cacheKey(target, text)
      if (translationCache[key] !== undefined || pendingKeys.has(key)) continue
      uniqueMissing.push(text)
    }

    if (uniqueMissing.length === 0) return

    activeRequests += 1
    loader.show(LOADER_LABELS[target] || LOADER_LABELS.en)

    const chunkSize = 8
    const chunks: string[][] = []
    for (let i = 0; i < uniqueMissing.length; i += chunkSize) {
      chunks.push(uniqueMissing.slice(i, i + chunkSize))
    }

    try {
      await Promise.all(chunks.map(async (chunk) => {
        chunk.forEach(t => pendingKeys.add(cacheKey(target, t)))

        try {
          const { data } = await axios.post<{ translations: string[] }>('/translate', {
            source: 'fr',
            target,
            texts: chunk
          })

          const results = Array.isArray(data?.translations) ? data.translations : []
          chunk.forEach((original, idx) => {
            const translated = results[idx]
            if (typeof translated === 'string' && translated.trim() !== '') {
              translationCache[cacheKey(target, original)] = translated
            }
          })
        } catch {
          // Fallback silencieux sur le texte original si hors ligne
        } finally {
          chunk.forEach(t => pendingKeys.delete(cacheKey(target, t)))
        }
      }))
    } finally {
      activeRequests = Math.max(0, activeRequests - 1)
      if (activeRequests === 0) {
        loader.hide()
      }
    }
  }

  return {
    tr,
    translateTexts
  }
}
