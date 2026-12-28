<script setup lang="ts">
import { localizeProject } from '~/data/content-i18n'
import { projects, type ProjectCategory, type ProjectItem } from '~/data/projects'

const { locale, t } = useI18n()

useSeoMeta({
  title: () => t.value.projectsPage.seoTitle,
  description: () => t.value.projectsPage.seoDesc
})

type FilterOption = 'Tous' | ProjectCategory
type ViewMode = 'showcase' | 'index'

const categories: FilterOption[] = ['Tous', 'Full-Stack', 'Web', 'Mobile']
const activeCategory = ref<FilterOption>('Tous')
const viewMode = ref<ViewMode>('showcase')

const localizedProjects = computed(() =>
  projects.map(project => localizeProject(project, locale.value))
)

const filteredProjects = computed(() => {
  if (activeCategory.value === 'Tous') return localizedProjects.value
  return localizedProjects.value.filter(project => project.category === activeCategory.value)
})

function categoryLabel(category: FilterOption) {
  if (category === 'Tous') return t.value.projectsPage.all
  return t.value.projectsPage.categories[category]
}

const spotlightProject = computed<ProjectItem | undefined>(() =>
  activeCategory.value === 'Tous' ? filteredProjects.value[0] : undefined
)

const secondaryProjects = computed(() =>
  spotlightProject.value ? filteredProjects.value.slice(1) : filteredProjects.value
)

function countFor(category: FilterOption) {
  if (category === 'Tous') return projects.length
  return projects.filter(project => project.category === category).length
}
</script>

<template>
  <div class="projects-page">
    <!-- En-tête éditorial 2 colonnes -->
    <section class="projects-hero">
      <div
        class="projects-pattern"
        aria-hidden="true"
      />
      <UContainer class="relative">
        <div class="grid items-end gap-10 lg:grid-cols-12">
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
            class="fade-up flex items-end justify-between gap-6 border-t border-default pt-5 lg:col-span-4 lg:justify-end lg:border-t-0 lg:pt-0"
            style="--delay: 0.36s"
          >
            <div>
              <p class="font-mono text-[11px] tracking-wider text-dimmed uppercase">
                {{ t.projectsPage.displayedLabel }}
              </p>
              <p class="projects-stat mt-1 font-mono text-2xl font-semibold tabular-nums">
                0{{ filteredProjects.length }}
              </p>
            </div>
            <div class="h-9 w-px bg-default" />
            <div>
              <p class="font-mono text-[11px] tracking-wider text-dimmed uppercase">
                {{ t.projectsPage.periodLabel }}
              </p>
              <p class="mt-1 font-mono text-2xl font-semibold text-highlighted tabular-nums">
                24–26
              </p>
            </div>
          </div>
        </div>

        <!-- Barre de contrôles : filtres + mode d'affichage -->
        <div
          class="fade-up mt-10 flex flex-col gap-4 border-t border-default pt-6 sm:flex-row sm:items-center sm:justify-between"
          style="--delay: 0.42s"
        >
          <div
            class="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filtrer les projets par catégorie"
          >
            <button
              v-for="category in categories"
              :key="category"
              type="button"
              role="tab"
              :aria-selected="activeCategory === category"
              class="filter-pill"
              :class="{ 'is-active': activeCategory === category }"
              @click="activeCategory = category"
            >
              <span>{{ categoryLabel(category) }}</span>
              <span class="filter-count">{{ countFor(category) }}</span>
            </button>
          </div>

          <div
            class="view-switcher"
            role="group"
            aria-label="Mode d'affichage"
          >
            <button
              type="button"
              class="view-btn"
              :class="{ 'is-active': viewMode === 'showcase' }"
              @click="viewMode = 'showcase'"
            >
              <UIcon
                name="i-lucide-layout-grid"
                class="size-3.5"
              />
              <span>{{ t.projectsPage.viewShowcase }}</span>
            </button>
            <button
              type="button"
              class="view-btn"
              :class="{ 'is-active': viewMode === 'index' }"
              @click="viewMode = 'index'"
            >
              <UIcon
                name="i-lucide-list"
                class="size-3.5"
              />
              <span>{{ t.projectsPage.viewIndex }}</span>
            </button>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Contenu principal -->
    <section class="pb-20">
      <UContainer>
        <Transition
          name="projects-grid"
          mode="out-in"
        >
          <!-- MODE VITRINE -->
          <div
            v-if="viewMode === 'showcase'"
            key="showcase"
            class="space-y-8"
          >
            <!-- Projet mis en avant (pleine largeur horizontale) -->
            <article
              v-if="spotlightProject"
              class="featured-card"
            >
              <NuxtLink
                :to="`/projets/${spotlightProject.id}`"
                class="featured-link group"
              >
                <!-- Aperçu visuel navigateur -->
                <div class="mockup-stage mockup-stage--wide">
                  <div
                    class="mockup-dots"
                    aria-hidden="true"
                  />
                  <div class="mockup-browser">
                    <div class="mockup-topbar">
                      <span class="mockup-dot" />
                      <span class="mockup-dot" />
                      <span class="mockup-dot" />
                      <span class="mockup-url">{{ spotlightProject.category.toLowerCase() }} · {{ spotlightProject.year }}</span>
                    </div>
                    <div class="mockup-body">
                      <div class="mockup-sidebar">
                        <span class="mockup-line mockup-line--accent" />
                        <span class="mockup-line" />
                        <span class="mockup-line" />
                        <span class="mockup-line mockup-line--short" />
                      </div>
                      <div class="mockup-main">
                        <div class="mockup-kpi-row">
                          <div class="mockup-kpi">
                            <span class="mockup-kpi-bar mockup-kpi-bar--primary" />
                            <span class="mockup-line mockup-line--short" />
                          </div>
                          <div class="mockup-kpi">
                            <span class="mockup-kpi-bar mockup-kpi-bar--secondary" />
                            <span class="mockup-line mockup-line--short" />
                          </div>
                          <div class="mockup-kpi">
                            <span class="mockup-kpi-bar" />
                            <span class="mockup-line mockup-line--short" />
                          </div>
                        </div>
                        <div class="mockup-chart">
                          <span style="--h: 42%" />
                          <span style="--h: 68%" />
                          <span style="--h: 55%" />
                          <span style="--h: 88%" />
                          <span style="--h: 74%" />
                          <span style="--h: 95%" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Contenu éditorial -->
                <div class="flex flex-col justify-between p-7 lg:p-9">
                  <div>
                    <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span class="featured-tag">{{ t.projectsPage.featuredTag }} · {{ t.projectsPage.categories[spotlightProject.category] }}</span>
                      <span class="text-dimmed">{{ spotlightProject.year }} · {{ t.projectsPage.statuses[spotlightProject.status] }}</span>
                    </div>

                    <h2 class="featured-title mt-5 text-2xl font-semibold tracking-tight text-highlighted sm:text-3xl">
                      {{ spotlightProject.title }}
                    </h2>

                    <p class="mt-2 font-mono text-xs text-dimmed">
                      {{ spotlightProject.client }} · {{ spotlightProject.duration }}
                    </p>

                    <p class="mt-4 text-sm/relaxed text-muted sm:text-base/relaxed">
                      {{ spotlightProject.summary }}
                    </p>

                    <ul class="mt-6 flex flex-wrap gap-2">
                      <li
                        v-for="tech in spotlightProject.stack"
                        :key="tech.name"
                        class="project-tech"
                        :style="{ '--tech-color': tech.color }"
                      >
                        <UIcon
                          :name="tech.icon"
                          class="project-tech-icon size-3.5"
                        />
                        <span>{{ tech.name }}</span>
                      </li>
                    </ul>
                  </div>

                  <div class="mt-8 flex items-center justify-between border-t border-default pt-5">
                    <span class="project-card-cta">
                      {{ t.projectsPage.openCaseStudy }}
                      <UIcon
                        name="i-lucide-arrow-right"
                        class="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                    <span class="font-mono text-[11px] text-dimmed">
                      #{{ spotlightProject.id.slice(0, 8) }}
                    </span>
                  </div>
                </div>
              </NuxtLink>
            </article>

            <!-- Grille 2 colonnes pour les autres projets -->
            <TransitionGroup
              name="projects-grid"
              tag="div"
              class="grid gap-7 md:grid-cols-2"
            >
              <article
                v-for="project in secondaryProjects"
                :key="project.id"
                class="project-card"
              >
                <NuxtLink
                  :to="`/projets/${project.id}`"
                  class="project-card-link group"
                >
                  <!-- Aperçu adapté (Mobile vs Web) -->
                  <div
                    class="mockup-stage"
                    :class="project.accent === 'secondary' ? 'mockup-stage--sage' : 'mockup-stage--warm'"
                  >
                    <div
                      class="mockup-dots"
                      aria-hidden="true"
                    />
                    <div class="relative mb-3 flex items-center justify-between font-mono text-[11px]">
                      <span class="mockup-pill">{{ t.projectsPage.categories[project.category] }}</span>
                      <span class="text-muted">{{ project.year }} · {{ t.projectsPage.statuses[project.status] }}</span>
                    </div>

                    <!-- Mockup téléphone pour Mobile -->
                    <div
                      v-if="project.category === 'Mobile'"
                      class="mockup-phone-wrap"
                    >
                      <div class="mockup-phone">
                        <div class="mockup-notch" />
                        <div class="mockup-phone-screen">
                          <span class="mockup-phone-hero" />
                          <span class="mockup-line mockup-line--accent" />
                          <span class="mockup-line" />
                          <div class="mockup-phone-cards">
                            <span />
                            <span />
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Mockup navigateur pour Web / Full-Stack -->
                    <div
                      v-else
                      class="mockup-browser mockup-browser--compact"
                    >
                      <div class="mockup-topbar">
                        <span class="mockup-dot" />
                        <span class="mockup-dot" />
                        <span class="mockup-dot" />
                      </div>
                      <div class="mockup-compact-body">
                        <span class="mockup-line mockup-line--accent" />
                        <span class="mockup-line" />
                        <div class="mockup-compact-grid">
                          <span />
                          <span />
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Contenu -->
                  <div class="flex flex-1 flex-col p-6">
                    <p class="font-mono text-xs text-dimmed">
                      {{ project.client }} · {{ project.duration }}
                    </p>

                    <h2 class="project-card-title mt-2 text-xl font-semibold tracking-tight text-highlighted">
                      {{ project.title }}
                    </h2>

                    <p class="mt-3 flex-1 text-sm/relaxed text-muted">
                      {{ project.summary }}
                    </p>

                    <ul class="mt-5 flex flex-wrap gap-2">
                      <li
                        v-for="tech in project.stack"
                        :key="tech.name"
                        class="project-tech"
                        :style="{ '--tech-color': tech.color }"
                      >
                        <UIcon
                          :name="tech.icon"
                          class="project-tech-icon size-3.5"
                        />
                        <span>{{ tech.name }}</span>
                      </li>
                    </ul>

                    <div class="mt-6 flex items-center justify-between border-t border-default pt-4">
                      <span class="project-card-cta">
                        {{ t.projectsPage.viewDetail }}
                        <UIcon
                          name="i-lucide-arrow-right"
                          class="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </span>
                      <span class="font-mono text-[11px] text-dimmed">
                        #{{ project.id.slice(0, 8) }}
                      </span>
                    </div>
                  </div>
                </NuxtLink>
              </article>
            </TransitionGroup>
          </div>

          <!-- MODE INDEX (LISTE ÉDITORIALE) -->
          <div
            v-else
            key="index"
            class="index-table"
          >
            <div class="index-header hidden lg:grid">
              <span>#</span>
              <span>{{ t.projectsPage.tableProject }}</span>
              <span>{{ t.projectsPage.tableCategory }}</span>
              <span>{{ t.projectsPage.tableStack }}</span>
              <span class="text-right">{{ t.projectsPage.tableYear }}</span>
            </div>

            <ul class="divide-y divide-default">
              <li
                v-for="(project, i) in filteredProjects"
                :key="project.id"
              >
                <NuxtLink
                  :to="`/projets/${project.id}`"
                  class="index-row group"
                >
                  <span class="index-num font-mono text-xs font-semibold">0{{ i + 1 }}</span>

                  <div>
                    <h2 class="index-title font-semibold text-highlighted">
                      {{ project.title }}
                    </h2>
                    <p class="mt-0.5 text-xs text-muted">
                      {{ project.client }} · {{ t.projectsPage.statuses[project.status] }}
                    </p>
                  </div>

                  <div>
                    <span class="mockup-pill">{{ t.projectsPage.categories[project.category] }}</span>
                  </div>

                  <div class="flex flex-wrap items-center gap-2">
                    <span
                      v-for="tech in project.stack"
                      :key="tech.name"
                      class="index-tech"
                      :title="tech.name"
                      :style="{ '--tech-color': tech.color }"
                    >
                      <UIcon
                        :name="tech.icon"
                        class="size-3.5"
                      />
                    </span>
                  </div>

                  <div class="flex items-center justify-end gap-3">
                    <span class="font-mono text-xs text-dimmed">{{ project.year }}</span>
                    <span class="index-arrow">
                      <UIcon
                        name="i-lucide-arrow-up-right"
                        class="size-4"
                      />
                    </span>
                  </div>
                </NuxtLink>
              </li>
            </ul>
          </div>
        </Transition>
      </UContainer>
    </section>

    <HomeCta />
  </div>
</template>

<style scoped>
.projects-hero {
  position: relative;
  padding-top: 8.5rem;
  padding-bottom: 3rem;
  overflow: clip;
  isolation: isolate;
}

.projects-pattern {
  position: absolute;
  inset: -28px;
  z-index: -1;
  pointer-events: none;
  background-image: radial-gradient(
    color-mix(in oklab, var(--accent-secondary) 24%, transparent) 1.25px,
    transparent 1.25px
  );
  background-size: 28px 28px;
  mask-image: radial-gradient(ellipse 80% 75% at 50% 30%, #000 35%, transparent 88%);

  @media (prefers-reduced-motion: no-preference) {
    animation: pattern-drift 26s linear infinite;
  }
}

.projects-title {
  font-size: clamp(2.1rem, 4.1vw, 3.4rem);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.035em;
  color: var(--ui-text-highlighted);
}

.projects-title-accent {
  color: var(--accent-secondary);
}

.projects-stat {
  color: var(--accent-primary);
}

/* Filtres & switcher de vue */
.filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.95rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ui-text-muted);
  cursor: pointer;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease,
    transform 0.3s var(--ease-out-expo);
}

.filter-pill:hover {
  border-color: var(--accent-primary);
  color: var(--ui-text-highlighted);

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-2px);
  }
}

.filter-pill.is-active {
  border-color: var(--accent-primary);
  background-color: var(--accent-primary);
  color: #ffffff;
}

.filter-count {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  opacity: 0.78;
}

.view-switcher {
  display: inline-flex;
  padding: 0.25rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
}

.view-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.8rem;
  border-radius: 9999px;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--ui-text-muted);
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.view-btn.is-active {
  background-color: var(--accent-secondary);
  color: #ffffff;
}

/* Carte projet à la une */
.featured-card {
  overflow: hidden;
  border: 1px solid var(--ui-border);
  border-radius: 1rem;
  background-color: var(--ui-bg-elevated);
  transition: border-color 0.35s ease, box-shadow 0.35s ease;
}

.featured-card:hover {
  border-color: color-mix(in oklab, var(--accent-primary) 55%, var(--ui-border));
  box-shadow: 0 22px 44px -24px color-mix(in oklab, var(--accent-secondary) 40%, transparent);
}

.featured-link {
  display: grid;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  }
}

.featured-tag {
  padding: 0.25rem 0.65rem;
  border-radius: 0.25rem;
  background-color: var(--accent-primary-soft);
  color: var(--accent-primary);
  font-weight: 600;
}

.featured-title {
  transition: color 0.25s ease;
}

.featured-card:hover .featured-title {
  color: var(--accent-primary);
}

/* Scènes mockup (aperçus visuels propres) */
.mockup-stage {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.5rem 1.5rem 0;
  overflow: hidden;
  border-bottom: 1px solid var(--ui-border);
  background-color: var(--surface-tinted);
}

.mockup-stage--wide {
  min-height: 18rem;
  padding: 2rem 2rem 0;
  background-color: color-mix(in oklab, var(--accent-secondary) 9%, var(--surface-tinted));

  @media (min-width: 1024px) {
    border-right: 1px solid var(--ui-border);
    border-bottom: 0;
    padding: 2.25rem 2.25rem 0;
  }
}

.mockup-stage--warm {
  background-color: color-mix(in oklab, var(--accent-primary) 7%, var(--surface-tinted));
}

.mockup-stage--sage {
  background-color: color-mix(in oklab, var(--accent-secondary) 8%, var(--surface-tinted));
}

.mockup-dots {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: radial-gradient(
    color-mix(in oklab, var(--ui-text-highlighted) 12%, transparent) 1px,
    transparent 1px
  );
  background-size: 18px 18px;
}

.mockup-pill {
  padding: 0.2rem 0.55rem;
  border-radius: 0.25rem;
  background-color: var(--accent-secondary-soft);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  color: var(--accent-secondary);
}

/* Mockup navigateur */
.mockup-browser {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  border: 1px solid var(--ui-border-accented);
  border-bottom: 0;
  border-radius: 0.65rem 0.65rem 0 0;
  background-color: var(--ui-bg-elevated);
  box-shadow: 0 16px 32px -16px rgb(0 0 0 / 0.16);

  @media (prefers-reduced-motion: no-preference) {
    transition: transform 0.55s var(--ease-out-expo);
  }
}

.featured-card:hover .mockup-browser,
.project-card:hover .mockup-browser {
  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-6px);
  }
}

.mockup-topbar {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.6rem 0.85rem;
  border-bottom: 1px solid var(--ui-border);
}

.mockup-dot {
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background-color: var(--ui-border-accented);
}

.mockup-dot:first-child {
  background-color: var(--accent-primary);
}

.mockup-dot:nth-child(2) {
  background-color: var(--accent-secondary);
}

.mockup-url {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--ui-text-dimmed);
}

.mockup-body {
  display: grid;
  flex: 1;
  grid-template-columns: 4.5rem minmax(0, 1fr);
  gap: 1rem;
  padding: 1rem;
}

.mockup-sidebar {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding-right: 0.75rem;
  border-right: 1px solid var(--ui-border);
}

.mockup-main {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.mockup-kpi-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.5rem;
}

.mockup-kpi {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 0.6rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.4rem;
  background-color: var(--ui-bg);
}

.mockup-kpi-bar {
  width: 65%;
  height: 0.45rem;
  border-radius: 9999px;
  background-color: var(--ui-border-accented);
}

.mockup-kpi-bar--primary {
  background-color: var(--accent-primary);
}

.mockup-kpi-bar--secondary {
  background-color: var(--accent-secondary);
}

.mockup-chart {
  display: flex;
  align-items: flex-end;
  gap: 0.45rem;
  height: 5.5rem;
  padding: 0.75rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.5rem;
  background-color: var(--ui-bg);
}

.mockup-chart span {
  flex: 1;
  height: var(--h);
  border-radius: 0.25rem 0.25rem 0 0;
  background-color: color-mix(in oklab, var(--accent-secondary) 45%, transparent);
  transition: background-color 0.35s ease;
}

.mockup-chart span:nth-child(even) {
  background-color: color-mix(in oklab, var(--accent-primary) 55%, transparent);
}

.featured-card:hover .mockup-chart span:nth-child(even) {
  background-color: var(--accent-primary);
}

.mockup-browser--compact {
  height: 9.25rem;
}

.mockup-compact-body {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 0.9rem;
}

.mockup-compact-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.55rem;
  margin-top: 0.25rem;
}

.mockup-compact-grid span {
  height: 3.25rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.4rem;
  background-color: var(--ui-bg);
}

.mockup-line {
  display: block;
  width: 78%;
  height: 0.4rem;
  border-radius: 9999px;
  background-color: var(--ui-border);
}

.mockup-line--accent {
  width: 48%;
  background-color: color-mix(in oklab, var(--accent-primary) 65%, transparent);
}

.mockup-line--short {
  width: 45%;
}

/* Mockup smartphone (Flutter) */
.mockup-phone-wrap {
  display: flex;
  justify-content: center;
  padding-top: 0.25rem;
}

.mockup-phone {
  position: relative;
  width: 9.25rem;
  height: 9.25rem;
  padding: 0.55rem 0.55rem 0;
  border: 1.5px solid var(--ui-border-accented);
  border-bottom: 0;
  border-radius: 1.25rem 1.25rem 0 0;
  background-color: var(--ui-bg-elevated);
  box-shadow: 0 14px 28px -14px rgb(0 0 0 / 0.2);

  @media (prefers-reduced-motion: no-preference) {
    transition: transform 0.55s var(--ease-out-expo);
  }
}

.project-card:hover .mockup-phone {
  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-6px);
  }
}

.mockup-notch {
  width: 2.5rem;
  height: 0.25rem;
  margin: 0 auto 0.55rem;
  border-radius: 9999px;
  background-color: var(--ui-border-accented);
}

.mockup-phone-screen {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.mockup-phone-hero {
  height: 2.5rem;
  border-radius: 0.45rem;
  background-color: var(--accent-secondary-soft);
  border: 1px solid color-mix(in oklab, var(--accent-secondary) 25%, transparent);
}

.mockup-phone-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.35rem;
  margin-top: 0.15rem;
}

.mockup-phone-cards span {
  height: 2.25rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.35rem;
  background-color: var(--ui-bg);
}

/* Cartes grille 2 colonnes */
.project-card {
  overflow: hidden;
  border: 1px solid var(--ui-border);
  border-radius: 0.875rem;
  background-color: var(--ui-bg-elevated);
  transition:
    border-color 0.35s ease,
    box-shadow 0.35s ease;

  @media (prefers-reduced-motion: no-preference) {
    transition:
      transform 0.45s var(--ease-out-expo),
      border-color 0.35s ease,
      box-shadow 0.35s ease;
  }
}

.project-card:hover {
  border-color: color-mix(in oklab, var(--accent-primary) 55%, var(--ui-border));
  box-shadow: 0 18px 36px -20px color-mix(in oklab, var(--accent-secondary) 38%, transparent);

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-4px);
  }
}

.project-card-link {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.project-card-title {
  transition: color 0.25s ease;
}

.project-card:hover .project-card-title {
  color: var(--accent-primary);
}

.project-tech {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.65rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--ui-text-highlighted);
}

.project-tech-icon {
  color: var(--tech-color);
}

.project-card-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--accent-primary);
}

/* Mode Index */
.index-table {
  overflow: hidden;
  border: 1px solid var(--ui-border);
  border-radius: 0.875rem;
  background-color: var(--ui-bg-elevated);
}

.index-header {
  grid-template-columns: 3rem minmax(0, 1.5fr) 7.5rem minmax(0, 1fr) 6rem;
  gap: 1rem;
  padding: 0.9rem 1.5rem;
  border-bottom: 1px solid var(--ui-border);
  background-color: var(--surface-tinted);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ui-text-dimmed);
}

.index-row {
  display: grid;
  align-items: center;
  gap: 0.75rem 1rem;
  padding: 1.25rem 1.5rem;
  transition: background-color 0.25s ease;

  @media (min-width: 1024px) {
    grid-template-columns: 3rem minmax(0, 1.5fr) 7.5rem minmax(0, 1fr) 6rem;
  }
}

.index-row:hover {
  background-color: var(--accent-primary-soft);
}

.index-num {
  color: var(--accent-primary);
}

.index-title {
  transition: color 0.2s ease, transform 0.35s var(--ease-out-expo);
}

.index-row:hover .index-title {
  color: var(--accent-primary);

  @media (prefers-reduced-motion: no-preference) {
    transform: translateX(4px);
  }
}

.index-tech {
  display: grid;
  place-items: center;
  width: 1.85rem;
  height: 1.85rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg);
  color: var(--tech-color);
}

.index-arrow {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  color: var(--ui-text-muted);
  transition: background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease;
}

.index-row:hover .index-arrow {
  border-color: var(--accent-primary);
  background-color: var(--accent-primary);
  color: #ffffff;
}

/* Transitions */
.projects-grid-enter-active,
.projects-grid-leave-active {
  transition: opacity 0.25s ease;

  @media (prefers-reduced-motion: no-preference) {
    transition:
      opacity 0.3s ease,
      transform 0.4s var(--ease-out-expo);
  }
}

.projects-grid-enter-from,
.projects-grid-leave-to {
  opacity: 0;

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(12px) scale(0.99);
  }
}
</style>
