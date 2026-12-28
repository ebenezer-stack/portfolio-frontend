<script setup lang="ts">
import { localizeProject } from '~/data/content-i18n'
import { projects } from '~/data/projects'

const { locale, t } = useI18n()
const featuredProjects = computed(() =>
  projects.filter(project => project.featured).map(project => localizeProject(project, locale.value))
)
const sectionRef = ref<HTMLElement>()
useScrollReveal(sectionRef)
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

      <ul class="mt-12 divide-y divide-default border-y border-default">
        <li
          v-for="(project, i) in featuredProjects"
          :key="project.id"
          data-reveal
          :style="{ '--rd': `${0.07 * i}s` }"
        >
          <NuxtLink
            :to="`/projets/${project.id}`"
            class="project-row group"
          >
            <div class="flex items-baseline gap-5">
              <span class="project-index font-mono text-xs font-semibold">0{{ i + 1 }}</span>
              <div>
                <h3 class="project-title">
                  {{ project.title }}
                </h3>
                <p class="mt-2 max-w-xl text-sm/relaxed text-muted">
                  {{ project.summary }}
                </p>
              </div>
            </div>

            <div class="project-meta">
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tech in project.stack.slice(0, 3)"
                  :key="tech.name"
                  class="rounded border border-default px-2.5 py-0.5 font-mono text-xs text-muted"
                >
                  {{ tech.name }}
                </span>
              </div>
              <div class="flex items-center gap-4">
                <span class="font-mono text-xs text-dimmed">{{ project.year }}</span>
                <span class="project-arrow-wrap">
                  <UIcon
                    name="i-lucide-arrow-up-right"
                    class="size-4"
                  />
                </span>
              </div>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </UContainer>
  </section>
</template>

<style scoped>
.project-row {
  display: grid;
  gap: 1.5rem;
  padding-block: 1.75rem;
  transition: background-color 0.3s ease;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.9fr);
    align-items: center;
    padding-inline: 0.75rem;
  }
}

.project-index {
  color: var(--accent-primary);
}

.project-row:hover {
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

.project-row:hover .project-arrow-wrap {
  border-color: var(--accent-primary);
  background-color: var(--accent-primary);
  color: #ffffff;

  @media (prefers-reduced-motion: no-preference) {
    transform: rotate(12deg);
  }
}
</style>
