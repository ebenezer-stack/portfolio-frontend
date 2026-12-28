<script setup lang="ts">
import { extractYear, getProjectSummary, getProjectTechs, useProjectsStore } from '~/stores/projects'

const { locale, t } = useI18n()
const { tr, translateTexts } = useAutoTranslate()
const projectsStore = useProjectsStore()

const featuredProjects = computed(() => projectsStore.featuredProjects)

watch([featuredProjects, locale], ([list]) => {
  if (!list.length || locale.value === 'fr') return
  translateTexts(list.flatMap(p => [p.titre, getProjectSummary(p)]))
}, { immediate: true })

const sectionRef = ref<HTMLElement>()
useScrollReveal(sectionRef)

onMounted(() => {
  projectsStore.fetchProjects()
})
</script>

<template>
  <section
    ref="sectionRef"
    class="home-section border-t border-default"
  >
    <UContainer>
      <div
        class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        data-reveal
      >
        <div>
          <p class="section-eyebrow">
            <span class="section-index">03</span>
            {{ t.homeProjects.eyebrow }}
          </p>
          <h2 class="section-title mt-4">
            {{ t.homeProjects.title }}
          </h2>
        </div>

        <NuxtLink
          v-if="featuredProjects.length > 0"
          to="/projets"
          class="section-link group"
        >
          <span>{{ t.homeProjects.link }}</span>
          <UIcon
            name="i-lucide-arrow-right"
            class="size-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </NuxtLink>
      </div>

      <!-- Chargement -->
      <div
        v-if="projectsStore.loading && !projectsStore.loaded"
        class="mt-12 divide-y divide-default border-y border-default"
      >
        <div
          v-for="n in 3"
          :key="n"
          class="flex items-center justify-between py-7"
        >
          <div class="space-y-2.5">
            <div class="h-5 w-64 animate-pulse rounded bg-elevated" />
            <div class="h-3.5 w-96 max-w-full animate-pulse rounded bg-elevated" />
          </div>
          <div class="hidden h-8 w-28 animate-pulse rounded bg-elevated md:block" />
        </div>
      </div>

      <!-- Liste des projets -->
      <ul
        v-else-if="featuredProjects.length > 0"
        class="mt-12 space-y-4"
      >
        <li
          v-for="(project, i) in featuredProjects"
          :key="project.id"
          data-reveal
          :style="{ '--rd': `${0.07 * i}s` }"
        >
          <article
            class="project-row group"
            :class="{ 'is-covered': Boolean(project.image_principale_url) }"
          >
            <NuxtLink
              :to="`/projets/${project.id}`"
              class="project-row-stretch"
              :aria-label="tr(project.titre)"
            />

            <div
              v-if="project.image_principale_url"
              class="project-row-bg"
              aria-hidden="true"
            >
              <img
                :src="project.image_principale_url"
                alt=""
                class="project-row-bg-blur"
              >
              <img
                :src="project.image_principale_url"
                alt=""
                class="project-row-bg-img"
              >
              <span class="project-row-bg-overlay" />
            </div>

            <div class="relative z-10 flex items-baseline gap-5">
              <span class="project-index font-mono text-xs font-semibold">0{{ i + 1 }}</span>
              <div>
                <h3 class="project-title">
                  {{ tr(project.titre) }}
                </h3>
                <p
                  v-if="getProjectSummary(project)"
                  class="project-summary mt-2 max-w-xl text-sm/relaxed"
                >
                  {{ tr(getProjectSummary(project)) }}
                </p>
              </div>
            </div>

            <div class="project-meta relative z-10">
              <div
                v-if="getProjectTechs(project).length"
                class="flex flex-wrap gap-2"
              >
                <span
                  v-for="tech in getProjectTechs(project).slice(0, 3)"
                  :key="tech.id"
                  class="project-tech"
                >
                  <img
                    v-if="tech.logo_url"
                    :src="tech.logo_url"
                    :alt="tech.nom"
                    class="size-3.5 shrink-0 object-contain"
                  >
                  <UIcon
                    v-else-if="tech.icone"
                    :name="tech.icone"
                    class="size-3.5 shrink-0"
                    :style="tech.couleur ? { color: tech.couleur } : undefined"
                  />
                  <span>{{ tech.nom }}</span>
                </span>
              </div>
              <div class="ml-auto flex flex-wrap items-center gap-2.5">
                <a
                  v-if="project.lien_demo"
                  :href="project.lien_demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="project-ext-btn project-ext-btn--demo"
                  :title="t.projectsPage.liveDemo"
                >
                  <UIcon
                    name="i-lucide-globe"
                    class="size-3.5"
                  />
                  <span>{{ t.projectsPage.liveDemo }}</span>
                </a>
                <a
                  v-if="project.lien_github"
                  :href="project.lien_github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="project-ext-btn project-ext-btn--repo"
                  :title="t.projectsPage.sourceCode"
                >
                  <UIcon
                    name="i-simple-icons-github"
                    class="size-3.5"
                  />
                  <span>{{ t.projectsPage.sourceCode }}</span>
                </a>
                <span
                  v-if="extractYear(project.date_realisation, project.created_at)"
                  class="project-year font-mono text-xs"
                >
                  {{ extractYear(project.date_realisation, project.created_at) }}
                </span>
                <span
                  class="project-arrow-wrap"
                  aria-hidden="true"
                >
                  <UIcon
                    name="i-lucide-arrow-up-right"
                    class="size-4"
                  />
                </span>
              </div>
            </div>
          </article>
        </li>
      </ul>

      <!-- État vide illustré -->
      <ProjectsEmptyState
        v-else
        class="mt-12"
      />
    </UContainer>
  </section>
</template>

<style scoped>
.project-row {
  position: relative;
  overflow: hidden;
  display: grid;
  gap: 1.5rem;
  padding: 2rem 1.5rem;
  border: 1px solid var(--ui-border);
  border-radius: 1rem;
  background-color: transparent;
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.9fr);
    align-items: center;
    padding: 2.25rem 2rem;
  }
}

.project-row.is-covered {
  min-height: 14rem;
  border-color: transparent;
  background-color: #0f1715;
}

.project-row-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.project-row-bg-blur {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: blur(22px) saturate(1.15);
  transform: scale(1.15);
  opacity: 0.55;
}

.project-row-bg-img {
  position: relative;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  opacity: 0.95;
  transition: transform 0.7s var(--ease-out-expo);
}

.project-row:hover .project-row-bg-img {
  @media (prefers-reduced-motion: no-preference) {
    transform: scale(1.04);
  }
}

.project-row-bg-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgb(15 23 21 / 0.86) 0%,
    rgb(15 23 21 / 0.68) 52%,
    rgb(15 23 21 / 0.38) 100%
  );
  transition: opacity 0.35s ease;
}

.project-row:hover .project-row-bg-overlay {
  opacity: 0.86;
}

.project-index {
  color: var(--accent-primary);
}

.project-row.is-covered .project-index {
  color: #f39a76;
}

.project-row:not(.is-covered):hover {
  border-color: color-mix(in oklab, var(--accent-primary) 45%, var(--ui-border));
  background-color: var(--accent-primary-soft);
}

.project-title {
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ui-text-highlighted);

  @media (prefers-reduced-motion: no-preference) {
    transition: transform 0.45s var(--ease-out-expo);
  }
}

.project-row.is-covered .project-title {
  color: #fffdf9;
}

.project-summary {
  color: var(--ui-text-muted);
}

.project-row.is-covered .project-summary {
  color: rgb(246 242 234 / 0.84);
}

.project-tech {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.25rem 0.65rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.45rem;
  background-color: var(--ui-bg-elevated);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--ui-text-muted);
}

.project-row.is-covered .project-tech {
  border-color: rgb(255 253 249 / 0.25);
  background-color: rgb(255 253 249 / 0.92);
  color: #1b2421;
  font-weight: 500;
}

.project-year {
  color: var(--ui-text-dimmed);
}

.project-row.is-covered .project-year {
  color: rgb(246 242 234 / 0.8);
}

.project-row:hover .project-title {
  @media (prefers-reduced-motion: no-preference) {
    transform: translateX(6px);
  }
}

.project-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-left: 2.25rem;

  @media (min-width: 1024px) {
    padding-left: 0;
  }
}

.project-row-stretch {
  position: absolute;
  inset: 0;
  z-index: 5;
}

.project-ext-btn {
  position: relative;
  z-index: 20;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.42rem 0.85rem;
  border: 1px solid var(--ui-border-accented);
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--ui-text-highlighted);
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.25s var(--ease-out-expo);
}

.project-ext-btn:hover {
  border-color: var(--accent-primary);
  background-color: var(--accent-primary);
  color: #ffffff;
  transform: translateY(-1px);
}

.project-row.is-covered .project-ext-btn {
  border-color: rgb(255 253 249 / 0.32);
  background-color: rgb(15 23 21 / 0.72);
  color: #fffdf9;
  backdrop-filter: blur(6px);
}

.project-row.is-covered .project-ext-btn--demo {
  border-color: rgb(200 82 40 / 0.85);
  background-color: var(--accent-primary);
  color: #ffffff;
}

.project-row.is-covered .project-ext-btn:hover {
  border-color: #fffdf9;
  background-color: #fffdf9;
  color: #0f1715;
}

.project-arrow-wrap {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  color: var(--ui-text-muted);
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease,
    color 0.3s ease;

  @media (prefers-reduced-motion: no-preference) {
    transition:
      transform 0.4s var(--ease-out-expo),
      background-color 0.3s ease,
      border-color 0.3s ease,
      color 0.3s ease;
  }
}

.project-row.is-covered .project-arrow-wrap {
  border-color: rgb(246 242 234 / 0.35);
  background-color: rgb(15 23 21 / 0.45);
  color: #fffdf9;
  backdrop-filter: blur(4px);
}

.project-row:hover .project-arrow-wrap {
  border-color: var(--accent-primary);
  background-color: var(--accent-primary);
  color: #ffffff;

  @media (prefers-reduced-motion: no-preference) {
    transform: rotate(12deg);
  }
}
</style>
