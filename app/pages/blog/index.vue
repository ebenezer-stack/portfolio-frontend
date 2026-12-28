<script setup lang="ts">
import { blogPosts, type BlogCategory } from '~/data/blog'
import { localizePost } from '~/data/content-i18n'

const { locale, t } = useI18n()

useSeoMeta({
  title: () => t.value.blogPage.seoTitle,
  description: () => t.value.blogPage.seoDesc
})

type FilterOption = 'Tous' | BlogCategory

const categories: FilterOption[] = ['Tous', 'Full-Stack', 'Mobile', 'Base de données', 'Front-end']
const activeCategory = ref<FilterOption>('Tous')
const query = ref('')

const localizedPosts = computed(() =>
  blogPosts.map(post => localizePost(post, locale.value))
)

const filteredPosts = computed(() => {
  const q = query.value.trim().toLowerCase()
  return localizedPosts.value.filter((post) => {
    const matchCategory = activeCategory.value === 'Tous' || post.category === activeCategory.value
    const matchQuery = !q
      || post.title.toLowerCase().includes(q)
      || post.excerpt.toLowerCase().includes(q)
      || post.tags.some(tag => tag.toLowerCase().includes(q))
    return matchCategory && matchQuery
  })
})

function categoryLabel(category: FilterOption) {
  if (category === 'Tous') return t.value.blogPage.all
  return t.value.blogPage.categories[category]
}

function countFor(category: FilterOption) {
  if (category === 'Tous') return blogPosts.length
  return blogPosts.filter(post => post.category === category).length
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
    <section class="border-t border-default py-16">
      <UContainer>
        <div
          v-if="!filteredPosts.length"
          class="rounded-xl border border-default bg-elevated p-10 text-center"
        >
          <p class="text-base font-medium text-highlighted">
            {{ t.blogPage.emptyTitle }}
          </p>
          <button
            type="button"
            class="mt-4 text-sm font-medium text-primary underline underline-offset-4"
            @click="activeCategory = 'Tous'; query = ''"
          >
            {{ t.blogPage.resetFilters }}
          </button>
        </div>

        <TransitionGroup
          v-else
          name="projects-grid"
          tag="div"
          class="grid gap-6 md:grid-cols-2"
        >
          <article
            v-for="post in filteredPosts"
            :key="post.id"
            class="post-card"
          >
            <NuxtLink
              :to="`/blog/${post.id}`"
              class="post-card-link group"
            >
              <div class="flex items-center justify-between gap-3 font-mono text-xs">
                <span class="post-cat">{{ t.blogPage.categories[post.category] }}</span>
                <span class="text-dimmed">{{ post.date }} · {{ post.readTime }}</span>
              </div>

              <h2 class="post-card-title mt-5 text-xl/snug font-semibold tracking-tight text-highlighted">
                {{ post.title }}
              </h2>

              <p class="mt-3 flex-1 text-sm/relaxed text-muted">
                {{ post.excerpt }}
              </p>

              <ul class="mt-5 flex flex-wrap gap-2">
                <li
                  v-for="tag in post.tags"
                  :key="tag"
                  class="rounded border border-default bg-default px-2.5 py-0.5 font-mono text-xs text-muted"
                >
                  {{ tag }}
                </li>
              </ul>

              <div class="mt-6 flex items-center justify-between border-t border-default pt-4">
                <span class="post-read-link">
                  {{ t.blogPage.readArticle }}
                  <UIcon
                    name="i-lucide-arrow-right"
                    class="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
                <span class="font-mono text-[11px] text-dimmed">
                  {{ post.id.slice(0, 8) }}
                </span>
              </div>
            </NuxtLink>
          </article>
        </TransitionGroup>
      </UContainer>
    </section>

    <HomeCta />
  </div>
</template>

<style scoped>
.blog-hero {
  position: relative;
  padding-top: 8.5rem;
  padding-bottom: 4rem;
  overflow: clip;
  isolation: isolate;
}

.blog-pattern {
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

.blog-page-title {
  font-size: clamp(2.1rem, 4.2vw, 3.5rem);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.035em;
  color: var(--ui-text-highlighted);
}

.blog-title-accent {
  color: var(--accent-secondary);
}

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

/* Champ recherche */
.blog-search-wrap {
  position: relative;
  width: 100%;

  @media (min-width: 1024px) {
    width: 19rem;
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
  padding: 0.6rem 1rem 0.6rem 2.5rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
  font-size: 0.875rem;
  color: var(--ui-text-highlighted);
  outline: none;
  transition: border-color 0.2s ease;
}

.blog-search-input::placeholder {
  color: var(--ui-text-dimmed);
}

.blog-search-input:focus {
  border-color: var(--accent-primary);
}

/* Cartes articles */
.post-card {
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

.post-card:hover {
  border-color: color-mix(in oklab, var(--accent-primary) 55%, var(--ui-border));
  box-shadow: 0 16px 34px -20px color-mix(in oklab, var(--accent-secondary) 35%, transparent);

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-5px);
  }
}

.post-card-link {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1.75rem;
}

.post-cat {
  padding: 0.2rem 0.6rem;
  border-radius: 0.25rem;
  background-color: var(--accent-secondary-soft);
  color: var(--accent-secondary);
  font-weight: 500;
}

.post-card-title {
  transition: color 0.25s ease;
}

.post-card:hover .post-card-title {
  color: var(--accent-primary);
}

.post-read-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--accent-primary);
}

.projects-grid-enter-active,
.projects-grid-leave-active {
  transition: opacity 0.3s ease;

  @media (prefers-reduced-motion: no-preference) {
    transition:
      opacity 0.35s ease,
      transform 0.45s var(--ease-out-expo);
  }
}

.projects-grid-enter-from,
.projects-grid-leave-to {
  opacity: 0;

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(14px) scale(0.98);
  }
}
</style>
