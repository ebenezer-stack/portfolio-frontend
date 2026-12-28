<script setup lang="ts">
import { blogPosts } from '~/data/blog'
import { localizePost } from '~/data/content-i18n'

const { locale, t } = useI18n()
const latestPosts = computed(() =>
  blogPosts.slice(0, 3).map(post => localizePost(post, locale.value))
)
const sectionRef = ref<HTMLElement>()
useScrollReveal(sectionRef)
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

      <div class="mt-12 grid gap-6 md:grid-cols-3">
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
            <div class="flex items-center justify-between font-mono text-xs text-dimmed">
              <span class="blog-category">{{ t.blogPage.categories[post.category] }}</span>
              <span>{{ post.date }} · {{ post.readTime }}</span>
            </div>

            <h3 class="blog-title mt-5 text-lg/snug font-semibold tracking-tight text-highlighted">
              {{ post.title }}
            </h3>

            <p class="mt-3 flex-1 text-sm/relaxed text-muted">
              {{ post.excerpt }}
            </p>

            <span class="blog-read mt-6 inline-flex items-center gap-2 text-xs font-medium">
              {{ t.homeBlog.readMore }}
              <UIcon
                name="i-lucide-arrow-right"
                class="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </NuxtLink>
        </article>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
.blog-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1.5rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.75rem;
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
