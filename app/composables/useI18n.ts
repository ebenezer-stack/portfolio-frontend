import { LOCALES, translations, type Locale } from '~/data/i18n'

export function useI18n() {
  const locale = useCookie<Locale>('portfolio_locale', {
    default: () => 'fr',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365
  })

  const t = computed(() => translations[locale.value] ?? translations.fr)

  const currentMeta = computed(() =>
    LOCALES.find(item => item.code === locale.value) ?? LOCALES[0]!
  )

  function setLocale(next: Locale) {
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
