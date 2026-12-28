<script setup lang="ts">
import { formatBlogDate, getBlogExcerpt, useBlogsStore } from '~/stores/blogs'

const { currentMeta, locale, t } = useI18n()
const { tr, translateTexts } = useAutoTranslate()
const blogsStore = useBlogsStore()

const latestPosts = computed(() => blogsStore.latestBlogs)

watch([latestPosts, locale], ([list]) => {
  if (!list.length || locale.value === 'fr') return
  translateTexts(list.flatMap(p => [p.titre, getBlogExcerpt(p, 145)]))
}, { immediate: true })
const sectionRef = ref<HTMLElement>()
useScrollReveal(sectionRef)

onMounted(() => {
  blogsStore.fetchBlogs()
})

function categoryLabel(category?: string | null) {
  if (!category) return ''
  const known = t.value.blogPage.categories as Record<string, string>
  return known[category] ?? category
}
</script>

<template>
  <section
    ref="sectionRef"
    class="home-section section-tinted border-t border-default"
  >
    <UContainer>
      <div
        class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        data-reveal
      >
        <div>
          <p class="section-eyebrow">
            <span class="section-index">04</span>
            {{ t.homeBlog.eyebrow }}
          </p>
          <h2 class="section-title mt-4">
            {{ t.homeBlog.title }}
          </h2>
        </div>

        <NuxtLink
          v-if="latestPosts.length > 0"
          to="/blog"
          class="section-link group"
        >
          <span>{{ t.homeBlog.link }}</span>
          <UIcon
            name="i-lucide-arrow-right"
            class="size-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </NuxtLink>
      </div>

      <!-- Chargement -->
      <div
        v-if="blogsStore.loading && !blogsStore.loaded"
        class="mt-12 grid gap-6 md:grid-cols-3"
      >
        <div
          v-for="n in 3"
          :key="n"
          class="h-64 animate-pulse rounded-xl border border-default bg-elevated"
        />
      </div>

      <!-- Articles -->
      <div
        v-else-if="latestPosts.length > 0"
        class="mt-12 grid gap-6 md:grid-cols-3"
      >
        <article
          v-for="(post, i) in latestPosts"
          :key="post.id"
          data-reveal
          :style="{ '--rd': `${0.07 * i}s` }"
        >
          <NuxtLink
            :to="`/blog/${post.id}`"
            class="blog-card group"
          >
            <div
              v-if="post.couverture_url"
              class="blog-cover"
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
                  class="blog-category"
                >
                  {{ categoryLabel(post.categorie) }}
                </span>
                <span>
                  {{ formatBlogDate(post.created_at, currentMeta.intl) }}
                  <template v-if="post.temps_lecture"> · {{ post.temps_lecture }}</template>
                </span>
              </div>

              <h3 class="blog-title mt-5 text-lg/snug font-semibold tracking-tight text-highlighted">
                {{ tr(post.titre) }}
              </h3>

              <p
                v-if="getBlogExcerpt(post, 145)"
                class="mt-3 flex-1 text-sm/relaxed text-muted"
              >
                {{ tr(getBlogExcerpt(post, 145)) }}
              </p>

              <span class="blog-read mt-6 inline-flex items-center gap-2 text-xs font-medium">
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

      <!-- État vide -->
      <BlogEmptyState
        v-else
        class="mt-12"
      />
    </UContainer>
  </section>
</template>

<style scoped>
.blog-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--ui-border);
  border-radius: 0.85rem;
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

.blog-cover {
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-bottom: 1px solid var(--ui-border);
  background-color: var(--accent-secondary-soft);
}

.blog-category {
  padding: 0.2rem 0.55rem;
  border-radius: 0.25rem;
  background-color: var(--accent-secondary-soft);
  color: var(--accent-secondary);
  font-weight: 500;
}

.blog-title {
  transition: color 0.25s ease;
}

.blog-read {
  color: var(--accent-primary);
}

.blog-card:hover {
  border-color: color-mix(in oklab, var(--accent-primary) 55%, var(--ui-border));
  box-shadow: 0 14px 32px -18px color-mix(in oklab, var(--accent-secondary) 35%, transparent);

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-5px);
  }
}

.blog-card:hover .blog-title {
  color: var(--accent-primary);
}
</style>
