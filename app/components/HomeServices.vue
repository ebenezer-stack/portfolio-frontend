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
      <div
        class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        data-reveal
      >
        <div>
          <p class="section-eyebrow">
            <span class="section-index">02</span>
            {{ t.homeServices.eyebrow }}
          </p>
          <h2 class="section-title mt-4 max-w-xl">
            {{ t.homeServices.title }}
          </h2>
        </div>
        <p class="max-w-sm text-sm/relaxed text-muted">
          {{ t.homeServices.subtitle }}
        </p>
      </div>

      <div class="mt-12 grid gap-4 md:grid-cols-2">
        <article
          v-for="(service, i) in t.homeServices.items"
          :key="service.number"
          class="service-card"
          data-reveal
          :style="{ '--rd': `${0.06 * i}s` }"
        >
          <div class="flex items-center justify-between gap-4">
            <div class="flex items-center gap-3">
              <span class="service-icon-wrap">
                <UIcon
                  :name="service.icon"
                  class="size-4"
                />
              </span>
              <span class="service-number font-mono text-xs font-semibold">{{ service.number }}</span>
            </div>
            <UIcon
              name="i-lucide-arrow-up-right"
              class="service-arrow size-4 text-dimmed"
            />
          </div>

          <h3 class="mt-6 text-xl font-semibold tracking-tight text-highlighted">
            {{ service.title }}
          </h3>

          <p class="mt-3 text-sm/relaxed text-muted">
            {{ service.description }}
          </p>

          <ul class="mt-6 flex flex-wrap gap-2 border-t border-default pt-4">
            <li
              v-for="item in service.deliverables"
              :key="item"
              class="font-mono text-xs text-dimmed"
            >
              {{ item }}
            </li>
          </ul>
        </article>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
.service-card {
  display: flex;
  flex-direction: column;
  padding: 1.75rem;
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

.service-icon-wrap {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 0.5rem;
  background-color: var(--accent-secondary-soft);
  color: var(--accent-secondary);
  transition: background-color 0.3s ease, color 0.3s ease;

  @media (prefers-reduced-motion: no-preference) {
    transition:
      transform 0.45s var(--ease-out-expo),
      background-color 0.3s ease,
      color 0.3s ease;
  }
}

.service-number {
  color: var(--accent-primary);
}

.service-card:hover {
  border-color: color-mix(in oklab, var(--accent-primary) 55%, var(--ui-border));
  box-shadow: 0 14px 32px -18px color-mix(in oklab, var(--accent-secondary) 35%, transparent);

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-5px);
  }
}

.service-card:hover .service-icon-wrap {
  background-color: var(--accent-primary);
  color: #ffffff;

  @media (prefers-reduced-motion: no-preference) {
    transform: rotate(-6deg) scale(1.06);
  }
}

.service-arrow {
  transition: color 0.3s ease;

  @media (prefers-reduced-motion: no-preference) {
    transition:
      transform 0.4s var(--ease-out-expo),
      color 0.3s ease;
  }
}

.service-card:hover .service-arrow {
  color: var(--accent-primary);

  @media (prefers-reduced-motion: no-preference) {
    transform: translate(3px, -3px);
  }
}

.service-card ul li:not(:last-child)::after {
  content: '·';
  margin-left: 0.5rem;
  color: var(--ui-border-accented);
}
</style>
