<script setup lang="ts">
defineProps<{
  showResetFilter?: boolean
}>()

defineEmits<{
  resetFilter: []
}>()

const { t } = useI18n()
</script>

<template>
  <div class="projects-empty-card">
    <!-- Illustration SVG éditoriale (atelier / navigateur en préparation) -->
    <div
      class="projects-empty-illus"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 260 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="h-full w-full"
      >
        <!-- Grille de fond légère -->
        <rect
          x="18"
          y="16"
          width="224"
          height="136"
          rx="14"
          class="projects-empty-frame"
          stroke-dasharray="4 5"
        />

        <!-- Repères d'angle -->
        <path
          d="M12 16H24M18 10V22M236 16H248M242 10V22M12 152H24M18 146V158M236 152H248M242 146V158"
          class="projects-empty-marks"
          stroke-width="1.25"
          stroke-linecap="round"
        />

        <!-- Fenêtre arrière (vert forêt discret) -->
        <g class="projects-empty-back">
          <rect
            x="44"
            y="30"
            width="148"
            height="98"
            rx="10"
            class="projects-empty-win-back"
          />
          <circle
            cx="57"
            cy="41"
            r="2.5"
            class="projects-empty-dot-accent"
          />
          <circle
            cx="66"
            cy="41"
            r="2.5"
            class="projects-empty-dot-muted"
          />
          <circle
            cx="75"
            cy="41"
            r="2.5"
            class="projects-empty-dot-muted"
          />
          <line
            x1="44"
            y1="50"
            x2="192"
            y2="50"
            class="projects-empty-stroke"
          />
          <rect
            x="56"
            y="62"
            width="52"
            height="7"
            rx="3.5"
            class="projects-empty-bar-forest"
          />
          <rect
            x="56"
            y="76"
            width="92"
            height="5"
            rx="2.5"
            class="projects-empty-bar-soft"
          />
          <rect
            x="56"
            y="87"
            width="74"
            height="5"
            rx="2.5"
            class="projects-empty-bar-soft"
          />
          <rect
            x="56"
            y="102"
            width="36"
            height="14"
            rx="7"
            class="projects-empty-pill"
          />
        </g>

        <!-- Carte flottante avant (maquette mobile / composant) -->
        <g class="projects-empty-float">
          <rect
            x="146"
            y="58"
            width="72"
            height="84"
            rx="10"
            class="projects-empty-win-front"
          />
          <rect
            x="156"
            y="69"
            width="52"
            height="34"
            rx="6"
            class="projects-empty-thumb"
          />
          <!-- Symbole code </> dans la vignette -->
          <path
            d="M175 82L170 86L175 90M189 82L194 86L189 90M184 80L180 92"
            class="projects-empty-code"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <rect
            x="156"
            y="112"
            width="36"
            height="5"
            rx="2.5"
            class="projects-empty-bar-dark"
          />
          <rect
            x="156"
            y="122"
            width="48"
            height="4"
            rx="2"
            class="projects-empty-bar-soft"
          />
          <rect
            x="156"
            y="130"
            width="28"
            height="4"
            rx="2"
            class="projects-empty-bar-soft"
          />
        </g>

        <!-- Petit curseur flottant terracotta -->
        <g class="projects-empty-cursor">
          <path
            d="M126 116L139 124L133 126L130 132L126 116Z"
            class="projects-empty-pointer"
          />
        </g>
      </svg>
    </div>

    <p class="mt-6 font-mono text-[11px] tracking-widest text-dimmed uppercase">
      {{ t.homeProjects.emptyTag }}
    </p>

    <h3 class="mt-2 text-xl font-semibold tracking-tight text-highlighted sm:text-2xl">
      {{ t.homeProjects.emptyTitle }}
    </h3>

    <p class="mx-auto mt-3 max-w-md text-sm/relaxed text-muted">
      {{ t.homeProjects.emptyDesc }}
    </p>

    <div class="mt-7 flex items-center justify-center gap-3">
      <button
        v-if="showResetFilter"
        type="button"
        class="projects-empty-btn"
        @click="$emit('resetFilter')"
      >
        <span>{{ t.projectsPage.all }}</span>
      </button>
      <NuxtLink
        v-else
        to="/contact"
        class="projects-empty-btn group"
      >
        <span>{{ t.homeProjects.emptyCta }}</span>
        <UIcon
          name="i-lucide-arrow-right"
          class="size-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.projects-empty-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 3.25rem 1.5rem;
  border-top: 1px solid var(--ui-border);
  border-bottom: 1px solid var(--ui-border);
  background-color: transparent;

  @media (min-width: 768px) {
    padding: 4rem 2rem;
  }
}

.projects-empty-illus {
  width: 15.5rem;
  max-width: 100%;
  aspect-ratio: 260 / 170;
}

.projects-empty-frame {
  stroke: color-mix(in oklab, var(--accent-secondary) 26%, transparent);
  fill: color-mix(in oklab, var(--accent-secondary-soft) 55%, transparent);
}

.projects-empty-marks {
  stroke: var(--accent-primary);
  opacity: 0.55;
}

.projects-empty-win-back {
  fill: var(--ui-bg);
  stroke: var(--ui-border);
  stroke-width: 1.2;
}

.projects-empty-win-front {
  fill: var(--ui-bg-elevated);
  stroke: color-mix(in oklab, var(--accent-secondary) 45%, var(--ui-border));
  stroke-width: 1.3;
  filter: drop-shadow(0 8px 16px rgb(15 23 21 / 0.08));
}

.projects-empty-stroke {
  stroke: var(--ui-border);
  stroke-width: 1;
}

.projects-empty-dot-accent {
  fill: var(--accent-primary);
}

.projects-empty-dot-muted {
  fill: var(--ui-border);
}

.projects-empty-bar-forest {
  fill: var(--accent-secondary);
  opacity: 0.78;
}

.projects-empty-bar-dark {
  fill: var(--ui-text-highlighted);
  opacity: 0.65;
}

.projects-empty-bar-soft {
  fill: var(--ui-text-muted);
  opacity: 0.25;
}

.projects-empty-pill {
  fill: var(--accent-primary-soft);
  stroke: color-mix(in oklab, var(--accent-primary) 45%, transparent);
  stroke-width: 1;
}

.projects-empty-thumb {
  fill: var(--accent-secondary-deep);
}

.projects-empty-code {
  stroke: #f6f2ea;
}

.projects-empty-pointer {
  fill: var(--accent-primary);
  stroke: var(--ui-bg-elevated);
  stroke-width: 1.25;
  stroke-linejoin: round;
}

.projects-empty-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.78rem 1.5rem;
  border-radius: 9999px;
  background-color: var(--accent-secondary-deep);
  font-size: 0.875rem;
  font-weight: 500;
  color: #fffdf9;
  cursor: pointer;
  transition:
    background-color 0.25s ease,
    transform 0.25s ease;
}

.projects-empty-btn:hover {
  background-color: var(--accent-primary);
  transform: translateY(-1px);
}

@keyframes empty-float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

@keyframes empty-cursor {
  0%, 100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(5px, -4px);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .projects-empty-float {
    animation: empty-float 4.5s ease-in-out infinite;
  }

  .projects-empty-cursor {
    animation: empty-cursor 3.6s ease-in-out infinite;
  }
}
</style>
