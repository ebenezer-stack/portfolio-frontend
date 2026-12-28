<script setup lang="ts">
import { skillGroups } from '~/data/about'
import { profile } from '~/data/profile'

const { t } = useI18n()

const localizedSkillGroups = computed(() =>
  skillGroups.map((group, idx) => ({
    ...group,
    title: t.value.aboutPage.skillGroups[idx]?.title ?? group.title,
    subtitle: t.value.aboutPage.skillGroups[idx]?.subtitle ?? group.subtitle
  }))
)

useSeoMeta({
  title: () => t.value.aboutPage.seoTitle,
  description: () => t.value.aboutPage.lead
})

const storyRef = ref<HTMLElement>()
const skillsRef = ref<HTMLElement>()
const timelineRef = ref<HTMLElement>()
const valuesRef = ref<HTMLElement>()

useScrollReveal(storyRef)
useScrollReveal(skillsRef)
useScrollReveal(timelineRef)
useScrollReveal(valuesRef)
</script>

<template>
  <div class="about-page">
    <!-- En-tête éditorial -->
    <section class="about-hero">
      <div
        class="about-pattern"
        aria-hidden="true"
      />
      <UContainer class="relative">
        <p class="section-eyebrow fade-up">
          <span class="section-index">01</span>
          {{ t.aboutPage.eyebrow }}
        </p>

        <div class="mt-6 grid items-center gap-12 lg:grid-cols-12">
          <div class="lg:col-span-8">
            <h1 class="about-title">
              <span
                v-for="(line, i) in t.aboutPage.headline"
                :key="line"
                class="mask-line"
              >
                <span
                  :class="{ 'about-title-accent': i === 1 }"
                  :style="{ '--delay': `${0.12 + i * 0.1}s` }"
                >{{ line }}</span>
              </span>
            </h1>

            <p
              class="fade-up mt-6 max-w-2xl text-base/relaxed text-muted sm:text-lg/relaxed"
              style="--delay: 0.34s"
            >
              {{ t.aboutPage.lead }}
            </p>

            <div
              class="fade-up mt-8 flex flex-wrap items-center gap-4"
              style="--delay: 0.44s"
            >
              <NuxtLink
                to="/contact"
                class="about-btn-primary group"
              >
                <span>{{ t.aboutPage.ctaContact }}</span>
                <UIcon
                  name="i-lucide-arrow-right"
                  class="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </NuxtLink>
              <a
                :href="profile.cvUrl"
                :download="profile.cvFileName"
                target="_blank"
                rel="noopener"
                class="about-btn-outline"
              >
                <UIcon
                  name="i-lucide-download"
                  class="size-4"
                />
                <span>{{ t.aboutPage.ctaCv }}</span>
              </a>
            </div>
          </div>

          <!-- Portrait -->
          <div class="lg:col-span-4">
            <div class="about-portrait-wrap">
              <div
                class="about-portrait-offset"
                aria-hidden="true"
              />
              <div class="about-portrait">
                <img
                  v-if="profile.portrait"
                  :src="profile.portrait"
                  :alt="`Portrait de ${profile.fullName}`"
                  class="h-full w-full object-cover"
                >
                <div
                  v-else
                  class="about-portrait-empty"
                >
                  <span class="about-portrait-initials">{{ profile.initials }}</span>
                  <span class="font-mono text-xs text-dimmed">{{ profile.city }}, {{ t.profile.country }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Biographie & Repères -->
    <section
      ref="storyRef"
      class="home-section border-t border-default"
    >
      <UContainer>
        <div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div
            class="space-y-5 text-base/relaxed text-muted sm:text-lg/relaxed lg:col-span-7"
            data-reveal
          >
            <p class="section-eyebrow">
              <span class="section-index">02</span>
              {{ t.aboutPage.whoEyebrow }}
            </p>
            <p
              v-for="paragraph in t.aboutPage.paragraphs"
              :key="paragraph"
            >
              {{ paragraph }}
            </p>
          </div>

          <aside
            class="lg:col-span-5"
            data-reveal
            style="--rd: 0.1s"
          >
            <div class="about-facts-card">
              <p class="font-mono text-xs tracking-wider text-dimmed uppercase">
                {{ t.aboutPage.factsTitle }}
              </p>
              <dl class="mt-5 divide-y divide-default">
                <div
                  v-for="fact in t.aboutPage.facts"
                  :key="fact.label"
                  class="py-3.5 first:pt-0 last:pb-0"
                >
                  <dt class="font-mono text-[11px] tracking-wider text-dimmed uppercase">
                    {{ fact.label }}
                  </dt>
                  <dd class="mt-1 text-sm font-medium text-highlighted">
                    {{ fact.value }}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </UContainer>
    </section>

    <!-- Compétences & Stack -->
    <section
      ref="skillsRef"
      class="home-section section-tinted border-t border-default"
    >
      <UContainer>
        <div
          class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          data-reveal
        >
          <div>
            <p class="section-eyebrow">
              <span class="section-index">03</span>
              {{ t.aboutPage.skillsEyebrow }}
            </p>
            <h2 class="section-title mt-4">
              {{ t.aboutPage.skillsTitle }}
            </h2>
          </div>
          <p class="max-w-sm text-sm/relaxed text-muted">
            {{ t.aboutPage.skillsSubtitle }}
          </p>
        </div>

        <div class="mt-12 grid gap-5 md:grid-cols-2">
          <article
            v-for="(group, i) in localizedSkillGroups"
            :key="group.number"
            class="skill-card"
            data-reveal
            :style="{ '--rd': `${0.06 * i}s` }"
          >
            <div class="flex items-baseline justify-between gap-4">
              <h3 class="text-lg font-semibold tracking-tight text-highlighted">
                {{ group.title }}
              </h3>
              <span class="skill-number font-mono text-xs font-semibold">{{ group.number }}</span>
            </div>
            <p class="mt-1.5 text-sm text-muted">
              {{ group.subtitle }}
            </p>

            <ul class="mt-5 flex flex-wrap gap-2.5">
              <li
                v-for="item in group.items"
                :key="item.name"
                class="skill-chip"
                :style="{ '--tech-color': item.color }"
              >
                <UIcon
                  :name="item.icon"
                  class="skill-chip-icon size-4"
                />
                <span>{{ item.name }}</span>
              </li>
            </ul>
          </article>
        </div>
      </UContainer>
    </section>

    <!-- Parcours (Expériences & Formation) -->
    <section
      ref="timelineRef"
      class="home-section border-t border-default"
    >
      <UContainer>
        <div data-reveal>
          <p class="section-eyebrow">
            <span class="section-index">04</span>
            {{ t.aboutPage.timelineEyebrow }}
          </p>
          <h2 class="section-title mt-4">
            {{ t.aboutPage.timelineTitle }}
          </h2>
        </div>

        <ol class="timeline-list mt-12">
          <li
            v-for="(entry, i) in t.aboutPage.timeline"
            :key="entry.title"
            class="timeline-item"
            data-reveal
            :style="{ '--rd': `${0.08 * i}s` }"
          >
            <span
              class="timeline-dot"
              aria-hidden="true"
            />
            <div class="timeline-card">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="timeline-period font-mono text-xs font-semibold">{{ entry.period }}</span>
                <span class="timeline-type">{{ entry.type }}</span>
              </div>

              <h3 class="mt-3 text-xl font-semibold tracking-tight text-highlighted">
                {{ entry.title }}
              </h3>
              <p class="mt-1 font-mono text-xs text-dimmed">
                {{ entry.organization }} · {{ entry.location }}
              </p>

              <p class="mt-4 text-sm/relaxed text-muted">
                {{ entry.description }}
              </p>

              <ul class="mt-5 flex flex-wrap gap-2">
                <li
                  v-for="tag in entry.tags"
                  :key="tag"
                  class="rounded border border-default bg-default px-2.5 py-0.5 font-mono text-xs text-muted"
                >
                  {{ tag }}
                </li>
              </ul>
            </div>
          </li>
        </ol>
      </UContainer>
    </section>

    <!-- Principes de travail -->
    <section
      ref="valuesRef"
      class="home-section section-tinted border-t border-default"
    >
      <UContainer>
        <div data-reveal>
          <p class="section-eyebrow">
            <span class="section-index">05</span>
            {{ t.aboutPage.methodEyebrow }}
          </p>
          <h2 class="section-title mt-4">
            {{ t.aboutPage.methodTitle }}
          </h2>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-3">
          <article
            v-for="(item, i) in t.aboutPage.principles"
            :key="item.number"
            class="about-principle-card"
            data-reveal
            :style="{ '--rd': `${0.07 * i}s` }"
          >
            <span class="skill-number font-mono text-xs font-semibold">{{ item.number }}</span>
            <h3 class="mt-4 text-lg font-semibold tracking-tight text-highlighted">
              {{ item.title }}
            </h3>
            <p class="mt-3 text-sm/relaxed text-muted">
              {{ item.description }}
            </p>
          </article>
        </div>
      </UContainer>
    </section>

    <HomeCta />
  </div>
</template>

<style scoped>
.about-hero {
  position: relative;
  padding-top: 8.5rem;
  padding-bottom: 4.5rem;
  overflow: clip;
  isolation: isolate;
}

.about-pattern {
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

.about-title {
  font-size: clamp(2rem, 4vw, 3.35rem);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.035em;
  color: var(--ui-text-highlighted);
}

.about-title-accent {
  color: var(--accent-secondary);
}

.about-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.45rem;
  border-radius: 9999px;
  background-color: var(--accent-primary);
  font-size: 0.875rem;
  font-weight: 500;
  color: #ffffff;
  transition: background-color 0.25s ease, transform 0.35s var(--ease-out-expo);
}

.about-btn-primary:hover {
  background-color: var(--accent-primary-hover);

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-2px);
  }
}

.about-btn-outline {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.4rem;
  border: 1px solid var(--ui-border-accented);
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ui-text-highlighted);
  transition: border-color 0.25s ease, color 0.25s ease;
}

.about-btn-outline:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

/* Portrait */
.about-portrait-wrap {
  position: relative;
  width: min(100%, 19rem);
  margin-inline: auto;

  @media (min-width: 1024px) {
    margin-inline: auto 0;
  }
}

.about-portrait-offset {
  position: absolute;
  inset: 0.65rem -0.65rem -0.65rem 0.65rem;
  border: 1.5px solid color-mix(in oklab, var(--accent-primary) 60%, transparent);
  background-color: var(--accent-primary-soft);
  border-radius: 0.75rem;
  pointer-events: none;
}

.about-portrait {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border: 1px solid var(--ui-border);
  border-radius: 0.75rem;
  background-color: color-mix(in oklab, var(--accent-secondary) 8%, var(--ui-bg-elevated));
}

.about-portrait-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  height: 100%;
  background-image:
    linear-gradient(to right, color-mix(in oklab, var(--accent-secondary) 12%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in oklab, var(--accent-secondary) 12%, transparent) 1px, transparent 1px);
  background-size: 28px 28px;
}

.about-portrait-initials {
  font-size: 3rem;
  font-weight: 600;
  letter-spacing: -0.04em;
  color: var(--accent-secondary);
}

/* Fiche rapide */
.about-facts-card {
  padding: 1.75rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.875rem;
  background-color: var(--ui-bg-elevated);
}

/* Cartes compétences */
.skill-card {
  padding: 1.75rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.875rem;
  background-color: var(--ui-bg-elevated);
  transition: border-color 0.3s ease, transform 0.45s var(--ease-out-expo);
}

.skill-card:hover {
  border-color: color-mix(in oklab, var(--accent-primary) 50%, var(--ui-border));

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-4px);
  }
}

.skill-number {
  color: var(--accent-primary);
}

.skill-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.85rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--ui-text-highlighted);
  transition:
    border-color 0.25s ease,
    background-color 0.25s ease,
    transform 0.35s var(--ease-out-expo);
}

.skill-chip:hover {
  border-color: color-mix(in oklab, var(--tech-color) 65%, var(--ui-border));
  background-color: color-mix(in oklab, var(--tech-color) 10%, var(--ui-bg-elevated));

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-2px);
  }
}

.skill-chip-icon {
  color: var(--tech-color);
}

/* Timeline */
.timeline-list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-left: 1.75rem;
}

.timeline-list::before {
  content: '';
  position: absolute;
  top: 0.5rem;
  bottom: 0.5rem;
  left: 0.3125rem;
  width: 1.5px;
  background-color: var(--ui-border-accented);
}

.timeline-item {
  position: relative;
}

.timeline-dot {
  position: absolute;
  top: 1.65rem;
  left: -1.75rem;
  width: 0.75rem;
  height: 0.75rem;
  border: 2px solid var(--ui-bg);
  border-radius: 50%;
  background-color: var(--accent-primary);
}

.timeline-card {
  padding: 1.75rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.875rem;
  background-color: var(--ui-bg-elevated);
  transition: border-color 0.3s ease, transform 0.45s var(--ease-out-expo);
}

.timeline-card:hover {
  border-color: color-mix(in oklab, var(--accent-primary) 50%, var(--ui-border));

  @media (prefers-reduced-motion: no-preference) {
    transform: translateX(4px);
  }
}

.timeline-period {
  color: var(--accent-primary);
}

.timeline-type {
  padding: 0.2rem 0.6rem;
  border-radius: 0.25rem;
  background-color: var(--accent-secondary-soft);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 500;
  color: var(--accent-secondary);
}

/* Principes */
.about-principle-card {
  padding: 1.75rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.875rem;
  background-color: var(--ui-bg-elevated);
  transition: border-color 0.3s ease, transform 0.45s var(--ease-out-expo);
}

.about-principle-card:hover {
  border-color: color-mix(in oklab, var(--accent-primary) 50%, var(--ui-border));

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-4px);
  }
}
</style>
