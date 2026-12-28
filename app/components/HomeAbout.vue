<script setup lang="ts">
import { useSiteInfoStore } from '~/stores/siteInfo'

const { t } = useI18n()
const siteInfo = useSiteInfoStore()
const sectionRef = ref<HTMLElement>()
useScrollReveal(sectionRef)

interface DisplayMetric {
  key: string
  raw: string
  label: string
}

const metrics = computed<DisplayMetric[]>(() => {
  const labels = t.value.homeAbout.metrics
  const items: DisplayMetric[] = []

  if (siteInfo.stats.years) {
    items.push({ key: 'years', raw: siteInfo.stats.years, label: labels[0]?.label ?? '' })
  }
  if (siteInfo.stats.projects) {
    items.push({ key: 'projects', raw: siteInfo.stats.projects, label: labels[1]?.label ?? '' })
  }
  if (siteInfo.stats.quality) {
    items.push({ key: 'quality', raw: siteInfo.stats.quality, label: labels[2]?.label ?? '' })
  }

  return items
})

onMounted(() => {
  siteInfo.fetchSiteInfo()
})
</script>

<template>
  <section
    ref="sectionRef"
    class="home-section border-t border-default"
  >
    <UContainer>
      <div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div
          class="lg:col-span-5"
          data-reveal
        >
          <p class="section-eyebrow">
            <span class="section-index">01</span>
            {{ t.homeAbout.eyebrow }}
          </p>
          <h2 class="section-title mt-4">
            {{ t.homeAbout.title }}
          </h2>

          <div class="mt-8">
            <NuxtLink
              to="/a-propos"
              class="section-link group"
            >
              <span>{{ t.homeAbout.link }}</span>
              <UIcon
                name="i-lucide-arrow-right"
                class="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </NuxtLink>
          </div>
        </div>

        <div class="flex flex-col justify-between gap-10 lg:col-span-7">
          <div
            class="space-y-5 text-base/relaxed text-muted sm:text-lg/relaxed"
            data-reveal
            style="--rd: 0.08s"
          >
            <p
              v-for="paragraph in t.homeAbout.paragraphs"
              :key="paragraph"
            >
              {{ paragraph }}
            </p>
          </div>

          <ul
            class="flex flex-wrap gap-2"
            data-reveal
            style="--rd: 0.14s"
          >
            <li
              v-for="pillar in t.homeAbout.pillars"
              :key="pillar"
              class="about-pillar"
            >
              {{ pillar }}
            </li>
          </ul>

          <dl
            v-if="metrics.length"
            class="grid grid-cols-3 gap-6 border-t border-default pt-7"
            data-reveal
            style="--rd: 0.2s"
          >
            <div
              v-for="metric in metrics"
              :key="metric.key"
            >
              <dd class="about-metric tabular-nums">
                {{ metric.raw }}
              </dd>
              <dt class="mt-1 text-xs text-muted sm:text-sm">
                {{ metric.label }}
              </dt>
            </div>
          </dl>
        </div>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
.about-pillar {
  padding: 0.375rem 0.75rem;
  border: 1px solid color-mix(in oklab, var(--accent-secondary) 25%, transparent);
  border-radius: 0.375rem;
  background-color: var(--accent-secondary-soft);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--accent-secondary);
  transition: transform 0.35s var(--ease-out-expo), border-color 0.25s ease;
}

.about-pillar:hover {
  border-color: var(--accent-secondary);

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-2px);
  }
}

.about-metric {
  font-size: 1.75rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--accent-primary);

  @media (min-width: 640px) {
    font-size: 2rem;
  }
}
</style>
