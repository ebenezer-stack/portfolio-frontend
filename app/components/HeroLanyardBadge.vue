<script setup lang="ts">
import { profile } from '~/data/profile'
import { useProfileStore } from '~/stores/profile'
import { useSiteInfoStore } from '~/stores/siteInfo'

const { t } = useI18n()
const profileStore = useProfileStore()
const siteInfo = useSiteInfoStore()

const portraitUrl = computed(() => profileStore.avatarUrl || profile.portrait)

const stageRef = ref<HTMLElement>()
const dragging = ref(false)

// État physique du badge (position relative au repos, vélocités, rotation 3D Y)
const state = reactive({
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  rotZ: 0,
  vRotZ: 0,
  rotY: 0,
  vRotY: 0,
  targetRotY: 0
})

let rafId: number | undefined
let lastTime = 0
let dragStartX = 0
let dragStartY = 0
let pointerStartX = 0
let pointerStartY = 0
let prevPointerX = 0
let prevPointerY = 0
let prevPointerTime = 0
let movedDistance = 0
let reducedMotion = false

const badgeTechs = [
  { name: 'Vue', icon: 'i-simple-icons-vuedotjs', color: '#42B883' },
  { name: 'Nuxt', icon: 'i-simple-icons-nuxtdotjs', color: '#00DC82' },
  { name: 'React', icon: 'i-simple-icons-react', color: '#149ECA' },
  { name: 'Flutter', icon: 'i-simple-icons-flutter', color: '#027DFD' },
  { name: 'Laravel', icon: 'i-simple-icons-laravel', color: '#FF2D20' },
  { name: 'Node.js', icon: 'i-simple-icons-nodedotjs', color: '#5FA04E' }
]

// Courbe SVG dynamique du cordon entre le point d'ancrage (200, 0) et le clip du badge
const strapPath = computed(() => {
  const anchorX = 200
  const anchorY = 0
  const endX = 200 + state.x
  const endY = 84 + state.y
  const ctrlX = (anchorX + endX) / 2 + state.vx * 0.015
  const ctrlY = (anchorY + endY) / 2 + Math.max(10, (endY - anchorY) * 0.14)
  return `M ${anchorX} ${anchorY} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`
})

const cardTransform = computed(() => {
  const tiltX = Math.max(-18, Math.min(18, -state.y * 0.08 - state.vy * 0.008))
  return `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0) rotateZ(${state.rotZ.toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg) rotateY(${state.rotY.toFixed(2)}deg)`
})

function step(now: number) {
  const dt = lastTime ? Math.min(0.032, (now - lastTime) / 1000) : 0.016
  lastTime = now

  if (!dragging.value) {
    // Ressort de rappel vers le point de repos (pendule souple)
    const stiffness = 135
    const damping = 9.5

    // Très léger balancement naturel au repos
    const idleTargetX = reducedMotion ? 0 : Math.sin(now * 0.0014) * 3.5

    const ax = (idleTargetX - state.x) * stiffness - state.vx * damping
    const ay = -state.y * (stiffness * 1.15) - state.vy * damping

    state.vx += ax * dt
    state.vy += ay * dt
    state.x += state.vx * dt
    state.y += state.vy * dt

    // Balancement angulaire couplé à la position et vitesse horizontale
    const targetRotZ = Math.max(-28, Math.min(28, -state.x * 0.16 - state.vx * 0.014))
    const aRotZ = (targetRotZ - state.rotZ) * 95 - state.vRotZ * 8.5
    state.vRotZ += aRotZ * dt
    state.rotZ += state.vRotZ * dt

    // Ressort sur la rotation 3D Y (recto / verso ou spin libre qui s'aligne sur 0 ou 180)
    const aRotY = (state.targetRotY - state.rotY) * 70 - state.vRotY * 7.5
    state.vRotY += aRotY * dt
    state.rotY += state.vRotY * dt
  } else {
    // Pendant le drag, le badge s'incline naturellement selon le mouvement de la main
    const targetRotZ = Math.max(-24, Math.min(24, -state.x * 0.12 + state.vx * 0.018))
    state.rotZ += (targetRotZ - state.rotZ) * 0.22
    state.rotY += (state.targetRotY - state.rotY) * 0.15
  }

  rafId = requestAnimationFrame(step)
}

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0 && event.pointerType === 'mouse') return
  const target = event.currentTarget as HTMLElement
  target.setPointerCapture(event.pointerId)

  dragging.value = true
  movedDistance = 0
  pointerStartX = event.clientX
  pointerStartY = event.clientY
  dragStartX = state.x
  dragStartY = state.y
  prevPointerX = event.clientX
  prevPointerY = event.clientY
  prevPointerTime = performance.now()
  state.vx = 0
  state.vy = 0
}

function onPointerMove(event: PointerEvent) {
  if (!dragging.value) return

  const now = performance.now()
  const dt = Math.max(8, now - prevPointerTime) / 1000
  const dx = event.clientX - pointerStartX
  const dy = event.clientY - pointerStartY
  movedDistance = Math.hypot(dx, dy)

  // Contrainte élastique pour éviter d'envoyer le badge trop loin hors écran
  const maxOffset = 155
  const rawX = dragStartX + dx
  const rawY = dragStartY + dy
  const dist = Math.hypot(rawX, rawY)
  if (dist > maxOffset) {
    const excess = dist - maxOffset
    const damped = maxOffset + excess * 0.28
    state.x = (rawX / dist) * damped
    state.y = (rawY / dist) * damped
  } else {
    state.x = rawX
    state.y = rawY
  }

  // Vélocité instantanée de la main (pour le lancer au relâchement)
  const instVx = (event.clientX - prevPointerX) / dt
  const instVy = (event.clientY - prevPointerY) / dt
  state.vx = state.vx * 0.45 + instVx * 0.55
  state.vy = state.vy * 0.45 + instVy * 0.55

  prevPointerX = event.clientX
  prevPointerY = event.clientY
  prevPointerTime = now
}

function onPointerUp(event: PointerEvent) {
  if (!dragging.value) return
  const target = event.currentTarget as HTMLElement
  if (target.hasPointerCapture(event.pointerId)) {
    target.releasePointerCapture(event.pointerId)
  }
  dragging.value = false

  // Un simple clic retourne le badge (recto <-> verso)
  if (movedDistance < 8) {
    flipBadge()
    return
  }

  // Un lancer rapide fait aussi tourner le badge sur lui-même
  const clampedVx = Math.max(-1400, Math.min(1400, state.vx))
  const clampedVy = Math.max(-1400, Math.min(1400, state.vy))
  state.vx = clampedVx * 0.65
  state.vy = clampedVy * 0.65
  state.vRotZ = -clampedVx * 0.14

  if (Math.abs(clampedVx) > 520) {
    const spinDirection = clampedVx > 0 ? 1 : -1
    const turns = Math.abs(clampedVx) > 950 ? 2 : 1
    state.targetRotY += spinDirection * 180 * turns
    state.vRotY += clampedVx * 0.45
  }
}

function flipBadge() {
  state.targetRotY += 180
  state.vRotY += 260
}

function spinBadge() {
  state.targetRotY += 360
  state.vRotY += 540
  state.vx += (Math.random() > 0.5 ? 1 : -1) * 280
  state.vy -= 140
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  profileStore.fetchPublicProfile()
  rafId = requestAnimationFrame(step)
})

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
  <div
    ref="stageRef"
    class="lanyard-stage"
  >
    <!-- Cordon dynamique SVG -->
    <svg
      class="lanyard-svg"
      viewBox="0 0 400 500"
      aria-hidden="true"
    >
      <circle
        cx="200"
        cy="5"
        r="5.5"
        class="lanyard-anchor"
      />
      <path
        :d="strapPath"
        class="lanyard-strap-shadow"
      />
      <path
        :d="strapPath"
        class="lanyard-strap"
      />
    </svg>

    <!-- Badge interactif 3D -->
    <div
      class="lanyard-card-wrap"
      :class="{ 'is-dragging': dragging }"
      :style="{ transform: cardTransform }"
      role="button"
      tabindex="0"
      :aria-label="t.hero.dragHint"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @keydown.enter.prevent="flipBadge"
      @keydown.space.prevent="flipBadge"
    >
      <!-- Clip métallique -->
      <div
        class="lanyard-clip"
        aria-hidden="true"
      >
        <span class="lanyard-clip-ring" />
        <span class="lanyard-clip-body" />
      </div>

      <!-- Face avant (Recto) -->
      <div class="lanyard-face lanyard-face--front">
        <div class="lanyard-head">
          <span class="lanyard-slot" />
          <div class="flex w-full items-center justify-between font-mono text-[10px] tracking-wider uppercase">
            <span>PASS · 2026</span>
            <span>LOMÉ / TG</span>
          </div>
        </div>

        <div class="lanyard-body">
          <div class="lanyard-avatar">
            <img
              v-if="portraitUrl"
              :src="portraitUrl"
              :alt="profile.fullName"
              class="h-full w-full object-cover"
              draggable="false"
            >
            <span
              v-else
              class="lanyard-initials"
            >{{ profile.initials }}</span>
          </div>

          <div class="mt-5">
            <p class="font-mono text-[11px] tracking-wider text-dimmed uppercase">
              {{ t.profile.role }}
            </p>
            <p class="mt-1.5 text-lg/snug font-semibold tracking-tight text-highlighted">
              {{ profile.fullName }}
            </p>
          </div>

          <div class="lanyard-barcode mt-auto">
            <div
              class="lanyard-bars"
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <span class="font-mono text-[10px] text-dimmed">DEV-TG-01</span>
          </div>
        </div>
      </div>

      <!-- Face arrière (Verso) -->
      <div class="lanyard-face lanyard-face--back">
        <div class="lanyard-head lanyard-head--back">
          <span class="lanyard-slot" />
          <div class="flex w-full items-center justify-between font-mono text-[10px] tracking-wider uppercase">
            <span>STACK</span>
            <span>FULL-STACK</span>
          </div>
        </div>

        <div class="lanyard-body">
          <p class="font-mono text-[10px] tracking-wider text-dimmed uppercase">
            {{ t.marquee.label }}
          </p>

          <ul class="mt-3 grid grid-cols-2 gap-2">
            <li
              v-for="tech in badgeTechs"
              :key="tech.name"
              class="lanyard-tech"
              :style="{ '--tech-color': tech.color }"
            >
              <UIcon
                :name="tech.icon"
                class="lanyard-tech-icon size-3.5"
              />
              <span>{{ tech.name }}</span>
            </li>
          </ul>

          <div
            v-if="siteInfo.email || siteInfo.address"
            class="mt-auto border-t border-default pt-3"
          >
            <p
              v-if="siteInfo.email"
              class="font-mono text-[10px] text-dimmed"
            >
              {{ siteInfo.email }}
            </p>
            <p
              v-if="siteInfo.address"
              class="mt-1 text-xs font-medium text-highlighted"
            >
              {{ siteInfo.address }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Contrôles discrets sous le badge -->
    <div class="lanyard-controls">
      <span class="font-mono text-[11px] text-dimmed">{{ t.hero.dragHint }}</span>
      <div class="flex items-center gap-1.5">
        <button
          type="button"
          class="lanyard-mini-btn"
          :title="t.hero.flipBadge"
          @click="flipBadge"
        >
          <UIcon
            name="i-lucide-refresh-cw"
            class="size-3.5"
          />
        </button>
        <button
          type="button"
          class="lanyard-mini-btn"
          :title="t.hero.spinBadge"
          @click="spinBadge"
        >
          <UIcon
            name="i-lucide-sparkles"
            class="size-3.5"
          />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lanyard-stage {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(100%, 25rem);
  min-height: 29rem;
  padding-top: 3.75rem;
  perspective: 1100px;
  user-select: none;
  justify-self: center;
  order: -1;

  @media (min-width: 1024px) {
    order: 0;
    min-height: 31.5rem;
    padding-top: 5rem;
    justify-self: end;
  }
}

.lanyard-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.lanyard-anchor {
  fill: var(--accent-primary);
}

.lanyard-strap-shadow {
  fill: none;
  stroke: rgb(0 0 0 / 0.14);
  stroke-width: 11;
  stroke-linecap: round;
  transform: translate(3px, 4px);
}

.lanyard-strap {
  fill: none;
  stroke: var(--accent-secondary-deep);
  stroke-width: 9;
  stroke-linecap: round;
}

.lanyard-card-wrap {
  position: relative;
  width: min(19rem, calc(100vw - 2.5rem));
  height: 24.5rem;
  cursor: grab;
  touch-action: none;
  transform-style: preserve-3d;
  transform-origin: center top;
  will-change: transform;
}

.lanyard-card-wrap.is-dragging {
  cursor: grabbing;
}

/* Clip métallique */
.lanyard-clip {
  position: absolute;
  top: -1.15rem;
  left: 50%;
  z-index: 4;
  display: flex;
  flex-direction: column;
  align-items: center;
  translate: -50% 0;
  pointer-events: none;
}

.lanyard-clip-ring {
  width: 1.15rem;
  height: 0.75rem;
  border: 2.5px solid var(--ui-border-accented);
  border-radius: 9999px;
}

.lanyard-clip-body {
  width: 1.5rem;
  height: 0.9rem;
  margin-top: -0.2rem;
  border: 1px solid var(--ui-border-accented);
  border-radius: 0.25rem;
  background-color: var(--ui-bg-elevated);
}

/* Faces Recto / Verso */
.lanyard-face {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--ui-border-accented);
  border-radius: 1rem;
  background-color: var(--ui-bg-elevated);
  box-shadow: 0 22px 42px -20px rgb(0 0 0 / 0.28);
  backface-visibility: hidden;
}

.lanyard-face--back {
  transform: rotateY(180deg);
}

.lanyard-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.55rem;
  padding: 0.65rem 1rem 0.75rem;
  background-color: var(--accent-secondary-deep);
  color: #f6f2ea;
}

.lanyard-head--back {
  background-color: var(--accent-primary);
}

.lanyard-slot {
  width: 2.5rem;
  height: 0.35rem;
  border-radius: 9999px;
  background-color: rgb(255 255 255 / 0.32);
}

.lanyard-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.25rem;
}

.lanyard-avatar {
  display: grid;
  place-items: center;
  height: 10.5rem;
  overflow: hidden;
  border: 1px solid var(--ui-border);
  border-radius: 0.75rem;
  background-color: color-mix(in oklab, var(--accent-secondary) 8%, var(--ui-bg));
  background-image:
    linear-gradient(to right, color-mix(in oklab, var(--accent-secondary) 12%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in oklab, var(--accent-secondary) 12%, transparent) 1px, transparent 1px);
  background-size: 22px 22px;
}

.lanyard-initials {
  font-size: 3rem;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: var(--accent-secondary);
}

.lanyard-barcode {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 0.75rem;
  border-top: 1px solid var(--ui-border);
}

.lanyard-bars {
  display: flex;
  align-items: stretch;
  gap: 2px;
  height: 1rem;
}

.lanyard-bars span {
  width: 2px;
  background-color: var(--ui-text-highlighted);
  opacity: 0.65;
}

.lanyard-bars span:nth-child(2n) {
  width: 1px;
}

.lanyard-bars span:nth-child(3n) {
  width: 3px;
  background-color: var(--accent-primary);
  opacity: 0.9;
}

/* Verso stack */
.lanyard-tech {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.38rem 0.55rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.45rem;
  background-color: var(--ui-bg);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--ui-text-highlighted);
}

.lanyard-tech-icon {
  color: var(--tech-color);
}

/* Contrôles sous le badge */
.lanyard-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 19rem;
  margin-top: 1.25rem;
}

.lanyard-mini-btn {
  display: grid;
  place-items: center;
  width: 1.85rem;
  height: 1.85rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
  color: var(--ui-text-muted);
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.3s var(--ease-out-expo);
}

.lanyard-mini-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);

  @media (prefers-reduced-motion: no-preference) {
    transform: rotate(25deg);
  }
}
</style>
