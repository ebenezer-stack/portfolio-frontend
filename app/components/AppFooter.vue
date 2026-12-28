<script setup lang="ts">
import { profile } from '~/data/profile'
import { useProfileStore } from '~/stores/profile'
import { useSiteInfoStore } from '~/stores/siteInfo'

const { t } = useI18n()
const profileStore = useProfileStore()
const siteInfo = useSiteInfoStore()
const year = new Date().getFullYear()

onMounted(() => {
  profileStore.fetchPublicProfile()
  siteInfo.fetchSiteInfo()
})
</script>

<template>
  <footer class="border-t border-default">
    <UContainer class="flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
      <div>
        <p class="text-sm text-muted">
          {{ t.footer.prompt }}
        </p>
        <a
          v-if="siteInfo.email"
          :href="`mailto:${siteInfo.email}`"
          class="footer-mail mt-2 inline-block text-3xl font-semibold tracking-tight text-highlighted md:text-4xl"
        >
          {{ siteInfo.email }}
        </a>
      </div>

      <div class="flex flex-col gap-4 text-sm text-muted md:items-end">
        <ul class="flex flex-wrap gap-6">
          <li v-if="profileStore.cvUrl">
            <a
              :href="profileStore.cvUrl"
              :download="profile.cvFileName"
              target="_blank"
              rel="noopener"
              class="font-medium text-highlighted transition-colors hover:text-primary"
            >
              {{ t.footer.cvLink }}
            </a>
          </li>
          <li
            v-for="social in siteInfo.socials"
            :key="social.label"
          >
            <a
              :href="social.to"
              target="_blank"
              rel="noopener"
              class="transition-colors hover:text-highlighted"
            >{{ social.label }}</a>
          </li>
        </ul>
        <p class="text-dimmed">
          © {{ year }} {{ profile.fullName }} · {{ profile.city }}, {{ t.profile.country }}
        </p>
      </div>
    </UContainer>
  </footer>
</template>

<style scoped>
.footer-mail {
  position: relative;
  transition: color 0.25s ease;
}

.footer-mail:hover {
  color: var(--accent-primary);
}

.footer-mail::after {
  content: '';
  position: absolute;
  inset: auto 0 -0.125rem;
  height: 2px;
  background: var(--accent-primary);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.6s var(--ease-out-expo);
}

.footer-mail:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}
</style>
