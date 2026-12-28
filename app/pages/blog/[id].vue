<script setup lang="ts">
import { formatBlogDate, getBlogExcerpt, useBlogsStore } from '~/stores/blogs'

const route = useRoute()
const { currentMeta, locale, t } = useI18n()
const { tr, translateTexts } = useAutoTranslate()
const blogsStore = useBlogsStore()

const postId = computed(() => {
  const raw = route.params.id
  return Array.isArray(raw) ? raw[0] ?? '' : raw ?? ''
})

const loading = ref(true)
const navDirection = ref<'next' | 'prev'>('next')

function navigatePost(direction: 'next' | 'prev') {
  navDirection.value = direction
}

async function loadPost() {
  loading.value = true
  await Promise.all([
    blogsStore.fetchBlogs(),
    postId.value ? blogsStore.fetchBlogById(postId.value) : Promise.resolve(null)
  ])
  loading.value = false
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

onMounted(loadPost)
watch(postId, loadPost)

const post = computed(() => blogsStore.current)

const currentIndex = computed(() =>
  post.value ? blogsStore.items.findIndex(p => p.id === post.value!.id) : -1
)

const prevPost = computed(() =>
  currentIndex.value > 0 ? blogsStore.items[currentIndex.value - 1] : undefined
)

const nextPost = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < blogsStore.items.length - 1
    ? blogsStore.items[currentIndex.value + 1]
    : undefined
)

const documents = computed(() =>
  (post.value?.fichiers || []).filter(f => f.type === 'document' && f.url)
)

const videos = computed(() =>
  (post.value?.fichiers || []).filter(f => f.type === 'video' && (f.embed_url || f.url))
)

watch([post, prevPost, nextPost, locale], ([current, prev, next]) => {
  if (!current || locale.value === 'fr') return
  const docTitles = (current.fichiers || []).map(f => f.titre)
  translateTexts([
    current.titre,
    current.resume,
    current.contenu,
    prev?.titre,
    next?.titre,
    ...docTitles
  ])
}, { immediate: true })

function categoryLabel(category?: string | null) {
  if (!category) return ''
  const known = t.value.blogPage.categories as Record<string, string>
  return known[category] ?? category
}

useSeoMeta({
  title: () => post.value?.titre ?? t.value.blogPage.notFoundEyebrow,
  description: () => (post.value ? getBlogExcerpt(post.value) : t.value.blogPage.notFoundText)
})
</script>

<template>
  <div
    v-if="loading"
    class="pt-32 pb-20"
  >
    <UContainer class="max-w-4xl space-y-6">
      <div class="h-5 w-28 animate-pulse rounded bg-elevated" />
      <div class="h-12 w-3/4 animate-pulse rounded bg-elevated" />
      <div class="h-64 w-full animate-pulse rounded-2xl bg-elevated" />
    </UContainer>
  </div>

  <Transition
    v-else-if="post"
    :name="navDirection === 'next' ? 'post-3d-next' : 'post-3d-prev'"
    mode="out-in"
  >
    <article
      :key="post.id"
      class="post-detail"
    >
      <header class="detail-hero">
        <div
          class="detail-pattern"
          aria-hidden="true"
        />
        <UContainer class="relative max-w-4xl">
          <NuxtLink
            to="/blog"
            class="detail-back group fade-up"
          >
            <UIcon
              name="i-lucide-arrow-left"
              class="size-4 transition-transform duration-300 group-hover:-translate-x-1"
            />
            <span>{{ t.blogPage.backToBlog }}</span>
          </NuxtLink>

          <div
            class="fade-up mt-8 flex flex-wrap items-center gap-3 font-mono text-xs"
            style="--delay: 0.08s"
          >
            <span
              v-if="post.categorie"
              class="post-cat"
            >
              {{ categoryLabel(post.categorie) }}
            </span>
            <span class="text-dimmed">{{ formatBlogDate(post.created_at, currentMeta.intl) }}</span>
            <template v-if="post.temps_lecture">
              <span class="text-dimmed">·</span>
              <span class="text-muted">{{ post.temps_lecture }} {{ t.blogPage.readSuffix }}</span>
            </template>
          </div>

          <h1 class="detail-title mt-5 max-w-3xl">
            <span class="mask-line">
              <span style="--delay: 0.14s">{{ tr(post.titre) }}</span>
            </span>
          </h1>

          <p
            v-if="post.resume"
            class="fade-up mt-5 max-w-2xl text-base/relaxed text-muted sm:text-lg/relaxed"
            style="--delay: 0.28s"
          >
            {{ tr(post.resume) }}
          </p>
        </UContainer>
      </header>

      <section class="border-t border-default py-14">
        <UContainer class="max-w-4xl space-y-12">
          <!-- Image de couverture -->
          <div
            v-if="post.couverture_url"
            class="overflow-hidden rounded-2xl border border-default bg-elevated"
          >
            <img
              :src="post.couverture_url"
              :alt="post.titre"
              class="max-h-[30rem] w-full object-cover"
            >
          </div>

          <!-- Contenu riche Quill -->
          <div
            class="post-rich"
            v-html="tr(post.contenu)"
          />

          <!-- Documents joints -->
          <div
            v-if="documents.length > 0"
            class="border-t border-default pt-10"
          >
            <p class="font-mono text-xs tracking-wider text-dimmed uppercase">
              Documents joints
            </p>
            <div class="mt-4 grid gap-3 sm:grid-cols-2">
              <a
                v-for="doc in documents"
                :key="doc.id"
                :href="doc.url || '#'"
                target="_blank"
                rel="noopener"
                class="post-doc-link group"
              >
                <span class="post-doc-ext">{{ (doc.extension || 'DOC').toUpperCase() }}</span>
                <span class="min-w-0 flex-1">
                  <span class="block truncate text-sm font-medium text-highlighted group-hover:text-primary">
                    {{ doc.titre || 'Document' }}
                  </span>
                  <span
                    v-if="doc.taille_formatee"
                    class="block font-mono text-[11px] text-dimmed"
                  >
                    {{ doc.taille_formatee }}
                  </span>
                </span>
                <UIcon
                  name="i-lucide-download"
                  class="size-4 shrink-0 text-muted"
                />
              </a>
            </div>
          </div>

          <!-- Vidéos associées -->
          <div
            v-if="videos.length > 0"
            class="space-y-6 border-t border-default pt-10"
          >
            <p class="font-mono text-xs tracking-wider text-dimmed uppercase">
              Vidéos
            </p>
            <div
              v-for="vid in videos"
              :key="vid.id"
              class="space-y-2"
            >
              <p
                v-if="vid.titre"
                class="text-sm font-medium text-highlighted"
              >
                {{ vid.titre }}
              </p>
              <iframe
                v-if="vid.source === 'externe' && vid.embed_url"
                :src="vid.embed_url"
                :title="vid.titre || 'Vidéo'"
                class="aspect-video w-full rounded-xl border border-default"
                allowfullscreen
              />
              <video
                v-else-if="vid.url"
                :src="vid.url"
                controls
                class="w-full rounded-xl border border-default"
              />
            </div>
          </div>

          <!-- Galerie secondaire -->
          <div
            v-if="post.galerie_urls?.length"
            class="border-t border-default pt-10"
          >
            <div class="grid gap-4 sm:grid-cols-2">
              <img
                v-for="(imgUrl, idx) in post.galerie_urls"
                :key="imgUrl"
                :src="imgUrl"
                :alt="`${post.titre} - image ${idx + 1}`"
                class="h-60 w-full rounded-xl border border-default object-cover"
              >
            </div>
          </div>

          <!-- Navigation précédent / suivant (simple + transition 3D) -->
          <nav
            v-if="prevPost || nextPost"
            class="post-nav-bar"
            aria-label="Autres articles"
          >
            <NuxtLink
              v-if="prevPost"
              :to="`/blog/${prevPost.id}`"
              class="post-nav-item post-nav-item--prev group"
              @click="navigatePost('prev')"
            >
              <span class="post-nav-label">
                <UIcon
                  name="i-lucide-arrow-left"
                  class="size-3.5 transition-transform duration-300 group-hover:-translate-x-1"
                />
                <span>{{ t.blogPage.prevPost }}</span>
              </span>
              <span class="post-nav-title">
                {{ tr(prevPost.titre) }}
              </span>
            </NuxtLink>
            <div v-else />

            <NuxtLink
              v-if="nextPost"
              :to="`/blog/${nextPost.id}`"
              class="post-nav-item post-nav-item--next group"
              @click="navigatePost('next')"
            >
              <span class="post-nav-label sm:justify-end">
                <span>{{ t.blogPage.nextPost }}</span>
                <UIcon
                  name="i-lucide-arrow-right"
                  class="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
              <span class="post-nav-title sm:text-right">
                {{ tr(nextPost.titre) }}
              </span>
            </NuxtLink>
          </nav>
        </UContainer>
      </section>

      <HomeCta />
    </article>
  </Transition>

  <section
    v-else
    class="flex min-h-[70svh] items-center pt-28 pb-16"
  >
    <UContainer class="max-w-xl">
      <p class="section-eyebrow">
        <span class="section-index">404</span>
        {{ t.blogPage.notFoundEyebrow }}
      </p>
      <h1 class="mt-4 text-3xl font-semibold tracking-tight text-highlighted">
        {{ t.blogPage.notFoundTitle }}
      </h1>
      <p class="mt-4 text-base text-muted">
        {{ t.blogPage.notFoundText }}
      </p>
      <div class="mt-8">
        <NuxtLink
          to="/blog"
          class="post-back-btn"
        >
          <UIcon
            name="i-lucide-arrow-left"
            class="size-4"
          />
          <span>{{ t.blogPage.notFoundBack }}</span>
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
  padding-bottom: 3rem;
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

.post-cat {
  padding: 0.2rem 0.6rem;
  border-radius: 0.25rem;
  background-color: var(--accent-secondary-soft);
  color: var(--accent-secondary);
  font-weight: 500;
}

.detail-title {
  font-size: clamp(2rem, 4.5vw, 3.25rem);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: var(--ui-text-highlighted);
}

.post-rich {
  font-size: 1rem;
  line-height: 1.8;
  color: var(--ui-text-muted);
}

.post-rich :deep(h1),
.post-rich :deep(h2),
.post-rich :deep(h3),
.post-rich :deep(h4) {
  margin-top: 1.75rem;
  margin-bottom: 0.65rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ui-text-highlighted);
}

.post-rich :deep(h2) {
  font-size: 1.5rem;
}

.post-rich :deep(h3) {
  font-size: 1.2rem;
}

.post-rich :deep(p + p) {
  margin-top: 1rem;
}

.post-rich :deep(ul),
.post-rich :deep(ol) {
  margin-top: 0.85rem;
  padding-left: 1.35rem;
}

.post-rich :deep(ul) {
  list-style-type: disc;
}

.post-rich :deep(ol) {
  list-style-type: decimal;
}

.post-rich :deep(li + li) {
  margin-top: 0.4rem;
}

.post-rich :deep(a) {
  color: var(--accent-primary);
  text-decoration: underline;
}

.post-rich :deep(blockquote) {
  margin-block: 1.25rem;
  padding: 0.9rem 1.25rem;
  border-left: 3px solid var(--accent-primary);
  background-color: var(--ui-bg-elevated);
  font-style: italic;
}

.post-rich :deep(pre) {
  margin-block: 1.25rem;
  padding: 1.1rem 1.25rem;
  border-radius: 0.75rem;
  background-color: #0f1715;
  color: #f6f2ea;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  overflow-x: auto;
}

.post-rich :deep(table) {
  width: 100%;
  margin-block: 1.25rem;
  border-collapse: collapse;
}

.post-rich :deep(td),
.post-rich :deep(th) {
  border: 1px solid var(--ui-border);
  padding: 0.55rem 0.75rem;
  text-align: left;
}

.post-rich :deep(img) {
  margin-block: 1.25rem;
  max-width: 100%;
  border-radius: 0.75rem;
}

.post-doc-link {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.9rem 1rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.85rem;
  background-color: var(--ui-bg-elevated);
  transition: border-color 0.2s ease;
}

.post-doc-link:hover {
  border-color: var(--accent-primary);
}

.post-doc-ext {
  padding: 0.25rem 0.5rem;
  border-radius: 0.375rem;
  background-color: var(--accent-primary-soft);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--accent-primary);
}

.post-nav-bar {
  display: grid;
  border-top: 1px solid var(--ui-border);
  border-bottom: 1px solid var(--ui-border);

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.post-nav-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.75rem 1.25rem;
  transition: background-color 0.25s ease;
}

.post-nav-item:hover {
  background-color: var(--accent-primary-soft);
}

.post-nav-item--prev {
  border-bottom: 1px solid var(--ui-border);
}

@media (min-width: 640px) {
  .post-nav-item--prev {
    border-right: 1px solid var(--ui-border);
    border-bottom: 0;
  }
}

.post-nav-label {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ui-text-dimmed);
}

.post-nav-item:hover .post-nav-label {
  color: var(--accent-primary);
}

.post-nav-title {
  font-size: 1.1rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--ui-text-highlighted);
  transition: transform 0.35s var(--ease-out-expo);
}

.post-nav-item--prev:hover .post-nav-title {
  transform: translateX(-4px);
}

.post-nav-item--next:hover .post-nav-title {
  transform: translateX(4px);
}

.post-back-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.4rem;
  border-radius: 9999px;
  background-color: var(--accent-secondary-deep);
  font-size: 0.875rem;
  font-weight: 500;
  color: #fffdf9;
}

.post-3d-next-enter-active,
.post-3d-next-leave-active,
.post-3d-prev-enter-active,
.post-3d-prev-leave-active {
  transition:
    transform 0.55s var(--ease-out-expo),
    opacity 0.45s ease;
  transform-origin: center top;
}

.post-3d-next-enter-from {
  opacity: 0;
  transform: perspective(1400px) translateX(52px) rotateY(-10deg) scale(0.97);
}

.post-3d-next-leave-to {
  opacity: 0;
  transform: perspective(1400px) translateX(-52px) rotateY(10deg) scale(0.97);
}

.post-3d-prev-enter-from {
  opacity: 0;
  transform: perspective(1400px) translateX(-52px) rotateY(10deg) scale(0.97);
}

.post-3d-prev-leave-to {
  opacity: 0;
  transform: perspective(1400px) translateX(52px) rotateY(-10deg) scale(0.97);
}

@media (prefers-reduced-motion: reduce) {
  .post-nav-title,
  .post-3d-next-enter-active,
  .post-3d-next-leave-active,
  .post-3d-prev-enter-active,
  .post-3d-prev-leave-active {
    transition: none;
    transform: none;
  }
}
</style>
