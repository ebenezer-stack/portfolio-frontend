<script setup lang="ts">
import { extractYear, getProjectSummary, getProjectTechs, useProjectsStore, type ApiPortfolio } from '~/stores/projects'

const { locale, t } = useI18n()
const { tr, translateTexts } = useAutoTranslate()
const projectsStore = useProjectsStore()

useSeoMeta({
  title: () => t.value.projectsPage.seoTitle,
  description: () => t.value.projectsPage.seoDesc
})

const activeCategory = ref<string>('Tous')
const query = ref('')
const currentPage = ref(1)
const pageSize = 7
const listTopRef = ref<HTMLElement>()

onMounted(() => {
  projectsStore.fetchProjects()
})

const allProjects = computed(() => projectsStore.items)

watch([activeCategory, query], () => {
  currentPage.value = 1
})

watch([allProjects, locale], ([list]) => {
  if (!list.length || locale.value === 'fr') return
  translateTexts(list.flatMap(p => [
    p.titre,
    p.statut,
    getProjectSummary(p, 240),
    getProjectSummary(p, 160),
    getProjectSummary(p, 150)
  ]))
}, { immediate: true })

const categories = computed(() => {
  const unique = new Set<string>()
  for (const project of allProjects.value) {
    if (project.categorie?.trim()) {
      unique.add(project.categorie.trim())
    }
  }
  return ['Tous', ...Array.from(unique)]
})

const filteredProjects = computed(() => {
  const q = query.value.trim().toLowerCase()
  return allProjects.value.filter((project) => {
    const matchCategory = activeCategory.value === 'Tous' || project.categorie?.trim() === activeCategory.value
    const summary = getProjectSummary(project, 240).toLowerCase()
    const matchQuery = !q
      || project.titre.toLowerCase().includes(q)
      || summary.includes(q)
      || (project.technologies || []).some(tech => tech.toLowerCase().includes(q))
    return matchCategory && matchQuery
  })
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredProjects.value.length / pageSize)))

const paginatedProjects = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredProjects.value.slice(start, start + pageSize)
})

const pageNumbers = computed(() =>
  Array.from({ length: totalPages.value }, (_, i) => i + 1)
)

const spotlightProject = computed<ApiPortfolio | undefined>(() =>
  currentPage.value === 1 && activeCategory.value === 'Tous' && !query.value.trim()
    ? paginatedProjects.value[0]
    : undefined
)

const secondaryProjects = computed(() =>
  spotlightProject.value ? paginatedProjects.value.slice(1) : paginatedProjects.value
)

function goToPage(page: number) {
  if (page < 1 || page > totalPages.value || page === currentPage.value) return
  currentPage.value = page
  if (import.meta.client) {
    listTopRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function categoryLabel(category: string) {
  if (category === 'Tous') return t.value.projectsPage.all
  const known = t.value.projectsPage.categories as Record<string, string>
  return known[category] ?? category
}

function countFor(category: string) {
  if (category === 'Tous') return allProjects.value.length
  return allProjects.value.filter(project => project.categorie?.trim() === category).length
}

function formatCount(count: number) {
  return count < 10 ? `0${count}` : `${count}`
}

function resetFilters() {
  activeCategory.value = 'Tous'
  query.value = ''
}
</script>

<template>
  <div class="projects-page">
    <!-- En-tête éditorial -->
    <section class="projects-hero">
      <div
        class="projects-pattern"
        aria-hidden="true"
      />
      <UContainer class="relative">
        <div class="grid items-end gap-8 lg:grid-cols-12">
          <div class="lg:col-span-8">
            <p class="section-eyebrow fade-up">
              <span class="section-index">01</span>
              {{ t.projectsPage.eyebrow }}
            </p>

            <h1 class="projects-title mt-5">
              <span class="mask-line">
                <span style="--delay: 0.08s">{{ t.projectsPage.titleLine1 }}</span>
              </span>
              <span class="mask-line">
                <span
                  class="projects-title-accent"
                  style="--delay: 0.18s"
                >{{ t.projectsPage.titleLine2 }}</span>
              </span>
            </h1>

            <p
              class="fade-up mt-5 max-w-xl text-base/relaxed text-muted"
              style="--delay: 0.3s"
            >
              {{ t.projectsPage.intro }}
            </p>
          </div>

          <div
            class="fade-up flex items-end justify-between gap-8 border-t border-default pt-5 lg:col-span-4 lg:justify-end lg:border-t-0 lg:pt-0"
            style="--delay: 0.36s"
          >
            <div>
              <p class="font-mono text-[11px] tracking-wider text-dimmed uppercase">
                {{ t.projectsPage.displayedLabel }}
              </p>
              <p class="projects-stat mt-1 font-mono text-3xl font-light tabular-nums">
                {{ formatCount(filteredProjects.length) }}
              </p>
            </div>
            <div class="h-10 w-px bg-default" />
            <div>
              <p class="font-mono text-[11px] tracking-wider text-dimmed uppercase">
                {{ t.projectsPage.periodLabel }}
              </p>
              <p class="mt-1 font-mono text-3xl font-light text-highlighted tabular-nums">
                24–26
              </p>
            </div>
          </div>
        </div>

        <!-- Barre de filtres éditoriale + recherche + vue -->
        <div
          v-if="allProjects.length > 0"
          class="projects-toolbar fade-up mt-12"
          style="--delay: 0.42s"
        >
          <div
            class="flex flex-wrap items-center gap-1"
            role="tablist"
            aria-label="Filtrer les projets par catégorie"
          >
            <button
              v-for="category in categories"
              :key="category"
              type="button"
              role="tab"
              :aria-selected="activeCategory === category"
              class="filter-tab"
              :class="{ 'is-active': activeCategory === category }"
              @click="activeCategory = category"
            >
              <span>{{ categoryLabel(category) }}</span>
              <span class="filter-count">{{ countFor(category) }}</span>
            </button>
          </div>

          <div class="projects-search-wrap">
            <UIcon
              name="i-lucide-search"
              class="projects-search-icon size-3.5"
            />
            <input
              v-model="query"
              type="search"
              :placeholder="t.blogPage.searchPlaceholder"
              :aria-label="t.blogPage.searchPlaceholder"
              class="projects-search-input"
            >
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Contenu projets -->
    <section
      ref="listTopRef"
      class="border-t border-default py-16"
    >
      <UContainer>
        <!-- Skeleton chargement -->
        <div
          v-if="projectsStore.loading && allProjects.length === 0"
          class="space-y-8"
        >
          <div class="h-80 animate-pulse rounded-2xl border border-default bg-elevated" />
          <div class="grid gap-8 md:grid-cols-2">
            <div
              v-for="n in 2"
              :key="n"
              class="h-80 animate-pulse rounded-2xl border border-default bg-elevated"
            />
          </div>
        </div>

        <!-- État vide illustré -->
        <ProjectsEmptyState
          v-else-if="filteredProjects.length === 0"
          :show-reset-filter="activeCategory !== 'Tous' || query.trim().length > 0"
          @reset-filter="resetFilters"
        />

        <!-- VUE VITRINE -->
        <div
          v-else
          class="space-y-14"
        >
          <!-- Projet à la une -->
          <article
            v-if="spotlightProject"
            class="featured-showcase group"
          >
            <NuxtLink
              :to="`/projets/${spotlightProject.id}`"
              class="project-card-stretch"
              :aria-label="tr(spotlightProject.titre)"
            />

            <div class="featured-media">
              <template v-if="spotlightProject.image_principale_url">
                <img
                  :src="spotlightProject.image_principale_url"
                  alt=""
                  class="featured-media-blur"
                  aria-hidden="true"
                >
                <img
                  :src="spotlightProject.image_principale_url"
                  :alt="tr(spotlightProject.titre)"
                  class="featured-media-img"
                >
              </template>
              <div
                v-else
                class="featured-wireframe"
              >
                <div class="featured-wireframe-bar">
                  <span />
                  <span />
                  <span />
                </div>
                <div class="featured-wireframe-body">
                  <span class="font-mono text-xs tracking-widest uppercase opacity-65">
                    {{ spotlightProject.categorie ? categoryLabel(spotlightProject.categorie) : 'FULL-STACK' }}
                  </span>
                  <span class="mt-2 font-mono text-5xl font-light opacity-25">01</span>
                </div>
              </div>

              <div class="featured-media-badge">
                <span v-if="extractYear(spotlightProject.date_realisation, spotlightProject.created_at)">
                  {{ extractYear(spotlightProject.date_realisation, spotlightProject.created_at) }}
                </span>
                <template v-if="spotlightProject.statut">
                  <span>·</span>
                  <span>{{ tr(spotlightProject.statut) }}</span>
                </template>
              </div>
            </div>

            <div class="featured-body">
              <div class="flex items-center justify-between gap-4">
                <span
                  v-if="spotlightProject.categorie"
                  class="project-cat font-mono text-xs"
                >
                  {{ categoryLabel(spotlightProject.categorie) }}
                </span>
                <span class="font-mono text-xs text-dimmed">01</span>
              </div>

              <h2 class="featured-title mt-4">
                {{ tr(spotlightProject.titre) }}
              </h2>

              <p
                v-if="getProjectSummary(spotlightProject, 240)"
                class="mt-4 text-sm/relaxed text-muted sm:text-base/relaxed"
              >
                {{ tr(getProjectSummary(spotlightProject, 240)) }}
              </p>

              <div class="mt-auto pt-8">
                <div
                  v-if="getProjectTechs(spotlightProject).length"
                  class="flex flex-wrap gap-2"
                >
                  <span
                    v-for="tech in getProjectTechs(spotlightProject).slice(0, 5)"
                    :key="tech.id"
                    class="project-tech-badge"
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

                <div class="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-default pt-5">
                  <span class="text-sm font-medium text-highlighted transition-colors group-hover:text-primary">
                    {{ t.projectsPage.openCaseStudy }}
                  </span>
                  <div class="flex flex-wrap items-center gap-2">
                    <a
                      v-if="spotlightProject.lien_demo"
                      :href="spotlightProject.lien_demo"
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
                      v-if="spotlightProject.lien_github"
                      :href="spotlightProject.lien_github"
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
                      class="project-circle-arrow"
                      aria-hidden="true"
                    >
                      <UIcon
                        name="i-lucide-arrow-up-right"
                        class="size-4"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <!-- Grille éditoriale des autres projets -->
          <div
            v-if="secondaryProjects.length > 0"
            class="projects-grid"
          >
            <article
              v-for="(project, i) in secondaryProjects"
              :key="project.id"
              class="project-tile group"
            >
              <NuxtLink
                :to="`/projets/${project.id}`"
                class="project-card-stretch"
                :aria-label="tr(project.titre)"
              />

              <div class="project-tile-media">
                <template v-if="project.image_principale_url">
                  <img
                    :src="project.image_principale_url"
                    alt=""
                    class="featured-media-blur"
                    aria-hidden="true"
                  >
                  <img
                    :src="project.image_principale_url"
                    :alt="tr(project.titre)"
                    class="featured-media-img"
                  >
                </template>
                <div
                  v-else
                  class="featured-wireframe featured-wireframe--compact"
                >
                  <div class="featured-wireframe-bar">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div class="featured-wireframe-body">
                    <span class="font-mono text-[11px] tracking-widest uppercase opacity-65">
                      {{ project.categorie ? categoryLabel(project.categorie) : 'PROJECT' }}
                    </span>
                    <span class="mt-1 font-mono text-4xl font-light opacity-25">
                      {{ formatCount((currentPage - 1) * pageSize + (spotlightProject ? i + 2 : i + 1)) }}
                    </span>
                  </div>
                </div>

                <span
                  v-if="extractYear(project.date_realisation, project.created_at)"
                  class="project-tile-year"
                >
                  {{ extractYear(project.date_realisation, project.created_at) }}
                </span>
              </div>

              <div class="project-tile-body">
                <div class="flex items-center justify-between gap-2 font-mono text-xs">
                  <span
                    v-if="project.categorie"
                    class="project-cat"
                  >
                    {{ categoryLabel(project.categorie) }}
                  </span>
                  <span class="text-dimmed">
                    {{ formatCount((currentPage - 1) * pageSize + (spotlightProject ? i + 2 : i + 1)) }}
                  </span>
                </div>

                <h3 class="project-tile-title mt-3">
                  {{ tr(project.titre) }}
                </h3>

                <p
                  v-if="getProjectSummary(project, 160)"
                  class="mt-2.5 text-sm/relaxed text-muted"
                >
                  {{ tr(getProjectSummary(project, 160)) }}
                </p>

                <div class="mt-auto pt-6">
                  <div
                    v-if="getProjectTechs(project).length"
                    class="flex flex-wrap gap-1.5"
                  >
                    <span
                      v-for="tech in getProjectTechs(project).slice(0, 3)"
                      :key="tech.id"
                      class="project-tech-badge"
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

                  <div class="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-default pt-4">
                    <div class="flex flex-wrap items-center gap-2">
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
                        v-if="!project.lien_demo && !project.lien_github"
                        class="text-xs font-medium text-muted transition-colors group-hover:text-primary"
                      >
                        {{ t.projectsPage.viewDetail }}
                      </span>
                    </div>

                    <span
                      class="project-circle-arrow shrink-0"
                      aria-hidden="true"
                    >
                      <UIcon
                        name="i-lucide-arrow-up-right"
                        class="size-4"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        <!-- Pagination -->
        <nav
          v-if="totalPages > 1"
          class="projects-pagination mt-12"
          aria-label="Pagination des projets"
        >
          <button
            type="button"
            class="projects-page-btn"
            :disabled="currentPage === 1"
            @click="goToPage(currentPage - 1)"
          >
            <UIcon
              name="i-lucide-arrow-left"
              class="size-3.5"
            />
            <span>{{ t.projectsPage.prevProject }}</span>
          </button>

          <div class="flex items-center gap-1.5">
            <button
              v-for="page in pageNumbers"
              :key="page"
              type="button"
              class="projects-page-num"
              :class="{ 'is-active': page === currentPage }"
              @click="goToPage(page)"
            >
              {{ formatCount(page) }}
            </button>
          </div>

          <button
            type="button"
            class="projects-page-btn"
            :disabled="currentPage === totalPages"
            @click="goToPage(currentPage + 1)"
          >
            <span>{{ t.projectsPage.nextProject }}</span>
            <UIcon
              name="i-lucide-arrow-right"
              class="size-3.5"
            />
          </button>
        </nav>
      </UContainer>
    </section>

    <HomeCta />
  </div>
</template>

<style scoped>
.projects-hero {
  position: relative;
  overflow: hidden;
  padding-top: 7.5rem;
  padding-bottom: 3rem;
}

.projects-pattern {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: radial-gradient(
    color-mix(in oklab, var(--accent-secondary) 22%, transparent) 1px,
    transparent 1px
  );
  background-size: 28px 28px;
  mask-image: linear-gradient(to bottom, #000 35%, transparent 100%);
}

.projects-title {
  font-size: clamp(2.25rem, 5vw, 3.65rem);
  font-weight: 600;
  line-height: 1.06;
  letter-spacing: -0.035em;
  color: var(--ui-text-highlighted);
}

.projects-title-accent {
  color: var(--accent-primary);
}

.projects-stat {
  color: var(--accent-primary);
}

/* Barre de filtres éditoriale */
.projects-toolbar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border-top: 1px solid var(--ui-border);
  padding-top: 1.5rem;

  @media (min-width: 1024px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.filter-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 0.9rem;
  border-radius: 9999px;
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--ui-text-muted);
  cursor: pointer;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.filter-tab:hover {
  color: var(--ui-text-highlighted);
  background-color: var(--accent-secondary-soft);
}

.filter-tab.is-active {
  background-color: var(--accent-secondary-deep);
  color: #fffdf9;
}

.filter-count {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  opacity: 0.72;
}

.projects-search-wrap {
  position: relative;
  width: 100%;

  @media (min-width: 640px) {
    width: 14rem;
  }
}

.projects-search-icon {
  position: absolute;
  top: 50%;
  left: 0.85rem;
  translate: 0 -50%;
  color: var(--ui-text-dimmed);
  pointer-events: none;
}

.projects-search-input {
  width: 100%;
  padding: 0.48rem 0.85rem 0.48rem 2.25rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
  font-size: 0.82rem;
  color: var(--ui-text-highlighted);
  outline: none;
  transition: border-color 0.2s ease;
}

.projects-search-input:focus {
  border-color: var(--accent-primary);
}

/* Projet à la une */
.featured-showcase {
  position: relative;
  display: grid;
  overflow: hidden;
  border: 1px solid var(--ui-border);
  border-radius: 1.25rem;
  background-color: transparent;
  transition: border-color 0.3s ease;

  @media (min-width: 1024px) {
    grid-template-columns: 1.15fr 1fr;
  }
}

.featured-showcase:hover {
  border-color: color-mix(in oklab, var(--accent-primary) 55%, var(--ui-border));
}

.featured-media {
  position: relative;
  overflow: hidden;
  min-height: 17rem;
  background-color: #0f1715;

  @media (min-width: 1024px) {
    min-height: 24rem;
  }
}

.featured-media-blur {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(22px) saturate(1.15);
  transform: scale(1.15);
  opacity: 0.55;
}

.featured-media-img {
  position: relative;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  transition: transform 0.65s var(--ease-out-expo);
}

.featured-showcase:hover .featured-media-img,
.project-tile:hover .featured-media-img {
  transform: scale(1.03);
}

.featured-media-badge {
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.75rem;
  border: 1px solid rgb(255 253 249 / 0.2);
  border-radius: 9999px;
  background-color: rgb(15 23 21 / 0.72);
  backdrop-filter: blur(6px);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: #fffdf9;
}

/* Maquette élégante quand un projet n'a pas encore d'image */
.featured-wireframe {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 17rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, #15493a 0%, #0f2922 100%);
  color: #f6f2ea;
}

.featured-wireframe--compact {
  min-height: 13.5rem;
  padding: 1.25rem;
}

.featured-wireframe-bar {
  display: flex;
  gap: 0.4rem;
}

.featured-wireframe-bar span {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 9999px;
  background-color: rgb(255 253 249 / 0.28);
}

.featured-wireframe-bar span:first-child {
  background-color: #e8764b;
}

.featured-wireframe-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 1rem;
  border: 1px dashed rgb(255 253 249 / 0.2);
  border-radius: 0.75rem;
}

.featured-body {
  display: flex;
  flex-direction: column;
  padding: 2rem;

  @media (min-width: 1024px) {
    padding: 2.5rem;
  }
}

.featured-title {
  font-size: clamp(1.45rem, 2.5vw, 2rem);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.025em;
  color: var(--ui-text-highlighted);
  transition: color 0.25s ease;
}

.featured-showcase:hover .featured-title {
  color: var(--accent-primary);
}

/* Grille 2 colonnes épurée */
.projects-grid {
  display: grid;
  gap: 2.25rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.project-tile {
  position: relative;
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--ui-border);
  padding-bottom: 1.75rem;
  transition: border-color 0.25s ease;
}

.project-card-stretch {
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

.project-ext-btn--demo {
  border-color: color-mix(in oklab, var(--accent-primary) 45%, var(--ui-border));
  background-color: var(--accent-primary-soft);
  color: var(--accent-primary);
}

.project-ext-btn:hover {
  border-color: var(--accent-primary);
  background-color: var(--accent-primary);
  color: #ffffff;
  transform: translateY(-1px);
}

.project-tile:hover {
  border-color: var(--accent-primary);
}

.project-tile-media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid var(--ui-border);
  border-radius: 1rem;
  background-color: #0f1715;
}

.project-tile-year {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 2;
  padding: 0.22rem 0.6rem;
  border: 1px solid rgb(255 253 249 / 0.2);
  border-radius: 9999px;
  background-color: rgb(15 23 21 / 0.72);
  backdrop-filter: blur(6px);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: #fffdf9;
}

.project-tile-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding-top: 1.35rem;
}

.project-tile-title {
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ui-text-highlighted);
  transition:
    color 0.25s ease,
    transform 0.35s var(--ease-out-expo);
}

.project-tile:hover .project-tile-title {
  color: var(--accent-primary);
  transform: translateX(4px);
}

.project-cat {
  color: var(--accent-primary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.project-tech-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.22rem 0.6rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.45rem;
  background-color: var(--ui-bg-elevated);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ui-text-muted);
}

.project-circle-arrow {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  color: var(--ui-text-muted);
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease,
    transform 0.35s var(--ease-out-expo);
}

.featured-showcase:hover .project-circle-arrow,
.project-tile:hover .project-circle-arrow {
  border-color: var(--accent-primary);
  background-color: var(--accent-primary);
  color: #ffffff;
  transform: rotate(12deg);
}

/* Pagination */
.projects-pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-top: 1px solid var(--ui-border);
  padding-top: 2rem;
}

.projects-page-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 1rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--ui-text-highlighted);
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, opacity 0.2s ease;
}

.projects-page-btn:hover:not(:disabled) {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.projects-page-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.projects-page-num {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--ui-text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
}

.projects-page-num:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.projects-page-num.is-active {
  border-color: var(--accent-secondary-deep);
  background-color: var(--accent-secondary-deep);
  color: #fffdf9;
}
</style>
