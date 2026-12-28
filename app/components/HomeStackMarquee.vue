<script setup lang="ts">
import { useTechnologiesStore } from '~/stores/technologies'

const { t } = useI18n()
const technologiesStore = useTechnologiesStore()
const paused = ref(false)

const techStack = computed(() => technologiesStore.items)

onMounted(() => {
  technologiesStore.fetchTechnologies()
})
</script>

<template>
  <section
    v-if="techStack.length > 0"
    class="stack-band border-t border-default"
    :aria-label="t.marquee.aria"
  >
    <UContainer class="mb-4 flex items-center justify-between gap-4">
      <p class="font-mono text-xs tracking-wider text-dimmed uppercase">
        {{ t.marquee.label }}
      </p>
      <button
        type="button"
        class="marquee-toggle"
        @click="paused = !paused"
      >
        <UIcon
          :name="paused ? 'i-lucide-play' : 'i-lucide-pause'"
          class="size-3.5"
        />
        <span>{{ paused ? t.marquee.resume : t.marquee.pause }}</span>
      </button>
    </UContainer>

    <div
      class="marquee-viewport"
      :class="{ 'is-paused': paused }"
    >
      <div class="marquee-track">
        <ul
          v-for="copy in 2"
          :key="copy"
          class="marquee-group"
          :aria-hidden="copy === 2 ? 'true' : undefined"
        >
          <li
            v-for="item in techStack"
            :key="`${copy}-${item.id}`"
            class="marquee-item"
            :style="{ '--tech-color': item.couleur || 'var(--accent-primary)' }"
          >
            <img
              v-if="item.logo_url"
              :src="item.logo_url"
              :alt="item.nom"
              class="size-4 shrink-0 object-contain"
            >
            <UIcon
              v-else-if="item.icone"
              :name="item.icone"
              class="marquee-icon size-4"
            />
            <span>{{ item.nom }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stack-band {
  padding-block: 2rem;
  overflow-x: clip;
}

.marquee-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.625rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--ui-text-muted);
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.marquee-toggle:hover {
  color: var(--accent-primary);
  border-color: var(--accent-primary);
}

.marquee-viewport {
  overflow-x: hidden;
  /* Marge verticale pour ne jamais couper le hover (translateY) en haut ni en bas */
  padding-block: 0.5rem;
  mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
}

.marquee-track {
  display: flex;
  width: max-content;

  @media (prefers-reduced-motion: no-preference) {
    animation: marquee 34s linear infinite;
  }
}

.marquee-viewport:hover .marquee-track,
.marquee-viewport:focus-within .marquee-track,
.marquee-viewport.is-paused .marquee-track {
  animation-play-state: paused;
}

.marquee-group {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding-right: 0.875rem;
}

.marquee-item {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.55rem 1rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ui-text-highlighted);
  white-space: nowrap;
  transition:
    border-color 0.25s ease,
    background-color 0.25s ease,
    transform 0.35s var(--ease-out-expo);
}

.marquee-icon {
  color: var(--tech-color);
  transition: transform 0.35s var(--ease-out-expo);
}

.marquee-item:hover {
  border-color: color-mix(in oklab, var(--tech-color) 65%, var(--ui-border));
  background-color: color-mix(in oklab, var(--tech-color) 10%, var(--ui-bg-elevated));

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-3px);
  }
}

.marquee-item:hover .marquee-icon {
  @media (prefers-reduced-motion: no-preference) {
    transform: scale(1.12);
  }
}

@keyframes marquee {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
}
</style>
