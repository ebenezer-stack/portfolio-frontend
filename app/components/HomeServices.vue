<script setup lang="ts">
const { t } = useI18n()
const sectionRef = ref<HTMLElement>()
useScrollReveal(sectionRef)
</script>

<template>
  <section
    ref="sectionRef"
    class="home-section section-tinted border-t border-default"
  >
    <UContainer>
      <!-- En-tête éditorial sobre -->
      <div
        class="grid gap-6 lg:grid-cols-12 lg:items-end"
        data-reveal
      >
        <div class="lg:col-span-6">
          <p class="section-eyebrow">
            <span class="section-index">02</span>
            {{ t.homeServices.eyebrow }}
          </p>
          <h2 class="section-title mt-4">
            {{ t.homeServices.title }}
          </h2>
        </div>

        <p class="text-sm/relaxed text-muted lg:col-span-5 lg:col-start-8">
          {{ t.homeServices.subtitle }}
        </p>
      </div>

      <!-- Grille architecturale ouverte à filets fins -->
      <div class="service-matrix mt-14 grid md:grid-cols-2">
        <NuxtLink
          v-for="(service, i) in t.homeServices.items"
          :key="service.number"
          to="/contact"
          class="service-cell group"
          data-reveal
          :style="{ '--rd': `${0.08 * i}s` }"
        >
          <div class="flex items-baseline justify-between gap-4">
            <span class="service-cell-num font-mono">
              {{ service.number }}
            </span>
            <UIcon
              name="i-lucide-arrow-up-right"
              class="service-cell-arrow size-4"
            />
          </div>

          <div class="mt-8">
            <h3 class="service-cell-title">
              {{ service.title }}
            </h3>
            <p class="mt-3 max-w-md text-sm/relaxed text-muted">
              {{ service.description }}
            </p>
          </div>

          <ul class="mt-auto flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-8">
            <li
              v-for="(item, idx) in service.deliverables"
              :key="item"
              class="service-cell-item"
            >
              <span>{{ item }}</span>
              <span
                v-if="idx < service.deliverables.length - 1"
                class="service-cell-sep"
                aria-hidden="true"
              >/</span>
            </li>
          </ul>
        </NuxtLink>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
/* Grille architecturale ouverte à filets fins */
.service-matrix {
  border-top: 1px solid var(--ui-border);
  border-bottom: 1px solid var(--ui-border);
}

.service-cell {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 2rem 1.5rem;
  border-bottom: 1px solid var(--ui-border);
  transition:
    background-color 0.35s ease,
    opacity 0.35s ease;
}

.service-cell:last-child {
  border-bottom: 0;
}

@media (min-width: 768px) {
  .service-cell {
    padding: 2.5rem 2.25rem;
  }

  .service-cell:nth-child(odd) {
    border-right: 1px solid var(--ui-border);
  }

  .service-cell:nth-last-child(-n + 2) {
    border-bottom: 0;
  }
}

/* Effet de focus éditorial au survol */
@media (hover: hover) {
  .service-matrix:hover .service-cell:not(:hover) {
    opacity: 0.58;
  }
}

.service-cell:hover {
  background-color: color-mix(in oklab, var(--ui-bg-elevated) 55%, transparent);
}

.service-cell-num {
  font-size: 2rem;
  font-weight: 300;
  line-height: 1;
  letter-spacing: -0.04em;
  color: color-mix(in oklab, var(--ui-text-muted) 55%, transparent);
  transition: color 0.3s ease;
}

.service-cell:hover .service-cell-num,
.service-cell:focus-visible .service-cell-num {
  color: var(--accent-primary);
}

.service-cell-arrow {
  color: var(--ui-text-muted);
  opacity: 0.45;
  transition:
    transform 0.35s var(--ease-out-expo),
    color 0.3s ease,
    opacity 0.3s ease;
}

.service-cell:hover .service-cell-arrow,
.service-cell:focus-visible .service-cell-arrow {
  color: var(--accent-primary);
  opacity: 1;
  transform: translate(3px, -3px);
}

.service-cell-title {
  font-size: 1.25rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--ui-text-highlighted);
  transition:
    transform 0.4s var(--ease-out-expo),
    color 0.25s ease;
}

.service-cell:hover .service-cell-title,
.service-cell:focus-visible .service-cell-title {
  transform: translateX(4px);
}

.service-cell-item {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.01em;
  color: var(--ui-text-muted);
  transition: color 0.3s ease;
}

.service-cell:hover .service-cell-item {
  color: var(--ui-text);
}

.service-cell-sep {
  opacity: 0.35;
}

@media (prefers-reduced-motion: reduce) {
  .service-cell,
  .service-cell-num,
  .service-cell-arrow,
  .service-cell-title,
  .service-cell-item {
    transition: none;
  }
}
</style>
