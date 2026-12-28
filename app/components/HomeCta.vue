<script setup lang="ts">
import { profile } from '~/data/profile'

const { t } = useI18n()
const sectionRef = ref<HTMLElement>()
useScrollReveal(sectionRef)
</script>

<template>
  <section
    ref="sectionRef"
    class="home-section border-t border-default"
  >
    <UContainer>
      <div
        class="cta-box"
        data-reveal
      >
        <div
          class="cta-pattern"
          aria-hidden="true"
        />

        <div class="relative max-w-2xl">
          <p class="cta-eyebrow">
            <span class="cta-index">05</span>
            {{ t.homeCta.eyebrow }}
          </p>
          <h2 class="cta-heading mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            {{ t.homeCta.title }}
          </h2>
          <p class="cta-text mt-4 text-base/relaxed">
            {{ t.homeCta.description }}
          </p>
        </div>

        <div class="relative flex flex-wrap items-center gap-4">
          <NuxtLink
            to="/contact"
            class="cta-btn group"
          >
            <span>{{ t.homeCta.ctaPrimary }}</span>
            <UIcon
              name="i-lucide-arrow-right"
              class="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </NuxtLink>
          <a
            :href="`mailto:${profile.email}`"
            class="cta-btn-ghost"
          >
            {{ profile.email }}
          </a>
        </div>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
.cta-box {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 2.5rem;
  overflow: hidden;
  border-radius: 1rem;
  background-color: var(--accent-secondary-deep);
  color: #f6f2ea;

  @media (min-width: 1024px) {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    padding: 3.5rem;
  }
}

.cta-pattern {
  position: absolute;
  inset: -40px;
  pointer-events: none;
  background-image: repeating-linear-gradient(
    -45deg,
    rgb(255 255 255 / 0.06) 0 1px,
    transparent 1px 20px
  );

  @media (prefers-reduced-motion: no-preference) {
    animation: cta-stripes 18s linear infinite;
  }
}

.cta-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgb(246 242 234 / 0.72);
}

.cta-index {
  font-weight: 600;
  color: var(--accent-primary);
}

.cta-heading {
  color: #fffdf9;
}

.cta-text {
  color: rgb(246 242 234 / 0.8);
}

.cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.85rem 1.5rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #ffffff;
  background-color: var(--accent-primary);
  transition: background-color 0.25s ease, transform 0.35s var(--ease-out-expo);
}

.cta-btn:hover {
  background-color: var(--accent-primary-hover);

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-2px);
  }
}

.cta-btn-ghost {
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 1.4rem;
  border: 1px solid rgb(246 242 234 / 0.28);
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #f6f2ea;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}

.cta-btn-ghost:hover {
  background-color: rgb(246 242 234 / 0.1);
  border-color: rgb(246 242 234 / 0.55);
}

@keyframes cta-stripes {
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    transform: translate3d(28.28px, 0, 0);
  }
}
</style>
