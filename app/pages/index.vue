<script setup lang="ts">
import { profile } from '~/data/profile'

const { t } = useI18n()

useSeoMeta({
  title: profile.fullName,
  ogTitle: () => `${profile.fullName} - ${t.value.profile.role}`
})
</script>

<template>
  <div>
    <HeroSection />
    <HomeStackMarquee />
    <HomeAbout />
    <HomeServices />
    <HomeProjects />
    <HomeBlog />
    <HomeCta />
  </div>
</template>
