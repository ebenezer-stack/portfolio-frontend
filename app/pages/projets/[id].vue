<script setup lang="ts">
import { localizeProject } from '~/data/content-i18n'
import { getProjectById, projects } from '~/data/projects'

const route = useRoute()
const { locale, t } = useI18n()

const project = computed(() => {
  const raw = route.params.id
  const id = Array.isArray(raw) ? raw[0] : raw
  const found = id ? getProjectById(id) : undefined
  return found ? localizeProject(found, locale.value) : undefined
})

const currentIndex = computed(() =>
  project.value ? projects.findIndex(p => p.id === project.value!.id) : -1
)

const prevProject = computed(() => {
  const p = currentIndex.value > 0 ? projects[currentIndex.value - 1] : undefined
  return p ? localizeProject(p, locale.value) : undefined
})

const nextProject = computed(() => {
  const p = currentIndex.value >= 0 && currentIndex.value < projects.length - 1
    ? projects[currentIndex.value + 1]
    : undefined
  return p ? localizeProject(p, locale.value) : undefined
})

useSeoMeta({
  title: () => project.value?.title ?? t.value.projectsPage.notFoundEyebrow,
  description: () => project.value?.summary ?? t.value.projectsPage.notFoundText
})
</script>

<template>
  <div
    v-if="project"
    class="detail-page"
  >
    <!-- En-tête du projet -->
    <section class="detail-hero">
      <div
        class="detail-pattern"
        aria-hidden="true"
      />
      <UContainer class="relative">
        <NuxtLink
          to="/projets"
          class="detail-back group fade-up"
        >
          <UIcon
            name="i-lucide-arrow-left"
            class="size-4 transition-transform duration-300 group-hover:-translate-x-1"
          />
          <span>{{ t.projectsPage.backToProjects }}</span>
        </NuxtLink>

        <div
          class="fade-up mt-8 flex flex-wrap items-center gap-3 font-mono text-xs"
          style="--delay: 0.08s"
        >
          <span class="detail-cat">{{ t.projectsPage.categories[project.category] }}</span>
          <span class="text-dimmed">{{ project.year }}</span>
          <span class="text-dimmed">·</span>
          <span class="text-muted">{{ t.projectsPage.statuses[project.status] }}</span>
        </div>

        <h1 class="detail-title mt-5 max-w-4xl">
          <span class="mask-line">
            <span style="--delay: 0.14s">{{ project.title }}</span>
          </span>
        </h1>

        <p
          class="fade-up mt-6 max-w-2xl text-base/relaxed text-muted sm:text-lg/relaxed"
          style="--delay: 0.28s"
        >
          {{ project.summary }}
        </p>

        <!-- Liens externes -->
        <div
          class="fade-up mt-8 flex flex-wrap items-center gap-3"
          style="--delay: 0.36s"
        >
          <a
            v-if="project.demoUrl"
            :href="project.demoUrl"
            target="_blank"
            rel="noopener"
            class="detail-btn-primary group"
          >
            <span>{{ t.projectsPage.liveDemo }}</span>
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <a
            v-if="project.repoUrl"
            :href="project.repoUrl"
            target="_blank"
            rel="noopener"
            class="detail-btn-outline"
          >
            <UIcon
              name="i-simple-icons-github"
              class="size-4"
            />
            <span>{{ t.projectsPage.sourceCode }}</span>
          </a>
        </div>

        <!-- Métadonnées du projet -->
        <dl
          class="detail-meta fade-up mt-12"
          style="--delay: 0.44s"
        >
          <div>
            <dt>{{ t.projectsPage.metaClient }}</dt>
            <dd>{{ project.client }}</dd>
          </div>
          <div>
            <dt>{{ t.projectsPage.metaRole }}</dt>
            <dd>{{ project.role }}</dd>
          </div>
          <div>
            <dt>{{ t.projectsPage.metaDuration }}</dt>
            <dd>{{ project.duration }}</dd>
          </div>
          <div>
            <dt>{{ t.projectsPage.metaId }}</dt>
            <dd class="font-mono text-xs">
              {{ project.id }}
            </dd>
          </div>
        </dl>
      </UContainer>
    </section>

    <!-- Bandeau visuel & stack -->
    <section class="border-t border-default py-14">
      <UContainer>
        <div
          class="detail-banner fade-up"
          :class="`detail-banner--${project.accent}`"
          style="--delay: 0.15s"
        >
          <div
            class="detail-banner-pattern"
            aria-hidden="true"
          />
          <div class="relative flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <p class="font-mono text-xs tracking-wider uppercase opacity-80">
                {{ t.projectsPage.techStackLabel }}
              </p>
              <ul class="mt-4 flex flex-wrap gap-2.5">
                <li
                  v-for="tech in project.stack"
                  :key="tech.name"
                  class="detail-tech-chip"
                  :style="{ '--tech-color': tech.color }"
                >
                  <UIcon
                    :name="tech.icon"
                    class="detail-tech-icon size-4"
                  />
                  <span>{{ tech.name }}</span>
                </li>
              </ul>
            </div>

            <span class="font-mono text-xs opacity-75">
              {{ t.projectsPage.categories[project.category] }} · {{ project.year }}
            </span>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Corps de l'étude de cas -->
    <section class="pb-20">
      <UContainer class="space-y-14">
        <div class="grid gap-10 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <p class="section-eyebrow">
              <span class="section-index">01</span>
              {{ t.projectsPage.overviewEyebrow }}
            </p>
          </div>
          <div class="lg:col-span-8">
            <p class="text-base/relaxed text-highlighted sm:text-lg/relaxed">
              {{ project.description }}
            </p>
          </div>
        </div>

        <div class="grid gap-6 border-t border-default pt-12 md:grid-cols-2">
          <div class="detail-panel">
            <p class="section-eyebrow">
              <span class="section-index">02</span>
              {{ t.projectsPage.challengeEyebrow }}
            </p>
            <p class="mt-4 text-sm/relaxed text-muted sm:text-base/relaxed">
              {{ project.challenge }}
            </p>
          </div>

          <div class="detail-panel">
            <p class="section-eyebrow">
              <span class="section-index">03</span>
              {{ t.projectsPage.solutionEyebrow }}
            </p>
            <p class="mt-4 text-sm/relaxed text-muted sm:text-base/relaxed">
              {{ project.solution }}
            </p>
          </div>
        </div>

        <div class="border-t border-default pt-12">
          <p class="section-eyebrow">
            <span class="section-index">04</span>
            {{ t.projectsPage.highlightsEyebrow }}
          </p>
          <ul class="mt-6 grid gap-4 sm:grid-cols-2">
            <li
              v-for="(item, i) in project.highlights"
              :key="item"
              class="detail-highlight"
            >
              <span class="detail-highlight-num">0{{ i + 1 }}</span>
              <span class="text-sm/relaxed text-highlighted">{{ item }}</span>
            </li>
          </ul>
        </div>

        <!-- Navigation précédent / suivant -->
        <nav
          class="grid gap-4 border-t border-default pt-10 sm:grid-cols-2"
          aria-label="Autres projets"
        >
          <NuxtLink
            v-if="prevProject"
            :to="`/projets/${prevProject.id}`"
            class="detail-nav-card group"
          >
            <span class="font-mono text-xs text-dimmed">{{ t.projectsPage.prevProject }}</span>
            <span class="mt-2 flex items-center gap-2 font-semibold text-highlighted transition-colors group-hover:text-primary">
              <UIcon
                name="i-lucide-arrow-left"
                class="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-x-1"
              />
              {{ prevProject.title }}
            </span>
          </NuxtLink>
          <div v-else />

          <NuxtLink
            v-if="nextProject"
            :to="`/projets/${nextProject.id}`"
            class="detail-nav-card group sm:text-right"
          >
            <span class="font-mono text-xs text-dimmed">{{ t.projectsPage.nextProject }}</span>
            <span class="mt-2 flex items-center gap-2 font-semibold text-highlighted transition-colors group-hover:text-primary sm:justify-end">
              {{ nextProject.title }}
              <UIcon
                name="i-lucide-arrow-right"
                class="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </NuxtLink>
        </nav>
      </UContainer>
    </section>

    <HomeCta />
  </div>

  <section
    v-else
    class="flex min-h-[70svh] items-center pt-28 pb-16"
  >
    <UContainer class="max-w-xl">
      <p class="section-eyebrow">
        <span class="section-index">404</span>
        {{ t.projectsPage.notFoundEyebrow }}
      </p>
      <h1 class="mt-4 text-3xl font-semibold tracking-tight text-highlighted">
        {{ t.projectsPage.notFoundTitle }}
      </h1>
      <p class="mt-4 text-base text-muted">
        {{ t.projectsPage.notFoundText }}
      </p>
      <div class="mt-8">
        <NuxtLink
          to="/projets"
          class="detail-btn-primary"
        >
          <UIcon
            name="i-lucide-arrow-left"
            class="size-4"
          />
          <span>{{ t.projectsPage.notFoundBack }}</span>
        </NuxtLink>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
.detail-hero {
  position: relative;
  padding-top: 8rem;
  padding-bottom: 3.5rem;
  overflow: clip;
  isolation: isolate;
}

.detail-pattern {
  position: absolute;
  inset: -28px;
  z-index: -1;
  pointer-events: none;
  background-image: radial-gradient(
    color-mix(in oklab, var(--accent-secondary) 22%, transparent) 1.25px,
    transparent 1.25px
  );
  background-size: 28px 28px;
  mask-image: radial-gradient(ellipse 80% 75% at 50% 30%, #000 35%, transparent 88%);

  @media (prefers-reduced-motion: no-preference) {
    animation: pattern-drift 28s linear infinite;
  }
}

.detail-back {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ui-text-muted);
  transition: color 0.2s ease;
}

.detail-back:hover {
  color: var(--accent-primary);
}

.detail-cat {
  padding: 0.25rem 0.65rem;
  border-radius: 0.25rem;
  background-color: var(--accent-secondary-soft);
  color: var(--accent-secondary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.detail-title {
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.035em;
  color: var(--ui-text-highlighted);
}

.detail-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.35rem;
  border-radius: 9999px;
  background-color: var(--accent-primary);
  font-size: 0.875rem;
  font-weight: 500;
  color: #ffffff;
  transition: background-color 0.25s ease, transform 0.35s var(--ease-out-expo);
}

.detail-btn-primary:hover {
  background-color: var(--accent-primary-hover);

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-2px);
  }
}

.detail-btn-outline {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.35rem;
  border: 1px solid var(--ui-border-accented);
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ui-text-highlighted);
  transition: border-color 0.25s ease, color 0.25s ease;
}

.detail-btn-outline:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.detail-meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--ui-border);

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.detail-meta dt {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ui-text-dimmed);
}

.detail-meta dd {
  margin-top: 0.35rem;
  font-size: 0.875rem;
  color: var(--ui-text-highlighted);
  overflow-wrap: anywhere;
}

/* Bandeau stack */
.detail-banner {
  position: relative;
  padding: 2rem;
  overflow: hidden;
  border-radius: 1rem;
  color: #fffdf9;

  @media (min-width: 768px) {
    padding: 2.75rem;
  }
}

.detail-banner--primary {
  background-color: var(--accent-primary);
}

.detail-banner--secondary {
  background-color: var(--accent-secondary-deep);
}

.detail-banner-pattern {
  position: absolute;
  inset: -40px;
  pointer-events: none;
  background-image: repeating-linear-gradient(
    -45deg,
    rgb(255 255 255 / 0.07) 0 1px,
    transparent 1px 18px
  );

  @media (prefers-reduced-motion: no-preference) {
    animation: pattern-drift 20s linear infinite;
  }
}

.detail-tech-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.85rem;
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--ui-text-highlighted);
}

.detail-tech-icon {
  color: var(--tech-color);
}

/* Panneaux défi / solution */
.detail-panel {
  padding: 1.75rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.875rem;
  background-color: var(--ui-bg-elevated);
}

.detail-highlight {
  display: flex;
  align-items: flex-start;
  gap: 0.875rem;
  padding: 1.15rem 1.25rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.75rem;
  background-color: var(--ui-bg-elevated);
}

.detail-highlight-num {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--accent-primary);
  padding-top: 0.15rem;
}

.detail-nav-card {
  display: flex;
  flex-direction: column;
  padding: 1.25rem 1.5rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.75rem;
  background-color: var(--ui-bg-elevated);
  transition: border-color 0.25s ease, transform 0.35s var(--ease-out-expo);
}

.detail-nav-card:hover {
  border-color: var(--accent-primary);

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-3px);
  }
}
</style>
