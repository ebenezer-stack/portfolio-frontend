<script setup lang="ts">
import { extractYear, getProjectSummary, getProjectTechs, stripHtml, useProjectsStore } from '~/stores/projects'

const route = useRoute()
const { locale, t } = useI18n()
const { tr, translateTexts } = useAutoTranslate()
const projectsStore = useProjectsStore()

const projectId = computed(() => {
  const raw = route.params.id
  return Array.isArray(raw) ? raw[0] ?? '' : raw ?? ''
})

const loading = ref(true)

// Direction de la transition 3D entre projets (prev / next)
const navDirection = ref<'next' | 'prev'>('next')

function navigateProject(direction: 'next' | 'prev') {
  navDirection.value = direction
}

async function loadProject() {
  loading.value = true
  await Promise.all([
    projectsStore.fetchProjects(),
    projectId.value ? projectsStore.fetchProjectById(projectId.value) : Promise.resolve(null)
  ])
  loading.value = false
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

onMounted(loadProject)
watch(projectId, loadProject)

const project = computed(() => projectsStore.current)

const currentIndex = computed(() =>
  project.value ? projectsStore.items.findIndex(p => p.id === project.value!.id) : -1
)

const prevProject = computed(() =>
  currentIndex.value > 0 ? projectsStore.items[currentIndex.value - 1] : undefined
)

const nextProject = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < projectsStore.items.length - 1
    ? projectsStore.items[currentIndex.value + 1]
    : undefined
)

watch([project, prevProject, nextProject, locale], ([current, prev, next]) => {
  if (!current || locale.value === 'fr') return
  const featureTexts = (current.fonctionnalites || []).flatMap(f => [f.titre, f.description])
  translateTexts([
    current.titre,
    current.resume,
    current.statut,
    current.role,
    current.duree,
    current.description,
    current.challenge,
    current.solution,
    current.resultats,
    prev?.titre,
    next?.titre,
    ...featureTexts
  ])
}, { immediate: true })

function categoryLabel(category?: string | null) {
  if (!category) return ''
  const known = t.value.projectsPage.categories as Record<string, string>
  return known[category] ?? category
}

function hasRichContent(html?: string | null): boolean {
  return stripHtml(html).length > 0
}

const hasDescription = computed(() => hasRichContent(project.value?.description))
const hasChallenge = computed(() => hasRichContent(project.value?.challenge))
const hasSolution = computed(() => hasRichContent(project.value?.solution))
const hasFeatures = computed(() => Boolean(project.value?.fonctionnalites?.length))
const hasResultats = computed(() => hasRichContent(project.value?.resultats))

// Slider unifié : image principale en premier, suivie des images de galerie
const projectMedia = computed(() => {
  if (!project.value) return []
  const list: { src: string, caption: string }[] = []
  if (project.value.image_principale_url) {
    list.push({ src: project.value.image_principale_url, caption: tr(project.value.titre) })
  }
  if (Array.isArray(project.value.images_secondaires_urls)) {
    project.value.images_secondaires_urls.forEach((url, idx) => {
      list.push({ src: url, caption: `${tr(project.value!.titre)} · ${idx + 2}` })
    })
  }
  return list
})

const activeSlide = ref(0)

watch(projectId, () => {
  activeSlide.value = 0
})

function nextSlide() {
  if (projectMedia.value.length <= 1) return
  activeSlide.value = (activeSlide.value + 1) % projectMedia.value.length
}

function prevSlide() {
  if (projectMedia.value.length <= 1) return
  activeSlide.value = (activeSlide.value - 1 + projectMedia.value.length) % projectMedia.value.length
}

const sectionNumbers = computed(() => {
  let n = 0
  const next = () => {
    n += 1
    return n < 10 ? `0${n}` : `${n}`
  }
  return {
    description: hasDescription.value ? next() : '',
    challenge: hasChallenge.value ? next() : '',
    solution: hasSolution.value ? next() : '',
    features: hasFeatures.value ? next() : '',
    resultats: hasResultats.value ? next() : ''
  }
})

// Lightbox plein écran avec navigation précédent / suivant
const lightboxState = ref<{ items: { src: string, caption: string }[], index: number } | null>(null)

const currentLightboxItem = computed(() =>
  lightboxState.value ? lightboxState.value.items[lightboxState.value.index] ?? null : null
)

function openLightbox(src: string, caption = '') {
  lightboxState.value = { items: [{ src, caption }], index: 0 }
}

function openGalleryLightbox(startIndex: number) {
  if (!projectMedia.value.length) return
  lightboxState.value = { items: projectMedia.value, index: startIndex }
}

function nextLightbox() {
  if (!lightboxState.value || lightboxState.value.items.length <= 1) return
  lightboxState.value.index = (lightboxState.value.index + 1) % lightboxState.value.items.length
}

function prevLightbox() {
  if (!lightboxState.value || lightboxState.value.items.length <= 1) return
  lightboxState.value.index = (lightboxState.value.index - 1 + lightboxState.value.items.length) % lightboxState.value.items.length
}

function closeLightbox() {
  lightboxState.value = null
}

function onKeydown(e: KeyboardEvent) {
  if (!lightboxState.value) return
  if (e.key === 'Escape') closeLightbox()
  else if (e.key === 'ArrowRight') nextLightbox()
  else if (e.key === 'ArrowLeft') prevLightbox()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})

useSeoMeta({
  title: () => project.value?.titre ?? t.value.projectsPage.notFoundEyebrow,
  description: () => (project.value ? getProjectSummary(project.value) : t.value.projectsPage.notFoundText)
})
</script>

<template>
  <div
    v-if="loading"
    class="pt-32 pb-20"
  >
    <UContainer class="space-y-6">
      <div class="h-6 w-32 animate-pulse rounded bg-elevated" />
      <div class="h-12 w-2/3 animate-pulse rounded bg-elevated" />
      <div class="h-64 w-full animate-pulse rounded-2xl bg-elevated" />
    </UContainer>
  </div>

  <Transition
    v-else-if="project"
    :name="navDirection === 'next' ? 'detail-3d-next' : 'detail-3d-prev'"
    mode="out-in"
  >
    <div
      :key="project.id"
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
            <span
              v-if="project.categorie"
              class="detail-cat"
            >
              {{ categoryLabel(project.categorie) }}
            </span>
            <span
              v-if="extractYear(project.date_realisation, project.created_at)"
              class="text-dimmed"
            >
              {{ extractYear(project.date_realisation, project.created_at) }}
            </span>
            <template v-if="project.statut">
              <span class="text-dimmed">·</span>
              <span class="text-muted">{{ tr(project.statut) }}</span>
            </template>
          </div>

          <h1 class="detail-title mt-5 max-w-4xl">
            <span class="mask-line">
              <span style="--delay: 0.14s">{{ tr(project.titre) }}</span>
            </span>
          </h1>

          <p
            v-if="project.resume"
            class="fade-up mt-6 max-w-2xl text-base/relaxed text-muted sm:text-lg/relaxed"
            style="--delay: 0.28s"
          >
            {{ tr(project.resume) }}
          </p>

          <!-- Liens externes -->
          <div
            v-if="project.lien_demo || project.lien_github"
            class="fade-up mt-8 flex flex-wrap items-center gap-3"
            style="--delay: 0.36s"
          >
            <a
              v-if="project.lien_demo"
              :href="project.lien_demo"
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
              v-if="project.lien_github"
              :href="project.lien_github"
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
            v-if="project.client || project.role || project.duree"
            class="detail-meta fade-up mt-12"
            style="--delay: 0.44s"
          >
            <div v-if="project.client">
              <dt>{{ t.projectsPage.metaClient }}</dt>
              <dd>{{ project.client }}</dd>
            </div>
            <div v-if="project.role">
              <dt>{{ t.projectsPage.metaRole }}</dt>
              <dd>{{ tr(project.role) }}</dd>
            </div>
            <div v-if="project.duree">
              <dt>{{ t.projectsPage.metaDuration }}</dt>
              <dd>{{ tr(project.duree) }}</dd>
            </div>
          </dl>
        </UContainer>
      </section>

      <!-- Slider médias (image principale + galerie) & Stack -->
      <section
        v-if="projectMedia.length > 0 || project.technologies?.length"
        class="border-t border-default py-14"
      >
        <UContainer class="space-y-10">
          <div
            v-if="projectMedia.length > 0"
            class="detail-slider"
          >
            <div class="detail-slider-stage">
              <img
                :src="projectMedia[activeSlide]?.src"
                alt=""
                class="detail-slider-blur"
                aria-hidden="true"
              >

              <button
                type="button"
                class="detail-slider-clickable group"
                aria-label="Agrandir l'image en plein écran"
                @click="openGalleryLightbox(activeSlide)"
              >
                <img
                  :src="projectMedia[activeSlide]?.src"
                  :alt="projectMedia[activeSlide]?.caption || tr(project.titre)"
                  class="detail-slider-img"
                >
                <span class="detail-slider-zoom">
                  <UIcon
                    name="i-lucide-maximize-2"
                    class="size-4"
                  />
                </span>
              </button>

              <!-- Contrôles Précédent / Suivant si plusieurs images -->
              <template v-if="projectMedia.length > 1">
                <button
                  type="button"
                  class="detail-slider-nav detail-slider-nav--prev"
                  aria-label="Image précédente"
                  @click.stop="prevSlide"
                >
                  <UIcon
                    name="i-lucide-chevron-left"
                    class="size-5"
                  />
                </button>
                <button
                  type="button"
                  class="detail-slider-nav detail-slider-nav--next"
                  aria-label="Image suivante"
                  @click.stop="nextSlide"
                >
                  <UIcon
                    name="i-lucide-chevron-right"
                    class="size-5"
                  />
                </button>
                <span class="detail-slider-counter">
                  {{ activeSlide + 1 < 10 ? `0${activeSlide + 1}` : activeSlide + 1 }} / {{ projectMedia.length < 10 ? `0${projectMedia.length}` : projectMedia.length }}
                </span>
              </template>
            </div>

            <!-- Miniatures cliquables si plusieurs images -->
            <div
              v-if="projectMedia.length > 1"
              class="mt-4 flex gap-3 overflow-x-auto pb-1"
            >
              <button
                v-for="(media, idx) in projectMedia"
                :key="media.src"
                type="button"
                class="detail-slider-thumb"
                :class="{ 'is-active': idx === activeSlide }"
                @click="activeSlide = idx"
              >
                <img
                  :src="media.src"
                  :alt="media.caption"
                  class="h-full w-full object-cover"
                >
              </button>
            </div>
          </div>

          <div
            v-if="getProjectTechs(project).length"
            class="detail-banner"
          >
            <div class="relative flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p class="font-mono text-xs tracking-wider uppercase opacity-80">
                  {{ t.projectsPage.techStackLabel }}
                </p>
                <ul class="mt-4 flex flex-wrap gap-2.5">
                  <li
                    v-for="tech in getProjectTechs(project)"
                    :key="tech.id"
                    class="detail-tech-chip"
                  >
                    <img
                      v-if="tech.logo_url"
                      :src="tech.logo_url"
                      :alt="tech.nom"
                      class="size-4 shrink-0 object-contain"
                    >
                    <UIcon
                      v-else-if="tech.icone"
                      :name="tech.icone"
                      class="size-4 shrink-0"
                      :style="tech.couleur ? { color: tech.couleur } : undefined"
                    />
                    <span>{{ tech.nom }}</span>
                  </li>
                </ul>
              </div>

              <span
                v-if="project.categorie || extractYear(project.date_realisation, project.created_at)"
                class="font-mono text-xs opacity-75"
              >
                {{ [categoryLabel(project.categorie), extractYear(project.date_realisation, project.created_at)].filter(Boolean).join(' · ') }}
              </span>
            </div>
          </div>
        </UContainer>
      </section>

      <!-- Corps de l'étude de cas (contenu riche Quill) -->
      <section
        v-if="hasDescription || hasChallenge || hasSolution || hasFeatures || hasResultats || prevProject || nextProject"
        class="pb-20"
      >
        <UContainer class="space-y-14">
          <div
            v-if="hasDescription"
            class="grid gap-10 lg:grid-cols-12"
          >
            <div class="lg:col-span-4">
              <p class="section-eyebrow">
                <span class="section-index">{{ sectionNumbers.description }}</span>
                {{ t.projectsPage.overviewEyebrow }}
              </p>
            </div>
            <div class="lg:col-span-8">
              <div
                class="detail-rich"
                v-html="tr(project.description)"
              />
            </div>
          </div>

          <div
            v-if="hasChallenge || hasSolution"
            class="grid gap-6 border-t border-default pt-12"
            :class="hasChallenge && hasSolution ? 'md:grid-cols-2' : 'md:grid-cols-1'"
          >
            <div
              v-if="hasChallenge"
              class="detail-panel"
            >
              <p class="section-eyebrow">
                <span class="section-index">{{ sectionNumbers.challenge }}</span>
                {{ t.projectsPage.challengeEyebrow }}
              </p>
              <div
                class="detail-rich mt-4"
                v-html="tr(project.challenge)"
              />
            </div>

            <div
              v-if="hasSolution"
              class="detail-panel"
            >
              <p class="section-eyebrow">
                <span class="section-index">{{ sectionNumbers.solution }}</span>
                {{ t.projectsPage.solutionEyebrow }}
              </p>
              <div
                class="detail-rich mt-4"
                v-html="tr(project.solution)"
              />
            </div>
          </div>

          <!-- Fonctionnalités implémentées (alternance texte / capture) -->
          <div
            v-if="hasFeatures"
            class="border-t border-default pt-12"
          >
            <p class="section-eyebrow">
              <span class="section-index">{{ sectionNumbers.features }}</span>
              Fonctionnalités implémentées
            </p>

            <div class="mt-8 space-y-12">
              <article
                v-for="(feature, idx) in project.fonctionnalites"
                :key="feature.id"
                class="detail-feature"
                :class="{ 'detail-feature--with-image': Boolean(feature.image_url) }"
              >
                <div
                  class="flex flex-col justify-center"
                  :class="feature.image_url && idx % 2 === 1 ? 'lg:order-2' : ''"
                >
                  <span class="font-mono text-xs font-semibold text-primary">
                    {{ idx + 1 < 10 ? `0${idx + 1}` : idx + 1 }}
                  </span>
                  <h3 class="mt-2 text-xl font-semibold tracking-tight text-highlighted sm:text-2xl">
                    {{ tr(feature.titre) }}
                  </h3>
                  <div
                    v-if="hasRichContent(feature.description)"
                    class="detail-rich mt-3"
                    v-html="tr(feature.description)"
                  />
                </div>

                <button
                  v-if="feature.image_url"
                  type="button"
                  class="detail-feature-shot group"
                  :class="idx % 2 === 1 ? 'lg:order-1' : ''"
                  @click="openLightbox(feature.image_url, tr(feature.titre))"
                >
                  <img
                    :src="feature.image_url"
                    :alt="tr(feature.titre)"
                    class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                  >
                  <span class="detail-feature-zoom">
                    <UIcon
                      name="i-lucide-maximize-2"
                      class="size-4"
                    />
                  </span>
                </button>
              </article>
            </div>
          </div>

          <div
            v-if="hasResultats"
            class="border-t border-default pt-12"
          >
            <p class="section-eyebrow">
              <span class="section-index">{{ sectionNumbers.resultats }}</span>
              {{ t.projectsPage.highlightsEyebrow }}
            </p>
            <div
              class="detail-rich mt-6 max-w-3xl"
              v-html="tr(project.resultats)"
            />
          </div>

          <!-- Navigation précédent / suivant (simple, éditoriale + transition 3D au clic) -->
          <nav
            v-if="prevProject || nextProject"
            class="detail-nav-bar"
            aria-label="Autres projets"
          >
            <NuxtLink
              v-if="prevProject"
              :to="`/projets/${prevProject.id}`"
              class="detail-nav-item detail-nav-item--prev group"
              @click="navigateProject('prev')"
            >
              <span class="detail-nav-label">
                <UIcon
                  name="i-lucide-arrow-left"
                  class="size-3.5 transition-transform duration-300 group-hover:-translate-x-1"
                />
                <span>{{ t.projectsPage.prevProject }}</span>
              </span>
              <span class="detail-nav-title">
                {{ tr(prevProject.titre) }}
              </span>
            </NuxtLink>
            <div v-else />

            <NuxtLink
              v-if="nextProject"
              :to="`/projets/${nextProject.id}`"
              class="detail-nav-item detail-nav-item--next group"
              @click="navigateProject('next')"
            >
              <span class="detail-nav-label sm:justify-end">
                <span>{{ t.projectsPage.nextProject }}</span>
                <UIcon
                  name="i-lucide-arrow-right"
                  class="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
              <span class="detail-nav-title sm:text-right">
                {{ tr(nextProject.titre) }}
              </span>
            </NuxtLink>
          </nav>
        </UContainer>
      </section>

      <HomeCta />

      <!-- Lightbox plein écran avec navigation -->
      <Teleport to="body">
        <div
          v-if="currentLightboxItem && lightboxState"
          class="detail-lightbox"
          role="dialog"
          aria-modal="true"
          @click.self="closeLightbox"
        >
          <button
            type="button"
            class="detail-lightbox-close"
            aria-label="Fermer l'aperçu"
            @click="closeLightbox"
          >
            <UIcon
              name="i-lucide-x"
              class="size-5"
            />
          </button>

          <button
            v-if="lightboxState.items.length > 1"
            type="button"
            class="detail-lightbox-nav detail-lightbox-nav--prev"
            aria-label="Image précédente"
            @click.stop="prevLightbox"
          >
            <UIcon
              name="i-lucide-chevron-left"
              class="size-6"
            />
          </button>

          <figure class="detail-lightbox-figure">
            <img
              :src="currentLightboxItem.src"
              :alt="currentLightboxItem.caption"
              class="detail-lightbox-img"
            >
            <figcaption class="mt-3 flex items-center justify-center gap-3 font-mono text-xs text-white/80">
              <span v-if="currentLightboxItem.caption">{{ currentLightboxItem.caption }}</span>
              <span v-if="lightboxState.items.length > 1">
                ({{ lightboxState.index + 1 }} / {{ lightboxState.items.length }})
              </span>
            </figcaption>
          </figure>

          <button
            v-if="lightboxState.items.length > 1"
            type="button"
            class="detail-lightbox-nav detail-lightbox-nav--next"
            aria-label="Image suivante"
            @click.stop="nextLightbox"
          >
            <UIcon
              name="i-lucide-chevron-right"
              class="size-6"
            />
          </button>
        </div>
      </Teleport>
    </div>
  </Transition>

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
  overflow: hidden;
  padding-top: 7.5rem;
  padding-bottom: 3.5rem;
}

.detail-pattern {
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

.detail-back {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--ui-text-muted);
  transition: color 0.2s ease;
}

.detail-back:hover {
  color: var(--accent-primary);
}

.detail-cat {
  color: var(--accent-primary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.detail-title {
  font-size: clamp(2rem, 4.5vw, 3.35rem);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: var(--ui-text-highlighted);
}

.detail-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1.35rem;
  border-radius: 0.75rem;
  background-color: var(--accent-primary);
  font-size: 0.875rem;
  font-weight: 500;
  color: #ffffff;
  transition: filter 0.2s ease;
}

.detail-btn-primary:hover {
  filter: brightness(1.08);
}

.detail-btn-outline {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1.35rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.75rem;
  background-color: var(--ui-bg-elevated);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ui-text-highlighted);
  transition: border-color 0.2s ease;
}

.detail-btn-outline:hover {
  border-color: var(--accent-primary);
}

.detail-meta {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
  border-top: 1px solid var(--ui-border);
  padding-top: 1.75rem;
}

.detail-meta dt {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ui-text-dimmed);
}

.detail-meta dd {
  margin-top: 0.35rem;
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--ui-text-highlighted);
}

.detail-banner {
  padding: 2rem;
  border-radius: 1rem;
  background-color: var(--accent-secondary-deep);
  color: #f6f2ea;
}

.detail-tech-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.9rem;
  border: 1px solid rgb(255 253 249 / 0.18);
  border-radius: 9999px;
  background-color: #fffdf9;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  color: #1b2421;
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.14);
}

.detail-panel {
  padding: 2rem;
  border: 1px solid var(--ui-border);
  border-radius: 1rem;
  background-color: var(--ui-bg-elevated);
}

.detail-rich {
  font-size: 0.96rem;
  line-height: 1.75;
  color: var(--ui-text-muted);
}

.detail-rich :deep(h2),
.detail-rich :deep(h3) {
  margin-top: 1.25rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: var(--ui-text-highlighted);
}

.detail-rich :deep(p + p) {
  margin-top: 0.85rem;
}

.detail-rich :deep(ul),
.detail-rich :deep(ol) {
  margin-top: 0.75rem;
  padding-left: 1.25rem;
}

.detail-rich :deep(ul) {
  list-style-type: disc;
}

.detail-rich :deep(ol) {
  list-style-type: decimal;
}

.detail-rich :deep(li + li) {
  margin-top: 0.35rem;
}

.detail-rich :deep(a) {
  color: var(--accent-primary);
  text-decoration: underline;
}

.detail-rich :deep(blockquote) {
  margin-block: 1rem;
  padding: 0.75rem 1.25rem;
  border-left: 3px solid var(--accent-primary);
  background-color: var(--ui-bg-elevated);
  font-style: italic;
}

.detail-rich :deep(pre) {
  margin-block: 1rem;
  padding: 1rem 1.25rem;
  border-radius: 0.75rem;
  background-color: #0f1715;
  color: #f6f2ea;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  overflow-x: auto;
}

.detail-rich :deep(table) {
  width: 100%;
  margin-block: 1rem;
  border-collapse: collapse;
}

.detail-rich :deep(td),
.detail-rich :deep(th) {
  border: 1px solid var(--ui-border);
  padding: 0.55rem 0.75rem;
  text-align: left;
}

.detail-rich :deep(img) {
  margin-block: 1rem;
  max-width: 100%;
  border-radius: 0.75rem;
}

.detail-rich :deep(iframe) {
  margin-block: 1rem;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 0.75rem;
}

/* Navigation éditoriale simple Précédent / Suivant */
.detail-nav-bar {
  display: grid;
  border-top: 1px solid var(--ui-border);
  border-bottom: 1px solid var(--ui-border);

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.detail-nav-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.75rem 1.25rem;
  transition: background-color 0.25s ease;
}

.detail-nav-item:hover {
  background-color: var(--accent-primary-soft);
}

.detail-nav-item--prev {
  border-bottom: 1px solid var(--ui-border);
}

@media (min-width: 640px) {
  .detail-nav-item--prev {
    border-right: 1px solid var(--ui-border);
    border-bottom: 0;
  }
}

.detail-nav-label {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ui-text-dimmed);
  transition: color 0.25s ease;
}

.detail-nav-item:hover .detail-nav-label {
  color: var(--accent-primary);
}

.detail-nav-title {
  font-size: 1.125rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--ui-text-highlighted);
  transition:
    transform 0.35s var(--ease-out-expo),
    color 0.25s ease;
}

.detail-nav-item--prev:hover .detail-nav-title {
  transform: translateX(-4px);
}

.detail-nav-item--next:hover .detail-nav-title {
  transform: translateX(4px);
}

/* Transitions 3D directionnelles entre projets */
.detail-3d-next-enter-active,
.detail-3d-next-leave-active,
.detail-3d-prev-enter-active,
.detail-3d-prev-leave-active {
  transition:
    transform 0.55s var(--ease-out-expo),
    opacity 0.45s ease;
  transform-origin: center top;
}

.detail-3d-next-enter-from {
  opacity: 0;
  transform: perspective(1400px) translateX(52px) rotateY(-10deg) scale(0.97);
}

.detail-3d-next-leave-to {
  opacity: 0;
  transform: perspective(1400px) translateX(-52px) rotateY(10deg) scale(0.97);
}

.detail-3d-prev-enter-from {
  opacity: 0;
  transform: perspective(1400px) translateX(-52px) rotateY(10deg) scale(0.97);
}

.detail-3d-prev-leave-to {
  opacity: 0;
  transform: perspective(1400px) translateX(52px) rotateY(-10deg) scale(0.97);
}

@media (prefers-reduced-motion: reduce) {
  .detail-nav-title,
  .detail-3d-next-enter-active,
  .detail-3d-next-leave-active,
  .detail-3d-prev-enter-active,
  .detail-3d-prev-leave-active {
    transition: none;
    transform: none;
  }
}

.detail-feature {
  display: grid;
  gap: 1.75rem;
  padding: 1.75rem;
  border: 1px solid var(--ui-border);
  border-radius: 1.15rem;
  background-color: var(--ui-bg-elevated);

  @media (min-width: 1024px) {
    padding: 2.25rem;
  }
}

.detail-feature--with-image {
  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
    align-items: center;
    gap: 2.75rem;
  }
}

.detail-feature-shot {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid var(--ui-border);
  border-radius: 0.85rem;
  background-color: var(--ui-bg);
  cursor: zoom-in;
}

.detail-feature-zoom {
  position: absolute;
  right: 0.75rem;
  bottom: 0.75rem;
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 9999px;
  background-color: rgb(15 23 21 / 0.75);
  color: #fffdf9;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.detail-feature-shot:hover .detail-feature-zoom {
  opacity: 1;
}

.detail-lightbox {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background-color: rgb(10 15 14 / 0.88);
  backdrop-filter: blur(6px);
}

.detail-lightbox-close {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid rgb(255 255 255 / 0.2);
  border-radius: 9999px;
  background-color: rgb(15 23 21 / 0.75);
  color: #fffdf9;
  cursor: pointer;
}

.detail-lightbox-figure {
  max-width: min(92vw, 72rem);
  max-height: 88vh;
}

.detail-lightbox-img {
  max-width: 100%;
  max-height: 80vh;
  border-radius: 0.75rem;
  object-fit: contain;
}

.detail-lightbox-nav {
  position: absolute;
  top: 50%;
  translate: 0 -50%;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid rgb(255 255 255 / 0.22);
  border-radius: 9999px;
  background-color: rgb(15 23 21 / 0.75);
  color: #fffdf9;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.detail-lightbox-nav:hover {
  border-color: var(--accent-primary);
  background-color: var(--accent-primary);
}

.detail-lightbox-nav--prev {
  left: 1.25rem;
}

.detail-lightbox-nav--next {
  right: 1.25rem;
}

/* Slider médias en haut de la page projet */
.detail-slider-stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: clamp(17rem, 48vw, 33rem);
  overflow: hidden;
  border: 1px solid var(--ui-border);
  border-radius: 1.25rem;
  background-color: #0f1715;
}

.detail-slider-blur {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(26px) saturate(1.15);
  transform: scale(1.16);
  opacity: 0.48;
  pointer-events: none;
}

.detail-slider-clickable {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 1rem;
  cursor: zoom-in;
}

.detail-slider-img {
  max-width: 100%;
  max-height: 100%;
  border-radius: 0.5rem;
  object-fit: contain;
  box-shadow: 0 18px 40px rgb(0 0 0 / 0.35);
  transition: transform 0.45s var(--ease-out-expo);
}

.detail-slider-clickable:hover .detail-slider-img {
  transform: scale(1.015);
}

.detail-slider-zoom {
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid rgb(255 253 249 / 0.25);
  border-radius: 9999px;
  background-color: rgb(15 23 21 / 0.72);
  color: #fffdf9;
  backdrop-filter: blur(6px);
  transition: background-color 0.2s ease;
}

.detail-slider-clickable:hover .detail-slider-zoom {
  background-color: var(--accent-primary);
}

.detail-slider-nav {
  position: absolute;
  top: 50%;
  z-index: 3;
  translate: 0 -50%;
  display: grid;
  place-items: center;
  width: 2.6rem;
  height: 2.6rem;
  border: 1px solid rgb(255 253 249 / 0.25);
  border-radius: 9999px;
  background-color: rgb(15 23 21 / 0.72);
  color: #fffdf9;
  backdrop-filter: blur(6px);
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.detail-slider-nav:hover {
  border-color: var(--accent-primary);
  background-color: var(--accent-primary);
}

.detail-slider-nav--prev {
  left: 1rem;
}

.detail-slider-nav--next {
  right: 1rem;
}

.detail-slider-counter {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  z-index: 3;
  padding: 0.3rem 0.75rem;
  border: 1px solid rgb(255 253 249 / 0.2);
  border-radius: 9999px;
  background-color: rgb(15 23 21 / 0.72);
  backdrop-filter: blur(6px);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: #fffdf9;
}

.detail-slider-thumb {
  width: 5.25rem;
  height: 3.5rem;
  flex-shrink: 0;
  overflow: hidden;
  border: 2px solid transparent;
  border-radius: 0.55rem;
  opacity: 0.58;
  cursor: pointer;
  transition: opacity 0.2s ease, border-color 0.2s ease;
}

.detail-slider-thumb:hover {
  opacity: 0.9;
}

.detail-slider-thumb.is-active {
  border-color: var(--accent-primary);
  opacity: 1;
}
</style>
