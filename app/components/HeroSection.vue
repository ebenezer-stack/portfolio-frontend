<script setup lang="ts">
import { profile } from '~/data/profile'
import { useProfileStore } from '~/stores/profile'
import { useSiteInfoStore } from '~/stores/siteInfo'

const { currentMeta, t } = useI18n()
const profileStore = useProfileStore()
const siteInfo = useSiteInfoStore()

/* ---------- Heure locale en direct ---------- */
const hours = ref('--')
const minutes = ref('--')
let clockTimer: ReturnType<typeof setInterval> | undefined

function updateClock() {
  const formatter = new Intl.DateTimeFormat(currentMeta.value.intl, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: profile.timezone
  })
  const [h, m] = formatter.format(new Date()).split(':')
  hours.value = h ?? '--'
  minutes.value = m ?? '--'
}

let reducedMotion = false

/* ---------- Effet magnétique discret sur le CTA principal ---------- */
const ctaRef = ref<HTMLElement>()

function onCtaMove(event: PointerEvent) {
  if (reducedMotion || event.pointerType !== 'mouse') return
  const el = ctaRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.16
  const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.24
  el.style.setProperty('--cx', `${dx.toFixed(1)}px`)
  el.style.setProperty('--cy', `${dy.toFixed(1)}px`)
}

function onCtaLeave() {
  const el = ctaRef.value
  if (!el) return
  el.style.setProperty('--cx', '0px')
  el.style.setProperty('--cy', '0px')
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  profileStore.fetchPublicProfile()
  siteInfo.fetchSiteInfo()
  updateClock()
  clockTimer = setInterval(updateClock, 15_000)
})

onBeforeUnmount(() => {
  clearInterval(clockTimer)
})
</script>

<template>
  <section class="hero">
    <div
      class="hero-pattern"
      aria-hidden="true"
    />
    <UContainer class="relative flex flex-1 flex-col justify-between gap-10">
      <div class="hero-grid">
        <div class="hero-copy">
          <div
            class="hero-kicker fade-up"
            style="--delay: 0.08s"
          >
            <span
              class="hero-kicker-line"
              aria-hidden="true"
            />
            <span>{{ profile.fullName }}</span>
          </div>

          <h1 class="hero-title mt-5">
            <span
              v-for="(line, i) in t.profile.headline"
              :key="line"
              class="mask-line"
            >
              <span
                :class="{ 'hero-title-accent': i === 1 }"
                :style="{ '--delay': `${0.18 + i * 0.12}s` }"
              >{{ line }}</span>
            </span>
          </h1>

          <p
            class="fade-up mt-6 max-w-xl text-base/relaxed text-muted sm:text-lg/relaxed"
            style="--delay: 0.44s"
          >
            {{ t.profile.intro }}
          </p>

          <div
            class="fade-up mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"
            style="--delay: 0.56s"
          >
            <span
              ref="ctaRef"
              class="cta-magnetic"
              @pointermove="onCtaMove"
              @pointerleave="onCtaLeave"
            >
              <NuxtLink
                to="/projets"
                class="cta-primary"
              >
                <span class="cta-roll">
                  <span class="cta-roll-text">{{ t.hero.ctaProjects }}</span>
                  <span
                    class="cta-roll-text cta-roll-clone"
                    aria-hidden="true"
                  >{{ t.hero.ctaProjects }}</span>
                </span>
                <UIcon
                  name="i-lucide-arrow-right"
                  class="cta-arrow size-4"
                />
              </NuxtLink>
            </span>

            <NuxtLink
              to="/contact"
              class="text-link text-sm font-medium text-highlighted"
            >
              {{ t.hero.ctaContact }}
            </NuxtLink>

            <a
              v-if="profileStore.cvUrl"
              :href="profileStore.cvUrl"
              :download="profile.cvFileName"
              target="_blank"
              rel="noopener"
              class="text-link inline-flex items-center gap-1.5 text-sm font-medium text-muted"
            >
              <UIcon
                name="i-lucide-download"
                class="size-3.5"
              />
              {{ t.hero.ctaCv }}
            </a>
          </div>
        </div>

        <HeroLanyardBadge />
      </div>

      <div>
        <div
          class="hero-divider"
          aria-hidden="true"
        />
        <dl class="hero-meta">
          <div
            v-if="siteInfo.address"
            class="fade-up"
            style="--delay: 0.62s"
          >
            <dt>{{ t.hero.location }}</dt>
            <dd>{{ siteInfo.address }}</dd>
          </div>
          <div
            class="fade-up"
            style="--delay: 0.68s"
          >
            <dt>{{ t.hero.localTime }}</dt>
            <dd class="tabular-nums">
              {{ hours }}<span class="clock-colon">:</span>{{ minutes }}
            </dd>
          </div>
          <div
            v-if="siteInfo.email"
            class="fade-up"
            style="--delay: 0.74s"
          >
            <dt>{{ t.hero.email }}</dt>
            <dd>
              <a
                :href="`mailto:${siteInfo.email}`"
                class="text-link"
              >{{ siteInfo.email }}</a>
            </dd>
          </div>
          <div
            v-if="siteInfo.socials.length"
            class="fade-up"
            style="--delay: 0.8s"
          >
            <dt>{{ t.hero.socials }}</dt>
            <dd class="flex flex-wrap gap-x-4">
              <a
                v-for="social in siteInfo.socials"
                :key="social.label"
                :href="social.to"
                target="_blank"
                rel="noopener"
                class="text-link"
              >{{ social.label }}</a>
            </dd>
          </div>
        </dl>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  min-height: 100svh;
  padding-top: 6rem;
  padding-bottom: 2.5rem;
  overflow: clip;
  isolation: isolate;
}

/* Motif de points animé qui glisse doucement en arrière-plan */
.hero-pattern {
  position: absolute;
  inset: -28px;
  z-index: -1;
  pointer-events: none;
  background-image: radial-gradient(
    color-mix(in oklab, var(--accent-secondary) 28%, transparent) 1.3px,
    transparent 1.3px
  );
  background-size: 28px 28px;
  mask-image: radial-gradient(ellipse 85% 75% at 55% 40%, #000 35%, transparent 88%);

  @media (prefers-reduced-motion: no-preference) {
    animation: hero-pattern-move 22s linear infinite;
  }
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  flex: 1;
  align-items: center;
  gap: 2rem;
  padding-block: 0.75rem 1.5rem;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 25rem);
    gap: 4rem;
    padding-block: 1.5rem;
  }
}

.hero-copy {
  min-width: 0;
  max-width: 40rem;
}

/* Kicker éditorial sobre avec filet animé */
.hero-kicker {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ui-text-muted);
}

.hero-kicker-line {
  width: 2.25rem;
  height: 2px;
  background-color: var(--accent-primary);
  transform-origin: left;

  @media (prefers-reduced-motion: no-preference) {
    animation: line-draw 0.85s var(--ease-out-expo) 0.1s both;
  }
}

.hero-title {
  font-size: clamp(2rem, 3.8vw, 3.35rem);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.035em;
  color: var(--ui-text-highlighted);
}

.hero-title-accent {
  color: var(--accent-secondary);
}

/* CTA principal magnétique avec texte qui roule au survol */
.cta-magnetic {
  --cx: 0px;
  --cy: 0px;
  display: inline-block;

  @media (prefers-reduced-motion: no-preference) {
    transform: translate3d(var(--cx), var(--cy), 0);
    transition: transform 0.45s var(--ease-out-expo);
  }
}

.cta-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.8rem 1.45rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #ffffff;
  background-color: var(--accent-primary);
  transition: background-color 0.25s ease;
}

.cta-primary:hover {
  background-color: var(--accent-primary-hover);
}

.cta-roll {
  position: relative;
  display: block;
  overflow: clip;
  line-height: 1.25;
}

.cta-roll-text {
  display: block;

  @media (prefers-reduced-motion: no-preference) {
    transition: transform 0.5s var(--ease-out-expo);
  }
}

.cta-roll-clone {
  position: absolute;
  inset: 0;
  transform: translateY(115%);
}

.cta-arrow {
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 0.45s var(--ease-out-expo);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .cta-primary:hover .cta-roll-text:first-child {
    transform: translateY(-115%);
  }

  .cta-primary:hover .cta-roll-clone {
    transform: translateY(0);
  }

  .cta-primary:hover .cta-arrow {
    transform: translateX(4px);
  }
}

/* Lien texte souligné, le trait se redessine au survol */
.text-link {
  position: relative;
  display: inline-block;
  transition: color 0.25s ease;
}

.text-link:hover {
  color: var(--accent-primary);
}

.text-link::after {
  content: '';
  position: absolute;
  inset: auto 0 -0.125rem;
  height: 1px;
  background: var(--accent-primary);
  transform-origin: left;
}

.text-link:hover::after {
  @media (prefers-reduced-motion: no-preference) {
    animation: redraw 0.65s var(--ease-out-expo);
  }
}

/* Portrait avec cadre architectural décalé et parallaxe */
.hero-figure {
  --px: 0;
  --py: 0;
  width: min(100%, 21rem);
  justify-self: start;

  @media (min-width: 1024px) {
    justify-self: end;
  }
}

.portrait-stage {
  position: relative;
}

.portrait-ring {
  position: absolute;
  top: -1.5rem;
  right: -1.5rem;
  width: 5.5rem;
  height: 5.5rem;
  border: 1.5px dashed color-mix(in oklab, var(--accent-primary) 55%, transparent);
  border-radius: 50%;
  pointer-events: none;

  @media (prefers-reduced-motion: no-preference) {
    animation: slow-spin 26s linear infinite;
  }
}

.portrait-offset {
  position: absolute;
  inset: 0.65rem -0.65rem -0.65rem 0.65rem;
  border: 1.5px solid color-mix(in oklab, var(--accent-primary) 65%, transparent);
  background-color: var(--accent-primary-soft);
  border-radius: 0.75rem;
  pointer-events: none;

  @media (prefers-reduced-motion: no-preference) {
    transform: translate3d(calc(var(--px) * -12px), calc(var(--py) * -12px), 0);
    transition: transform 0.7s var(--ease-out-expo);
    animation: offset-in 1.1s var(--ease-out-expo) 0.45s both;
  }
}

.portrait {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border: 1px solid var(--ui-border);
  border-radius: 0.75rem;
  background-color: color-mix(in oklab, var(--accent-secondary) 8%, var(--ui-bg-elevated));

  @media (prefers-reduced-motion: no-preference) {
    transform: translate3d(calc(var(--px) * 10px), calc(var(--py) * 10px), 0);
    transition: transform 0.7s var(--ease-out-expo);
    animation: reveal 1.15s var(--ease-out-expo) 0.25s both;
  }
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;

  @media (prefers-reduced-motion: no-preference) {
    animation: settle 1.6s var(--ease-out-expo) 0.25s both;
    transition: scale 0.8s var(--ease-out-expo);
  }
}

.portrait:hover .portrait-img {
  @media (prefers-reduced-motion: no-preference) {
    scale: 1.03;
  }
}

.portrait-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  height: 100%;
  background-image:
    linear-gradient(to right, color-mix(in oklab, var(--accent-secondary) 12%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in oklab, var(--accent-secondary) 12%, transparent) 1px, transparent 1px);
  background-size: 28px 28px;
}

.portrait-initials {
  font-size: 3rem;
  font-weight: 600;
  letter-spacing: -0.04em;
  color: var(--accent-secondary);
}

.portrait-hint {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--ui-text-dimmed);
}

/* Ligne de séparation animée */
.hero-divider {
  height: 1px;
  background-color: var(--ui-border);
  transform-origin: left;

  @media (prefers-reduced-motion: no-preference) {
    animation: line-draw 1s var(--ease-out-expo) 0.5s both;
  }
}

/* Infos en bas du hero */
.hero-meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem 2rem;
  padding-top: 1.25rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.hero-meta dt {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ui-text-dimmed);
}

.hero-meta dd {
  margin-top: 0.375rem;
  font-size: 0.875rem;
  color: var(--ui-text-highlighted);
  overflow-wrap: anywhere;
}

.clock-colon {
  color: var(--accent-primary);

  @media (prefers-reduced-motion: no-preference) {
    animation: tick 2s steps(2, jump-none) infinite;
  }
}

@keyframes tick {
  50% {
    opacity: 0.25;
  }
}

@keyframes redraw {
  from {
    transform: scaleX(0);
  }
}

@keyframes reveal {
  from {
    clip-path: inset(100% 0 0 0);
  }

  to {
    clip-path: inset(0);
  }
}

@keyframes offset-in {
  from {
    opacity: 0;
    transform: translate3d(-10px, -10px, 0);
  }
}

@keyframes settle {
  from {
    transform: scale(1.12);
  }
}

@keyframes line-draw {
  from {
    transform: scaleX(0);
  }
}

@keyframes hero-pattern-move {
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    transform: translate3d(28px, 28px, 0);
  }
}

@keyframes slow-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
