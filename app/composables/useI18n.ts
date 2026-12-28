import { LOCALES, translations, type Locale } from '~/data/i18n'

export function useI18n() {
  const cookie = useCookie<Locale>('portfolio_locale', {
    default: () => 'fr',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365
  })

  // État réactif partagé entre tous les composants (header, pages, sections)
  const locale = useState<Locale>('portfolio-active-locale', () => cookie.value || 'fr')

  const t = computed(() => translations[locale.value] ?? translations.fr)

  const currentMeta = computed(() =>
    LOCALES.find(item => item.code === locale.value) ?? LOCALES[0]!
  )

  function setLocale(next: Locale) {
    if (locale.value === next) return
    cookie.value = next
    locale.value = next
  }

  return {
    locale,
    locales: LOCALES,
    currentMeta,
    t,
    setLocale
  }
}
