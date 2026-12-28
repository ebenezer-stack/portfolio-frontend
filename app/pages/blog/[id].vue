<script setup lang="ts">
import { blogPosts, getPostById } from '~/data/blog'
import { localizePost } from '~/data/content-i18n'
import { profile } from '~/data/profile'

const route = useRoute()
const { locale, t } = useI18n()

const post = computed(() => {
  const raw = route.params.id
  const id = Array.isArray(raw) ? raw[0] : raw
  const found = id ? getPostById(id) : undefined
  return found ? localizePost(found, locale.value) : undefined
})

const currentIndex = computed(() =>
  post.value ? blogPosts.findIndex(p => p.id === post.value!.id) : -1
)

const prevPost = computed(() => {
  const p = currentIndex.value > 0 ? blogPosts[currentIndex.value - 1] : undefined
  return p ? localizePost(p, locale.value) : undefined
})

const nextPost = computed(() => {
  const p = currentIndex.value >= 0 && currentIndex.value < blogPosts.length - 1
    ? blogPosts[currentIndex.value + 1]
    : undefined
  return p ? localizePost(p, locale.value) : undefined
})

useSeoMeta({
  title: () => post.value?.title ?? t.value.blogPage.notFoundEyebrow,
  description: () => post.value?.excerpt ?? t.value.blogPage.notFoundText
})
</script>

<template>
  <article
    v-if="post"
    class="post-detail"
  >
    <header class="detail-hero">
      <div
        class="detail-pattern"
        aria-hidden="true"
      />
      <UContainer class="relative max-w-5xl">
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
          <span class="post-cat">{{ t.blogPage.categories[post.category] }}</span>
          <span class="text-dimmed">{{ post.date }}</span>
          <span class="text-dimmed">·</span>
          <span class="text-muted">{{ post.readTime }} {{ t.blogPage.readSuffix }}</span>
        </div>

        <h1 class="detail-title mt-5 max-w-3xl">
          <span class="mask-line">
            <span style="--delay: 0.14s">{{ post.title }}</span>
          </span>
        </h1>

        <p
          class="fade-up mt-5 max-w-2xl text-base/relaxed text-muted sm:text-lg/relaxed"
          style="--delay: 0.28s"
        >
          {{ post.excerpt }}
        </p>

        <div
          class="fade-up mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-default pt-5"
          style="--delay: 0.36s"
        >
          <ul class="flex flex-wrap gap-2">
            <li
              v-for="tag in post.tags"
              :key="tag"
              class="rounded border border-default bg-elevated px-2.5 py-0.5 font-mono text-xs text-muted"
            >
              #{{ tag }}
            </li>
          </ul>
          <span class="font-mono text-xs text-dimmed">{{ post.id }}</span>
        </div>
      </UContainer>
    </header>

    <section class="border-t border-default py-14">
      <UContainer class="max-w-5xl">
        <div class="grid gap-12 lg:grid-cols-12">
          <!-- Sommaire sticky -->
          <aside class="lg:col-span-4">
            <div class="post-toc">
              <p class="font-mono text-xs tracking-wider text-dimmed uppercase">
                {{ t.blogPage.tocTitle }}
              </p>
              <nav
                class="mt-4 flex flex-col gap-2.5"
                aria-label="Sommaire de l'article"
              >
                <a
                  v-for="section in post.sections"
                  :key="section.id"
                  :href="`#${section.id}`"
                  class="post-toc-link"
                >
                  {{ section.heading }}
                </a>
              </nav>

              <div class="mt-8 border-t border-default pt-5">
                <p class="font-mono text-[11px] tracking-wider text-dimmed uppercase">
                  {{ t.blogPage.authorTitle }}
                </p>
                <p class="mt-1.5 text-sm font-semibold text-highlighted">
                  {{ profile.shortName }}
                </p>
                <p class="text-xs text-muted">
                  {{ t.profile.role }} · {{ profile.city }}
                </p>
              </div>
            </div>
          </aside>

          <!-- Contenu de l'article -->
          <div class="space-y-10 lg:col-span-8">
            <section
              v-for="section in post.sections"
              :id="section.id"
              :key="section.id"
              class="scroll-mt-24 space-y-4"
            >
              <h2 class="text-2xl font-semibold tracking-tight text-highlighted">
                {{ section.heading }}
              </h2>
              <p
                v-for="paragraph in section.paragraphs"
                :key="paragraph"
                class="text-base/relaxed text-muted"
              >
                {{ paragraph }}
              </p>

              <pre
                v-if="section.code"
                class="post-code"
              ><code>{{ section.code.snippet }}</code></pre>
            </section>

            <!-- Navigation précédent / suivant -->
            <nav
              class="grid gap-4 border-t border-default pt-10 sm:grid-cols-2"
              aria-label="Autres articles"
            >
              <NuxtLink
                v-if="prevPost"
                :to="`/blog/${prevPost.id}`"
                class="detail-nav-card group"
              >
                <span class="font-mono text-xs text-dimmed">{{ t.blogPage.prevPost }}</span>
                <span class="mt-2 flex items-center gap-2 font-semibold text-highlighted transition-colors group-hover:text-primary">
                  <UIcon
                    name="i-lucide-arrow-left"
                    class="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-x-1"
                  />
                  {{ prevPost.title }}
                </span>
              </NuxtLink>
              <div v-else />

              <NuxtLink
                v-if="nextPost"
                :to="`/blog/${nextPost.id}`"
                class="detail-nav-card group sm:text-right"
              >
                <span class="font-mono text-xs text-dimmed">{{ t.blogPage.nextPost }}</span>
                <span class="mt-2 flex items-center gap-2 font-semibold text-highlighted transition-colors group-hover:text-primary sm:justify-end">
                  {{ nextPost.title }}
                  <UIcon
                    name="i-lucide-arrow-right"
                    class="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </NuxtLink>
            </nav>
          </div>
        </div>
      </UContainer>
    </section>

    <HomeCta />
  </article>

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
          class="detail-btn-primary"
        >
          <UIcon
            name="i-lucide-arrow-left"
            class="size-4"
          />
          <span>{{ t.blogPage.backToBlog }}</span>
        </NuxtLink>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
.detail-hero {
  position: relative;
  padding-top: 8rem;
  padding-bottom: 3rem;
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

.post-cat {
  padding: 0.25rem 0.65rem;
  border-radius: 0.25rem;
  background-color: var(--accent-secondary-soft);
  color: var(--accent-secondary);
  font-weight: 600;
}

.detail-title {
  font-size: clamp(1.9rem, 3.8vw, 3.1rem);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.03em;
  color: var(--ui-text-highlighted);
}

.post-toc {
  position: sticky;
  top: 6rem;
  padding: 1.5rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.875rem;
  background-color: var(--ui-bg-elevated);
}

.post-toc-link {
  font-size: 0.875rem;
  color: var(--ui-text-muted);
  transition: color 0.2s ease, transform 0.25s var(--ease-out-expo);
}

.post-toc-link:hover {
  color: var(--accent-primary);

  @media (prefers-reduced-motion: no-preference) {
    transform: translateX(3px);
  }
}

.post-code {
  overflow-x: auto;
  padding: 1.25rem 1.5rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.75rem;
  background-color: var(--accent-secondary-deep);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  line-height: 1.65;
  color: #f6f2ea;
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
}
</style>
