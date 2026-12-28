<script setup lang="ts">
import { profile } from '~/data/profile'

const { locale, t } = useI18n()

useHead({
  titleTemplate: title => (title && title !== profile.fullName ? `${title} - ${profile.fullName}` : `${profile.fullName} - ${t.value.profile.role}`),
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: () => locale.value
  }
})

useSeoMeta({
  description: () => t.value.profile.intro,
  ogDescription: () => t.value.profile.intro,
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp>
    <GlobalLoader />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
