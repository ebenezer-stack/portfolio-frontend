<script setup lang="ts">
defineProps<{
  showReset?: boolean
}>()

defineEmits<{
  reset: []
}>()

const { t } = useI18n()
</script>

<template>
  <div class="blog-empty-card">
    <div
      class="blog-empty-illus"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 240 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="h-full w-full"
      >
        <rect
          x="36"
          y="20"
          width="168"
          height="110"
          rx="12"
          class="blog-empty-sheet"
        />
        <rect
          x="52"
          y="36"
          width="48"
          height="8"
          rx="4"
          class="blog-empty-accent"
        />
        <rect
          x="52"
          y="54"
          width="136"
          height="6"
          rx="3"
          class="blog-empty-line-strong"
        />
        <rect
          x="52"
          y="68"
          width="112"
          height="5"
          rx="2.5"
          class="blog-empty-line"
        />
        <rect
          x="52"
          y="80"
          width="126"
          height="5"
          rx="2.5"
          class="blog-empty-line"
        />
        <rect
          x="52"
          y="92"
          width="88"
          height="5"
          rx="2.5"
          class="blog-empty-line"
        />
        <!-- Plume / stylo subtil -->
        <g class="blog-empty-pen">
          <path
            d="M174 88L198 64L206 72L182 96L170 100L174 88Z"
            class="blog-empty-pen-body"
          />
        </g>
      </svg>
    </div>

    <p class="mt-4 font-mono text-[11px] tracking-widest text-dimmed uppercase">
      {{ t.homeBlog.eyebrow }}
    </p>

    <h3 class="mt-2 text-xl font-semibold tracking-tight text-highlighted sm:text-2xl">
      {{ showReset ? t.blogPage.noResultsTitle : 'Aucun article publié pour le moment.' }}
    </h3>

    <p class="mx-auto mt-3 max-w-md text-sm/relaxed text-muted">
      {{ showReset ? t.blogPage.noResultsText : 'Les prochains articles techniques et retours d\'expérience sont en cours de rédaction.' }}
    </p>

    <div
      v-if="showReset"
      class="mt-6"
    >
      <button
        type="button"
        class="blog-empty-btn"
        @click="$emit('reset')"
      >
        {{ t.blogPage.resetFilters }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.blog-empty-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 3rem 1.5rem;
  border-top: 1px solid var(--ui-border);
  border-bottom: 1px solid var(--ui-border);
}

.blog-empty-illus {
  width: 14rem;
  max-width: 100%;
  aspect-ratio: 240 / 150;
}

.blog-empty-sheet {
  fill: var(--ui-bg-elevated);
  stroke: var(--ui-border);
  stroke-width: 1.3;
}

.blog-empty-accent {
  fill: var(--accent-secondary);
  opacity: 0.8;
}

.blog-empty-line-strong {
  fill: var(--ui-text-highlighted);
  opacity: 0.65;
}

.blog-empty-line {
  fill: var(--ui-text-muted);
  opacity: 0.25;
}

.blog-empty-pen-body {
  fill: var(--accent-primary);
  stroke: var(--ui-bg-elevated);
  stroke-width: 1.5;
  stroke-linejoin: round;
}

.blog-empty-btn {
  padding: 0.7rem 1.4rem;
  border-radius: 9999px;
  background-color: var(--accent-secondary-deep);
  font-size: 0.85rem;
  font-weight: 500;
  color: #fffdf9;
  cursor: pointer;
  transition: background-color 0.25s ease;
}

.blog-empty-btn:hover {
  background-color: var(--accent-primary);
}

@keyframes blog-pen-float {
  0%, 100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(-4px, -4px);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .blog-empty-pen {
    animation: blog-pen-float 3.8s ease-in-out infinite;
  }
}
</style>
