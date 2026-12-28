<script setup lang="ts">
import { profile } from '~/data/profile'

const { visible, routeLoading, hide } = useGlobalLoader()
const { t } = useI18n()
const nuxtApp = useNuxtApp()

let initialTimer: ReturnType<typeof setTimeout> | undefined
let routeTimer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  initialTimer = setTimeout(() => {
    hide()
  }, reducedMotion ? 60 : 1450)

  nuxtApp.hook('page:start', () => {
    routeLoading.value = true
    clearTimeout(routeTimer)
  })

  nuxtApp.hook('page:finish', () => {
    routeTimer = setTimeout(() => {
      routeLoading.value = false
    }, 220)
  })
})

onBeforeUnmount(() => {
  clearTimeout(initialTimer)
  clearTimeout(routeTimer)
})
</script>

<template>
  <div>
    <!-- Barre fine en haut lors des transitions de pages -->
    <div
      class="loader-topbar"
      :class="{ 'is-active': routeLoading }"
      aria-hidden="true"
    />

    <!-- Illustration animée d'un développeur qui code -->
    <Transition name="loader-fade">
      <div
        v-if="visible"
        class="loader-overlay"
        role="status"
        aria-live="polite"
      >
        <div
          class="loader-bg-dots"
          aria-hidden="true"
        />

        <div class="loader-dev-wrap">
          <svg
            class="loader-dev-svg"
            viewBox="0 0 320 220"
            fill="none"
            aria-hidden="true"
          >
            <!-- Définition du masque pour le défilement du code dans l'écran -->
            <defs>
              <clipPath id="loader-code-clip">
                <rect
                  x="176"
                  y="32"
                  width="112"
                  height="46"
                  rx="4"
                />
              </clipPath>
            </defs>

            <!-- Fenêtre d'éditeur avec vrai code qui défile pendant qu'il tape -->
            <g class="loader-code-bubble">
              <rect
                x="170"
                y="16"
                width="124"
                height="68"
                rx="10"
                class="loader-screen-bg"
              />
              <!-- Petite barre de fenêtre -->
              <circle
                cx="181"
                cy="25"
                r="2.2"
                class="loader-code-1"
              />
              <circle
                cx="189"
                cy="25"
                r="2.2"
                class="loader-code-3"
              />
              <circle
                cx="197"
                cy="25"
                r="2.2"
                class="loader-code-2"
              />

              <!-- Lignes de code qui défilent en continu -->
              <g clip-path="url(#loader-code-clip)">
                <g class="loader-code-scroll">
                  <text
                    x="179"
                    y="42"
                    class="loader-code-txt loader-code-1"
                  >const dev = 'EA'</text>
                  <text
                    x="179"
                    y="54"
                    class="loader-code-txt loader-code-3"
                  >useNuxt(flutter)</text>
                  <text
                    x="179"
                    y="66"
                    class="loader-code-txt loader-code-2"
                  >api.get('/work')</text>
                  <text
                    x="179"
                    y="78"
                    class="loader-code-txt loader-code-1"
                  >return &lt;App /&gt;</text>
                  <!-- Copie pour une boucle fluide sans coupure -->
                  <text
                    x="179"
                    y="90"
                    class="loader-code-txt loader-code-1"
                  >const dev = 'EA'</text>
                  <text
                    x="179"
                    y="102"
                    class="loader-code-txt loader-code-3"
                  >useNuxt(flutter)</text>
                  <text
                    x="179"
                    y="114"
                    class="loader-code-txt loader-code-2"
                  >api.get('/work')</text>
                  <text
                    x="179"
                    y="126"
                    class="loader-code-txt loader-code-1"
                  >return &lt;App /&gt;</text>
                </g>
              </g>
            </g>

            <!-- Personnage développeur -->
            <g class="loader-person">
              <!-- Torse / sweat terracotta -->
              <path
                d="M 68 172 C 68 134 86 122 114 122 C 140 122 154 134 158 172 Z"
                class="loader-hoodie"
              />
              <!-- Col du sweat -->
              <path
                d="M 98 122 Q 114 134 130 122"
                class="loader-hoodie-detail"
              />

              <!-- Tête + casque audio -->
              <g class="loader-head">
                <!-- Cou -->
                <rect
                  x="106"
                  y="108"
                  width="16"
                  height="18"
                  rx="6"
                  class="loader-skin"
                />
                <!-- Visage -->
                <circle
                  cx="114"
                  cy="88"
                  r="24"
                  class="loader-skin"
                />
                <!-- Cheveux -->
                <path
                  d="M 90 86 C 90 66 104 60 118 61 C 132 62 138 71 138 82 C 130 74 114 72 98 78 Z"
                  class="loader-hair"
                />
                <!-- Lunettes -->
                <rect
                  x="114"
                  y="84"
                  width="14"
                  height="9"
                  rx="3"
                  class="loader-glasses"
                />
                <rect
                  x="130"
                  y="84"
                  width="10"
                  height="9"
                  rx="3"
                  class="loader-glasses"
                />
                <line
                  x1="128"
                  y1="88"
                  x2="130"
                  y2="88"
                  class="loader-glasses"
                />
                <!-- Arceau casque audio -->
                <path
                  d="M 91 84 C 91 60 136 60 136 84"
                  class="loader-headset-band"
                />
                <rect
                  x="86"
                  y="78"
                  width="10"
                  height="18"
                  rx="5"
                  class="loader-headset-cup"
                />
              </g>

              <!-- Mains qui tapent alternativement -->
              <rect
                x="126"
                y="156"
                width="28"
                height="11"
                rx="5.5"
                class="loader-hand loader-hand--left"
              />
              <rect
                x="146"
                y="159"
                width="26"
                height="11"
                rx="5.5"
                class="loader-hand loader-hand--right"
              />
            </g>

            <!-- Laptop -->
            <g>
              <!-- Dos d'écran incliné -->
              <path
                d="M 192 172 L 214 106 C 215 102 219 100 223 100 L 231 100 C 234 100 236 103 235 106 L 213 172 Z"
                class="loader-laptop-lid"
              />
              <!-- Base clavier -->
              <rect
                x="148"
                y="166"
                width="74"
                height="7"
                rx="3.5"
                class="loader-laptop-base"
              />
              <!-- Halo subtil de l'écran -->
              <polygon
                points="154,166 212,104 166,104 136,166"
                class="loader-screen-glow"
              />
            </g>

            <!-- Tasse de café fumante -->
            <g>
              <path
                d="M 260 144 Q 257 136 261 130"
                class="loader-steam loader-steam--1"
              />
              <path
                d="M 269 144 Q 272 135 268 128"
                class="loader-steam loader-steam--2"
              />
              <rect
                x="252"
                y="150"
                width="24"
                height="22"
                rx="4"
                class="loader-mug"
              />
              <path
                d="M 276 155 C 283 155 283 166 276 166"
                class="loader-mug-handle"
              />
            </g>

            <!-- Ligne du bureau -->
            <line
              x1="34"
              y1="173"
              x2="294"
              y2="173"
              class="loader-desk"
            />
          </svg>

          <!-- Nom & barre de progression -->
          <div class="loader-footer">
            <p class="text-sm font-semibold tracking-tight text-highlighted">
              {{ profile.shortName }}<span class="loader-dot">.</span>
            </p>
            <div class="loader-bar-track">
              <span class="loader-bar-fill" />
            </div>
            <p class="font-mono text-[11px] text-dimmed">
              {{ t.loader.loading }}
            </p>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.loader-topbar {
  position: fixed;
  inset: 0 0 auto;
  z-index: 90;
  height: 2px;
  background-color: var(--accent-primary);
  transform: scaleX(0);
  transform-origin: left;
  opacity: 0;
  pointer-events: none;
  transition: transform 0.4s var(--ease-out-expo), opacity 0.25s ease;
}

.loader-topbar.is-active {
  opacity: 1;
  transform: scaleX(0.85);
}

.loader-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 1.5rem;
  overflow: hidden;
  background-color: var(--ui-bg);
  isolation: isolate;
}

.loader-bg-dots {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-image: radial-gradient(
    color-mix(in oklab, var(--accent-secondary) 16%, transparent) 1.15px,
    transparent 1.15px
  );
  background-size: 28px 28px;
  mask-image: radial-gradient(circle at 50% 50%, #000 22%, transparent 78%);
}

.loader-dev-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.loader-dev-svg {
  width: min(92vw, 31rem);
  height: auto;
  overflow: visible;
}

/* Couleurs de l'illustration harmonisées avec la palette du site */
.loader-desk {
  stroke: var(--ui-border-accented);
  stroke-width: 2.5;
  stroke-linecap: round;
}

.loader-hoodie {
  fill: var(--accent-primary);
}

.loader-hoodie-detail {
  stroke: rgb(255 253 249 / 0.35);
  stroke-width: 2;
  stroke-linecap: round;
}

.loader-skin {
  fill: #8d5538;
}

.loader-hair {
  fill: #1b2421;
}

.loader-glasses {
  stroke: #fffdf9;
  stroke-width: 2;
  fill: rgb(255 255 255 / 0.12);
}

.loader-headset-band {
  stroke: var(--accent-secondary-deep);
  stroke-width: 4;
  stroke-linecap: round;
}

.loader-headset-cup {
  fill: var(--accent-secondary);
}

.loader-hand {
  fill: #8d5538;
}

.loader-laptop-lid {
  fill: var(--accent-secondary-deep);
}

.loader-laptop-base {
  fill: var(--accent-secondary);
}

.loader-screen-glow {
  fill: color-mix(in oklab, var(--accent-secondary) 12%, transparent);
}

/* Bulle de code */
.loader-screen-bg {
  fill: #132520;
  stroke: color-mix(in oklab, var(--accent-secondary) 45%, transparent);
  stroke-width: 1.5;
}

.loader-code-1 {
  fill: #e8764b;
}

.loader-code-2 {
  fill: #f3efe6;
  opacity: 0.7;
}

.loader-code-3 {
  fill: #58b89c;
}

.loader-code-txt {
  font-family: var(--font-mono);
  font-size: 8.5px;
  font-weight: 500;
}

/* Tasse de café */
.loader-mug {
  fill: var(--ui-bg-elevated);
  stroke: var(--accent-secondary);
  stroke-width: 2;
}

.loader-mug-handle {
  stroke: var(--accent-secondary);
  stroke-width: 2;
  stroke-linecap: round;
}

.loader-steam {
  stroke: var(--accent-primary);
  stroke-width: 1.75;
  stroke-linecap: round;
  opacity: 0.65;
}

/* Animations du dev qui code */
@media (prefers-reduced-motion: no-preference) {
  .loader-head {
    transform-origin: 114px 112px;
    animation: head-bob 1.2s ease-in-out infinite;
  }

  .loader-hand--left {
    animation: type-left 0.34s ease-in-out infinite;
  }

  .loader-hand--right {
    animation: type-right 0.34s ease-in-out 0.17s infinite;
  }

  .loader-code-bubble {
    animation: bubble-float 2s ease-in-out infinite;
  }

  .loader-code-scroll {
    animation: code-scroll 2.4s linear infinite;
  }

  .loader-steam--1 {
    animation: steam-rise 1.6s ease-in-out infinite;
  }

  .loader-steam--2 {
    animation: steam-rise 1.6s ease-in-out 0.55s infinite;
  }
}

/* Pied du loader */
.loader-footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.55rem;
  margin-top: 0.25rem;
}

.loader-dot {
  color: var(--accent-primary);
}

.loader-bar-track {
  position: relative;
  width: 13rem;
  height: 2.5px;
  overflow: hidden;
  border-radius: 9999px;
  background-color: var(--ui-border);
}

.loader-bar-fill {
  position: absolute;
  inset: 0 auto 0 0;
  width: 45%;
  border-radius: 9999px;
  background-color: var(--accent-primary);

  @media (prefers-reduced-motion: no-preference) {
    animation: bar-slide 1.05s var(--ease-out-expo) infinite;
  }
}

/* Fondu de sortie */
.loader-fade-leave-active {
  transition: opacity 0.4s ease;

  @media (prefers-reduced-motion: no-preference) {
    transition: opacity 0.4s ease, transform 0.45s var(--ease-out-expo);
  }
}

.loader-fade-leave-to {
  opacity: 0;

  @media (prefers-reduced-motion: no-preference) {
    transform: scale(1.03);
  }
}

@keyframes head-bob {
  0%,
  100% {
    transform: rotate(0deg) translateY(0);
  }

  50% {
    transform: rotate(2.5deg) translateY(1.5px);
  }
}

@keyframes type-left {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-4px);
  }
}

@keyframes type-right {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-4px);
  }
}

@keyframes bubble-float {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-4px);
  }
}

@keyframes code-scroll {
  from {
    transform: translateY(0);
  }

  to {
    transform: translateY(-48px);
  }
}

@keyframes steam-rise {
  0% {
    opacity: 0;
    transform: translateY(4px);
  }

  45% {
    opacity: 0.7;
  }

  100% {
    opacity: 0;
    transform: translateY(-7px);
  }
}

@keyframes bar-slide {
  from {
    transform: translateX(-100%);
  }

  to {
    transform: translateX(320%);
  }
}
</style>
