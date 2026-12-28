<script setup lang="ts">
import { formatBlogDate, getBlogExcerpt, useBlogsStore } from '~/stores/blogs'

const { currentMeta, locale, t } = useI18n()
const { tr, translateTexts } = useAutoTranslate()
const blogsStore = useBlogsStore()

useSeoMeta({
  title: () => t.value.blogPage.seoTitle,
  description: () => t.value.blogPage.seoDesc
})

const activeCategory = ref<string>('Tous')
const query = ref('')
const currentPage = ref(1)
const pageSize = 6
const listTopRef = ref<HTMLElement>()

onMounted(() => {
  blogsStore.fetchBlogs()
})

watch([activeCategory, query], () => {
  currentPage.value = 1
})

const allPosts = computed(() => blogsStore.items)

const categories = computed(() => {
  const unique = new Set<string>()
  for (const post of allPosts.value) {
    if (post.categorie?.trim()) {
      unique.add(post.categorie.trim())
    }
  }
  return ['Tous', ...Array.from(unique)]
})

const filteredPosts = computed(() => {
  const q = query.value.trim().toLowerCase()
  return allPosts.value.filter((post) => {
    const matchCategory = activeCategory.value === 'Tous' || post.categorie?.trim() === activeCategory.value
    const excerpt = getBlogExcerpt(post, 300).toLowerCase()
    const matchQuery = !q
      || post.titre.toLowerCase().includes(q)
      || excerpt.includes(q)
      || (post.categorie?.toLowerCase().includes(q) ?? false)
    return matchCategory && matchQuery
  })
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredPosts.value.length / pageSize)))

const paginatedPosts = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredPosts.value.slice(start, start + pageSize)
})

watch([paginatedPosts, locale], ([list]) => {
  if (!list.length || locale.value === 'fr') return
  translateTexts(list.flatMap(p => [p.titre, getBlogExcerpt(p, 160)]))
}, { immediate: true })

const pageNumbers = computed(() =>
  Array.from({ length: totalPages.value }, (_, i) => i + 1)
)

function goToPage(page: number) {
  if (page < 1 || page > totalPages.value || page === currentPage.value) return
  currentPage.value = page
  if (import.meta.client) {
    listTopRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function categoryLabel(category: string) {
  if (category === 'Tous') return t.value.blogPage.all
  const known = t.value.blogPage.categories as Record<string, string>
  return known[category] ?? category
}

function countFor(category: string) {
  if (category === 'Tous') return allPosts.value.length
  return allPosts.value.filter(post => post.categorie?.trim() === category).length
}

function resetFilters() {
  activeCategory.value = 'Tous'
  query.value = ''
}
</script>

<template>
  <div class="blog-page">
    <!-- En-tête -->
    <section class="blog-hero">
      <div
        class="blog-pattern"
        aria-hidden="true"
      />
      <UContainer class="relative">
        <p class="section-eyebrow fade-up">
          <span class="section-index">01</span>
          {{ t.blogPage.eyebrow }}
        </p>

        <h1 class="blog-page-title mt-5">
          <span class="mask-line">
            <span style="--delay: 0.1s">{{ t.blogPage.titleLine1 }}</span>
          </span>
          <span class="mask-line">
            <span
              class="blog-title-accent"
              style="--delay: 0.2s"
            >{{ t.blogPage.titleLine2 }}</span>
          </span>
        </h1>

        <p
          class="fade-up mt-6 max-w-2xl text-base/relaxed text-muted sm:text-lg/relaxed"
          style="--delay: 0.34s"
        >
          {{ t.blogPage.intro }}
        </p>

        <!-- Recherche et filtres -->
        <div
          v-if="allPosts.length > 0"
          class="fade-up mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
          style="--delay: 0.44s"
        >
          <div
            class="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filtrer les articles par catégorie"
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

          <div class="blog-search-wrap">
            <UIcon
              name="i-lucide-search"
              class="blog-search-icon size-4"
            />
            <input
              v-model="query"
              type="search"
              :placeholder="t.blogPage.searchPlaceholder"
              :aria-label="t.blogPage.searchPlaceholder"
              class="blog-search-input"
            >
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Liste des articles -->
    <section
      ref="listTopRef"
      class="border-t border-default py-16"
    >
      <UContainer>
        <div
          v-if="blogsStore.loading && allPosts.length === 0"
          class="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <div
            v-for="n in 3"
            :key="n"
            class="h-72 animate-pulse rounded-xl border border-default bg-elevated"
          />
        </div>

        <BlogEmptyState
          v-else-if="filteredPosts.length === 0"
          :show-reset="activeCategory !== 'Tous' || query.trim().length > 0"
          @reset="resetFilters"
        />

        <div
          v-else
          class="space-y-12"
        >
          <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <article
              v-for="post in paginatedPosts"
              :key="post.id"
            >
              <NuxtLink
                :to="`/blog/${post.id}`"
                class="blog-list-card group"
              >
                <div
                  v-if="post.couverture_url"
                  class="blog-list-cover"
                >
                  <img
                    :src="post.couverture_url"
                    :alt="post.titre"
                    class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  >
                </div>

                <div class="flex flex-1 flex-col p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-dimmed">
                    <span
                      v-if="post.categorie"
                      class="blog-list-cat"
                    >
                      {{ categoryLabel(post.categorie) }}
                    </span>
                    <span>
                      {{ formatBlogDate(post.created_at, currentMeta.intl) }}
                      <template v-if="post.temps_lecture"> · {{ post.temps_lecture }}</template>
                    </span>
                  </div>

                  <h2 class="blog-list-title mt-4 text-lg/snug font-semibold tracking-tight text-highlighted">
                    {{ tr(post.titre) }}
                  </h2>

                  <p
                    v-if="getBlogExcerpt(post, 160)"
                    class="mt-3 flex-1 text-sm/relaxed text-muted"
                  >
                    {{ tr(getBlogExcerpt(post, 160)) }}
                  </p>

                  <span class="blog-list-read mt-6 inline-flex items-center gap-2 text-xs font-medium">
                    {{ t.homeBlog.readMore }}
                    <UIcon
                      name="i-lucide-arrow-right"
                      class="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </NuxtLink>
            </article>
          </div>

          <!-- Pagination -->
          <nav
            v-if="totalPages > 1"
            class="blog-pagination"
            aria-label="Pagination des articles"
          >
            <button
              type="button"
              class="blog-page-btn"
              :disabled="currentPage === 1"
              @click="goToPage(currentPage - 1)"
            >
              <UIcon
                name="i-lucide-arrow-left"
                class="size-3.5"
              />
              <span>{{ t.blogPage.prevPost }}</span>
            </button>

            <div class="flex items-center gap-1.5">
              <button
                v-for="page in pageNumbers"
                :key="page"
                type="button"
                class="blog-page-num"
                :class="{ 'is-active': page === currentPage }"
                :aria-current="page === currentPage ? 'page' : undefined"
                @click="goToPage(page)"
              >
                {{ page < 10 ? `0${page}` : page }}
              </button>
            </div>

            <button
              type="button"
              class="blog-page-btn"
              :disabled="currentPage === totalPages"
              @click="goToPage(currentPage + 1)"
            >
              <span>{{ t.blogPage.nextPost }}</span>
              <UIcon
                name="i-lucide-arrow-right"
                class="size-3.5"
              />
            </button>
          </nav>
        </div>
      </UContainer>
    </section>

    <HomeCta />
  </div>
</template>

<style scoped>
.blog-hero {
  position: relative;
  overflow: hidden;
  padding-top: 7.5rem;
  padding-bottom: 3.5rem;
}

.blog-pattern {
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

.blog-page-title {
  font-size: clamp(2.25rem, 5vw, 3.75rem);
  font-weight: 600;
  line-height: 1.06;
  letter-spacing: -0.035em;
  color: var(--ui-text-highlighted);
}

.blog-title-accent {
  color: var(--accent-primary);
}

.filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.9rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--ui-text-muted);
  cursor: pointer;
  transition: all 0.25s ease;
}

.filter-pill:hover {
  border-color: var(--accent-primary);
  color: var(--ui-text-highlighted);
}

.filter-pill.is-active {
  border-color: var(--accent-secondary-deep);
  background-color: var(--accent-secondary-deep);
  color: #fffdf9;
}

.filter-count {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  opacity: 0.7;
}

.blog-search-wrap {
  position: relative;
  width: 100%;

  @media (min-width: 1024px) {
    width: 18rem;
  }
}

.blog-search-icon {
  position: absolute;
  top: 50%;
  left: 0.9rem;
  translate: 0 -50%;
  color: var(--ui-text-dimmed);
  pointer-events: none;
}

.blog-search-input {
  width: 100%;
  padding: 0.55rem 0.95rem 0.55rem 2.45rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
  font-size: 0.85rem;
  color: var(--ui-text-highlighted);
  outline: none;
  transition: border-color 0.2s ease;
}

.blog-search-input:focus {
  border-color: var(--accent-primary);
}

.blog-list-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--ui-border);
  border-radius: 0.9rem;
  background-color: var(--ui-bg-elevated);
  transition:
    border-color 0.3s ease,
    transform 0.35s var(--ease-out-expo);
}

.blog-list-card:hover {
  border-color: color-mix(in oklab, var(--accent-primary) 55%, var(--ui-border));
  transform: translateY(-4px);
}

.blog-list-cover {
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-bottom: 1px solid var(--ui-border);
  background-color: var(--accent-secondary-soft);
}

.blog-list-cat {
  padding: 0.2rem 0.55rem;
  border-radius: 0.25rem;
  background-color: var(--accent-secondary-soft);
  color: var(--accent-secondary);
  font-weight: 500;
}

.blog-list-title {
  transition: color 0.25s ease;
}

.blog-list-card:hover .blog-list-title {
  color: var(--accent-primary);
}

.blog-list-read {
  color: var(--accent-primary);
}

.blog-pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-top: 1px solid var(--ui-border);
  padding-top: 2rem;
}

.blog-page-btn {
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
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    opacity 0.2s ease;
}

.blog-page-btn:hover:not(:disabled) {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.blog-page-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.blog-page-num {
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

.blog-page-num:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.blog-page-num.is-active {
  border-color: var(--accent-secondary-deep);
  background-color: var(--accent-secondary-deep);
  color: #fffdf9;
}
</style>
