<script setup lang="ts">
import { profile } from '~/data/profile'
import { useExperiencesStore } from '~/stores/experiences'
import { useProfileStore } from '~/stores/profile'
import { useTechnologiesStore } from '~/stores/technologies'
import type { ApiTechnology } from '~/stores/projects'

const { locale, t } = useI18n()
const { tr, translateTexts } = useAutoTranslate()
const profileStore = useProfileStore()
const technologiesStore = useTechnologiesStore()
const experiencesStore = useExperiencesStore()

onMounted(() => {
  profileStore.fetchPublicProfile()
  technologiesStore.fetchTechnologies()
  experiencesStore.fetchExperiences()
})

const experiences = computed(() => experiencesStore.items)

watch([experiences, locale], ([list]) => {
  if (!list.length || locale.value === 'fr') return
  translateTexts(list.flatMap(exp => [
    exp.periode,
    exp.type,
    exp.poste,
    exp.organisation,
    exp.description,
    ...(exp.tags || [])
  ]))
}, { immediate: true })

interface DynamicSkillGroup {
  number: string
  title: string
  subtitle: string
  items: ApiTechnology[]
}

const dynamicSkillGroups = computed<DynamicSkillGroup[]>(() => {
  const all = technologiesStore.items
  if (!all.length) return []

  const buckets: { keys: string[], idx: number }[] = [
    { keys: ['front-end', 'frontend', 'web'], idx: 0 },
    { keys: ['mobile'], idx: 1 },
    { keys: ['backend', 'base de données', 'database', 'bdd'], idx: 2 },
    { keys: ['outils', 'tools', 'devops', 'workflow'], idx: 3 }
  ]

  const assignedIds = new Set<string>()
  const groups: DynamicSkillGroup[] = []

  for (const bucket of buckets) {
    const matched = all.filter((tech) => {
      const cat = (tech.categorie || '').toLowerCase().trim()
      return bucket.keys.includes(cat)
    })
    if (matched.length > 0) {
      matched.forEach(item => assignedIds.add(item.id))
      const meta = t.value.aboutPage.skillGroups[bucket.idx]
      const num = groups.length + 1
      groups.push({
        number: num < 10 ? `0${num}` : `${num}`,
        title: meta?.title ?? 'Technologies',
        subtitle: meta?.subtitle ?? '',
        items: matched
      })
    }
  }

  // Toute autre catégorie personnalisée ajoutée dans le dashboard
  const remaining = all.filter(tech => !assignedIds.has(tech.id))
  if (remaining.length > 0) {
    const byCat = new Map<string, ApiTechnology[]>()
    for (const tech of remaining) {
      const key = tech.categorie?.trim() || 'Autres'
      const list = byCat.get(key) ?? []
      list.push(tech)
      byCat.set(key, list)
    }
    for (const [catName, list] of byCat.entries()) {
      const num = groups.length + 1
      groups.push({
        number: num < 10 ? `0${num}` : `${num}`,
        title: catName,
        subtitle: '',
        items: list
      })
    }
  }

  return groups
})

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

        <div class="mt-6 grid items-center gap-10 lg:grid-cols-12">
          <div class="lg:col-span-7">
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
                v-if="profileStore.cvUrl"
                :href="profileStore.cvUrl"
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

          <!-- Pipeline SVG animé étape par étape (01 -> 06) -->
          <div class="lg:col-span-5">
            <div
              class="about-arch-wrap fade-up"
              style="--delay: 0.24s"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 380 288"
                class="h-full w-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <marker
                    id="arch-arrow-accent"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path
                      d="M1 1.5L8 5L1 8.5"
                      class="about-arch-arrow-accent"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </marker>
                  <marker
                    id="arch-arrow-forest"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path
                      d="M1 1.5L8 5L1 8.5"
                      class="about-arch-arrow-forest"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </marker>
                </defs>

                <!-- Cadre atelier -->
                <rect
                  x="12"
                  y="12"
                  width="356"
                  height="264"
                  rx="16"
                  class="about-arch-frame"
                  stroke-dasharray="4 5"
                />

                <!-- Repères d'angle -->
                <path
                  d="M6 12H18M12 6V18M362 12H374M368 6V18M6 276H18M12 270V282M362 276H374M368 270V282"
                  class="about-arch-marks"
                  stroke-width="1.25"
                  stroke-linecap="round"
                />

                <!-- Liaisons fléchées dans l'ordre 01 -> 02 -> 03 -> 04 -> 05 -> 06 -->
                <!-- 01 -> 02 -->
                <path
                  d="M126 68 H144"
                  class="about-arch-line-accent about-arch-flow"
                  stroke-width="1.6"
                  stroke-dasharray="3 3"
                  marker-end="url(#arch-arrow-accent)"
                />
                <!-- 02 -> 03 -->
                <path
                  d="M236 68 H254"
                  class="about-arch-line-accent about-arch-flow"
                  stroke-width="1.6"
                  stroke-dasharray="3 3"
                  marker-end="url(#arch-arrow-accent)"
                />
                <!-- 03 -> 04 (virage en S vers la ligne 2 à droite) -->
                <path
                  d="M302 98 V126 Q302 140 288 140 H92 Q78 140 78 154 V178"
                  class="about-arch-line-forest about-arch-flow"
                  stroke-width="1.6"
                  stroke-dasharray="4 4"
                  marker-end="url(#arch-arrow-forest)"
                />
                <!-- 04 -> 05 -->
                <path
                  d="M126 212 H144"
                  class="about-arch-line-accent about-arch-flow"
                  stroke-width="1.6"
                  stroke-dasharray="3 3"
                  marker-end="url(#arch-arrow-accent)"
                />
                <!-- 05 -> 06 -->
                <path
                  d="M236 212 H254"
                  class="about-arch-line-forest about-arch-flow"
                  stroke-width="1.6"
                  stroke-dasharray="3 3"
                  marker-end="url(#arch-arrow-forest)"
                />

                <!-- Impulsion continue qui parcourt tout le workflow 01 -> 06 -->
                <circle
                  r="4"
                  class="about-arch-packet-accent"
                >
                  <animateMotion
                    dur="6s"
                    repeatCount="indefinite"
                    path="M78 68 H302 V126 Q302 140 288 140 H92 Q78 140 78 154 V212 H302"
                  />
                </circle>

                <!-- ÉTAPE 01 : UI / UX -->
                <g class="about-arch-step about-arch-step-1">
                  <rect
                    x="30"
                    y="38"
                    width="96"
                    height="60"
                    rx="11"
                    class="about-arch-card"
                  />
                  <rect
                    x="39"
                    y="46"
                    width="22"
                    height="14"
                    rx="4"
                    class="about-arch-badge-accent"
                  />
                  <text
                    x="44"
                    y="56"
                    fill="#FFFDF9"
                    font-family="monospace"
                    font-size="8.5"
                    font-weight="700"
                  >01</text>
                  <text
                    x="39"
                    y="75"
                    class="about-arch-text-dark"
                    font-family="monospace"
                    font-size="11"
                    font-weight="700"
                  >UI / UX</text>
                  <text
                    x="39"
                    y="88"
                    class="about-arch-text-muted"
                    font-family="monospace"
                    font-size="8"
                  >Maquette</text>
                </g>

                <!-- ÉTAPE 02 : WEB & MOBILE -->
                <g class="about-arch-step about-arch-step-2">
                  <rect
                    x="144"
                    y="38"
                    width="92"
                    height="60"
                    rx="11"
                    class="about-arch-card"
                  />
                  <rect
                    x="153"
                    y="46"
                    width="22"
                    height="14"
                    rx="4"
                    class="about-arch-badge-accent"
                  />
                  <text
                    x="158"
                    y="56"
                    fill="#FFFDF9"
                    font-family="monospace"
                    font-size="8.5"
                    font-weight="700"
                  >02</text>
                  <text
                    x="153"
                    y="75"
                    class="about-arch-text-dark"
                    font-family="monospace"
                    font-size="10.5"
                    font-weight="700"
                  >FRONT</text>
                  <text
                    x="153"
                    y="88"
                    class="about-arch-text-muted"
                    font-family="monospace"
                    font-size="8"
                  >Web &amp; Mobile</text>
                </g>

                <!-- ÉTAPE 03 : API & AUTH -->
                <g class="about-arch-step about-arch-step-3">
                  <rect
                    x="256"
                    y="38"
                    width="94"
                    height="60"
                    rx="11"
                    class="about-arch-card-forest"
                  />
                  <rect
                    x="265"
                    y="46"
                    width="22"
                    height="14"
                    rx="4"
                    class="about-arch-badge-accent"
                  />
                  <text
                    x="270"
                    y="56"
                    fill="#FFFDF9"
                    font-family="monospace"
                    font-size="8.5"
                    font-weight="700"
                  >03</text>
                  <text
                    x="265"
                    y="75"
                    fill="#FFFDF9"
                    font-family="monospace"
                    font-size="10.5"
                    font-weight="700"
                  >API &amp; AUTH</text>
                  <text
                    x="265"
                    y="88"
                    fill="#F6F2EA"
                    fill-opacity="0.72"
                    font-family="monospace"
                    font-size="8"
                  >Sécurité</text>
                </g>

                <!-- ÉTAPE 04 : DATABASE -->
                <g class="about-arch-step about-arch-step-4">
                  <rect
                    x="30"
                    y="182"
                    width="96"
                    height="60"
                    rx="11"
                    class="about-arch-card-db"
                  />
                  <rect
                    x="39"
                    y="190"
                    width="22"
                    height="14"
                    rx="4"
                    class="about-arch-badge-forest"
                  />
                  <text
                    x="44"
                    y="200"
                    fill="#FFFDF9"
                    font-family="monospace"
                    font-size="8.5"
                    font-weight="700"
                  >04</text>
                  <text
                    x="39"
                    y="219"
                    class="about-arch-text-forest"
                    font-family="monospace"
                    font-size="10.5"
                    font-weight="700"
                  >DATABASE</text>
                  <text
                    x="39"
                    y="232"
                    class="about-arch-text-muted"
                    font-family="monospace"
                    font-size="8"
                  >SQL &amp; Data</text>
                </g>

                <!-- ÉTAPE 05 : AI / LLM -->
                <g class="about-arch-step about-arch-step-5">
                  <rect
                    x="144"
                    y="182"
                    width="92"
                    height="60"
                    rx="11"
                    class="about-arch-card-ai"
                  />
                  <rect
                    x="153"
                    y="190"
                    width="22"
                    height="14"
                    rx="4"
                    class="about-arch-badge-accent"
                  />
                  <text
                    x="158"
                    y="200"
                    fill="#FFFDF9"
                    font-family="monospace"
                    font-size="8.5"
                    font-weight="700"
                  >05</text>
                  <path
                    d="M222 191L224 195L228 197L224 199L222 203L220 199L216 197L220 195L222 191Z"
                    class="about-arch-ai-star"
                  />
                  <text
                    x="153"
                    y="219"
                    class="about-arch-text-dark"
                    font-family="monospace"
                    font-size="10.5"
                    font-weight="700"
                  >AI / LLM</text>
                  <text
                    x="153"
                    y="232"
                    class="about-arch-text-muted"
                    font-family="monospace"
                    font-size="8"
                  >Agents IA</text>
                </g>

                <!-- ÉTAPE 06 : CLOUD & CI -->
                <g class="about-arch-step about-arch-step-6">
                  <rect
                    x="256"
                    y="182"
                    width="94"
                    height="60"
                    rx="11"
                    class="about-arch-card-forest"
                  />
                  <rect
                    x="265"
                    y="190"
                    width="22"
                    height="14"
                    rx="4"
                    class="about-arch-badge-accent"
                  />
                  <text
                    x="270"
                    y="200"
                    fill="#FFFDF9"
                    font-family="monospace"
                    font-size="8.5"
                    font-weight="700"
                  >06</text>
                  <text
                    x="265"
                    y="219"
                    fill="#FFFDF9"
                    font-family="monospace"
                    font-size="10.5"
                    font-weight="700"
                  >DEPLOY</text>
                  <text
                    x="265"
                    y="232"
                    fill="#F6F2EA"
                    fill-opacity="0.72"
                    font-family="monospace"
                    font-size="8"
                  >Cloud &amp; CI</text>
                </g>
              </svg>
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

        <div
          v-if="dynamicSkillGroups.length > 0"
          class="mt-12 grid gap-5 md:grid-cols-2"
        >
          <article
            v-for="(group, i) in dynamicSkillGroups"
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
            <p
              v-if="group.subtitle"
              class="mt-1.5 text-sm text-muted"
            >
              {{ group.subtitle }}
            </p>

            <ul class="mt-5 flex flex-wrap gap-2.5">
              <li
                v-for="item in group.items"
                :key="item.id"
                class="skill-chip"
                :style="{ '--tech-color': item.couleur || 'var(--accent-primary)' }"
              >
                <img
                  v-if="item.logo_url"
                  :src="item.logo_url"
                  :alt="item.nom"
                  class="size-4 shrink-0 object-contain"
                >
                <UIcon
                  v-else-if="item.icone"
                  :name="item.icone"
                  class="skill-chip-icon size-4"
                />
                <span>{{ item.nom }}</span>
              </li>
            </ul>
          </article>
        </div>
      </UContainer>
    </section>

    <!-- Parcours (Expériences & Formation) -->
    <section
      v-if="experiences.length > 0"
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
            v-for="(entry, i) in experiences"
            :key="entry.id"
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
                <span class="timeline-period font-mono text-xs font-semibold">{{ tr(entry.periode) }}</span>
                <span class="timeline-type">{{ tr(entry.type) }}</span>
              </div>

              <h3 class="mt-3 text-xl font-semibold tracking-tight text-highlighted">
                {{ tr(entry.poste) }}
              </h3>
              <p
                v-if="entry.organisation || entry.lieu"
                class="mt-1 font-mono text-xs text-dimmed"
              >
                {{ [entry.organisation ? tr(entry.organisation) : '', entry.lieu].filter(Boolean).join(' · ') }}
              </p>

              <p
                v-if="entry.description"
                class="mt-4 text-sm/relaxed text-muted"
              >
                {{ tr(entry.description) }}
              </p>

              <ul
                v-if="entry.tags?.length"
                class="mt-5 flex flex-wrap gap-2"
              >
                <li
                  v-for="tag in entry.tags"
                  :key="tag"
                  class="rounded border border-default bg-default px-2.5 py-0.5 font-mono text-xs text-muted"
                >
                  {{ tr(tag) }}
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

/* Schéma architectural SVG animé */
.about-arch-wrap {
  width: min(100%, 26rem);
  margin-inline: auto;

  @media (min-width: 1024px) {
    margin-inline: auto 0;
  }
}

.about-arch-frame {
  stroke: color-mix(in oklab, var(--accent-secondary) 28%, transparent);
  fill: color-mix(in oklab, var(--ui-bg-elevated) 65%, transparent);
}

.about-arch-marks {
  stroke: var(--accent-primary);
  opacity: 0.6;
}

.about-arch-line-accent {
  stroke: var(--accent-primary);
}

.about-arch-line-forest {
  stroke: var(--accent-secondary);
}

.about-arch-card {
  fill: var(--ui-bg-elevated);
  stroke: var(--ui-border-accented);
  stroke-width: 1.25;
}

.about-arch-card-ai {
  fill: var(--ui-bg-elevated);
  stroke: var(--accent-primary);
  stroke-width: 1.4;
}

.about-arch-card-forest {
  fill: var(--accent-secondary-deep);
}

.about-arch-card-db {
  fill: var(--ui-bg-elevated);
  stroke: var(--accent-secondary);
  stroke-width: 1.4;
}

.about-arch-arrow-accent {
  fill: none;
  stroke: var(--accent-primary);
}

.about-arch-arrow-forest {
  fill: none;
  stroke: var(--accent-secondary);
}

.about-arch-badge-accent {
  fill: var(--accent-primary);
}

.about-arch-badge-forest {
  fill: var(--accent-secondary);
}

.about-arch-packet-accent {
  fill: var(--accent-primary);
}

.about-arch-ai-star {
  fill: var(--accent-primary);
  transform-box: fill-box;
  transform-origin: center;
}

.about-arch-step {
  transform-box: fill-box;
  transform-origin: center;
}

.about-arch-text-dark {
  fill: var(--ui-text-highlighted);
}

.about-arch-text-muted {
  fill: var(--ui-text-muted);
}

.about-arch-text-forest {
  fill: var(--accent-secondary);
}

@keyframes about-arch-flow {
  to {
    stroke-dashoffset: -16;
  }
}

@keyframes about-arch-step-pulse {
  0%, 100% {
    transform: translateY(0) scale(1);
    opacity: 0.72;
  }
  10%, 22% {
    transform: translateY(-4px) scale(1.04);
    opacity: 1;
  }
  34% {
    transform: translateY(0) scale(1);
    opacity: 0.72;
  }
}

@keyframes about-arch-spin {
  0%, 100% {
    transform: rotate(0deg) scale(1);
  }
  50% {
    transform: rotate(180deg) scale(1.2);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .about-arch-flow {
    animation: about-arch-flow 1.4s linear infinite;
  }

  .about-arch-step {
    animation: about-arch-step-pulse 6s ease-in-out infinite;
  }

  .about-arch-step-1 { animation-delay: 0s; }
  .about-arch-step-2 { animation-delay: 0.9s; }
  .about-arch-step-3 { animation-delay: 1.8s; }
  .about-arch-step-4 { animation-delay: 3.1s; }
  .about-arch-step-5 { animation-delay: 4.1s; }
  .about-arch-step-6 { animation-delay: 5s; }

  .about-arch-ai-star {
    animation: about-arch-spin 5s ease-in-out infinite;
  }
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
