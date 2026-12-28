<script setup lang="ts">
import { profile } from '~/data/profile'

const route = useRoute()
const { locale, locales, t, setLocale } = useI18n()

const navLinks = computed(() => [
  { label: t.value.nav.home, to: '/' },
  { label: t.value.nav.projects, to: '/projets' },
  { label: t.value.nav.about, to: '/a-propos' },
  { label: t.value.nav.blog, to: '/blog' },
  { label: t.value.nav.contact, to: '/contact' }
])

const open = ref(false)
const scrolled = ref(false)
const scrollProgress = ref(0)

function isActive(to: string) {
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(`${to}/`)
}

function onScroll() {
  scrolled.value = window.scrollY > 12
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false
}

watch(() => route.path, () => {
  open.value = false
})

watch(open, (value) => {
  document.documentElement.style.overflow = value ? 'hidden' : ''
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <header
    class="site-header"
    :class="{ 'is-scrolled': scrolled, 'is-open': open }"
  >
    <UContainer class="header-inner flex h-16 items-center justify-between gap-4">
      <NuxtLink
        to="/"
        class="brand"
      >
        <span class="font-semibold tracking-tight text-highlighted">
          {{ profile.shortName }}<span class="brand-dot">.</span>
        </span>
        <span class="brand-role hidden text-muted xl:inline">
          {{ t.profile.role }}
        </span>
      </NuxtLink>

      <nav
        class="desktop-nav"
        :aria-label="t.nav.mainAria"
      >
        <ul class="flex items-center gap-6 lg:gap-7">
          <li
            v-for="link in navLinks"
            :key="link.to"
          >
            <NuxtLink
              :to="link.to"
              class="nav-link"
              :class="{ 'is-active': isActive(link.to) }"
            >
              <span class="nav-link-inner">
                <span class="nav-link-text">{{ link.label }}</span>
                <span
                  class="nav-link-text nav-link-clone"
                  aria-hidden="true"
                >{{ link.label }}</span>
              </span>
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <!-- Sélecteur de langue FR / EN / 中文 -->
        <div
          class="lang-switcher hidden sm:inline-flex"
          role="group"
          :aria-label="t.nav.langAria"
        >
          <button
            v-for="item in locales"
            :key="item.code"
            type="button"
            class="lang-btn"
            :class="{ 'is-active': locale === item.code }"
            :aria-pressed="locale === item.code"
            :title="item.name"
            @click="setLocale(item.code)"
          >
            {{ item.short }}
          </button>
        </div>

        <UColorModeButton
          color="neutral"
          variant="ghost"
        />

        <button
          type="button"
          class="menu-button"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          @click="open = !open"
        >
          <span class="menu-label">{{ open ? t.nav.close : t.nav.menu }}</span>
          <span
            class="menu-icon"
            aria-hidden="true"
          >
            <span />
            <span />
          </span>
        </button>
      </div>
    </UContainer>

    <Transition name="overlay">
      <div
        v-if="open"
        id="mobile-menu"
        class="mobile-menu"
      >
        <UContainer class="flex h-full flex-col justify-between pt-28 pb-10">
          <nav :aria-label="t.nav.mobileAria">
            <ul class="flex flex-col gap-2">
              <li
                v-for="(link, i) in navLinks"
                :key="link.to"
                class="mask-line"
              >
                <NuxtLink
                  :to="link.to"
                  class="mobile-link"
                  :class="{ 'is-active': isActive(link.to) }"
                  :style="{ '--delay': `${0.12 + i * 0.05}s` }"
                >
                  <span class="nav-index">0{{ i + 1 }}</span>
                  {{ link.label }}
                </NuxtLink>
              </li>
            </ul>
          </nav>

          <div
            class="fade-up flex flex-col gap-5 text-sm text-muted"
            style="--delay: 0.42s"
          >
            <div
              class="lang-switcher w-fit"
              role="group"
              :aria-label="t.nav.langAria"
            >
              <button
                v-for="item in locales"
                :key="item.code"
                type="button"
                class="lang-btn"
                :class="{ 'is-active': locale === item.code }"
                :aria-pressed="locale === item.code"
                @click="setLocale(item.code)"
              >
                {{ item.name }}
              </button>
            </div>

            <div class="flex flex-col gap-2">
              <a
                :href="`mailto:${profile.email}`"
                class="text-base text-highlighted"
              >{{ profile.email }}</a>
              <ul class="flex gap-5">
                <li
                  v-for="social in profile.socials"
                  :key="social.label"
                >
                  <a
                    :href="social.to"
                    target="_blank"
                    rel="noopener"
                  >{{ social.label }}</a>
                </li>
              </ul>
            </div>
          </div>
        </UContainer>
      </div>
    </Transition>

    <div
      class="header-progress"
      aria-hidden="true"
      :style="{ transform: `scaleX(${scrollProgress})` }"
    />
  </header>
</template>

<style scoped>
.site-header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  background-color: color-mix(in oklab, var(--ui-bg) 82%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid transparent;
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease;
}

.site-header.is-scrolled {
  background-color: color-mix(in oklab, var(--ui-bg) 92%, transparent);
  border-color: var(--ui-border);
}

.site-header.is-open {
  background-color: var(--ui-bg);
  border-color: transparent;
}

.header-inner {
  @media (prefers-reduced-motion: no-preference) {
    animation: fade-down 0.8s var(--ease-out-expo) both;
  }
}

.header-progress {
  position: absolute;
  inset: auto 0 -1px;
  height: 2px;
  background-color: var(--accent-primary);
  transform-origin: left;
  pointer-events: none;
}

/* Marque */
.brand {
  display: inline-flex;
  align-items: baseline;
  gap: 0.75rem;
  font-size: 0.9375rem;
}

.brand-role {
  position: relative;
  padding-left: 0.75rem;
  font-size: 0.875rem;
}

.brand-dot {
  color: var(--accent-primary);
}

.brand-role::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 1px;
  height: 0.85em;
  translate: 0 -50%;
  background: var(--ui-border-accented);
}

/* Navigation desktop */
.desktop-nav {
  display: none;

  @media (min-width: 768px) {
    display: block;
  }
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding-block: 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ui-text-muted);
  transition: color 0.2s ease;
}

.nav-link-inner {
  position: relative;
  display: block;
  overflow: clip;
  line-height: 1.35;
}

.nav-link-text {
  display: block;

  @media (prefers-reduced-motion: no-preference) {
    transition: transform 0.45s var(--ease-out-expo);
  }
}

.nav-link-clone {
  position: absolute;
  inset: 0;
  color: var(--accent-primary);
  transform: translateY(105%);
}

@media (prefers-reduced-motion: no-preference) {
  .nav-link:hover .nav-link-text:first-child {
    transform: translateY(-105%);
  }

  .nav-link:hover .nav-link-clone {
    transform: translateY(0);
  }
}

.nav-link::after {
  content: '';
  position: absolute;
  inset: auto 0 -0.125rem;
  height: 1.5px;
  background: var(--accent-primary);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.5s var(--ease-out-expo);
}

.nav-link:hover,
.nav-link.is-active {
  color: var(--ui-text-highlighted);
}

.nav-link.is-active::after {
  transform: scaleX(1);
  transform-origin: left;
}

.nav-index {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 400;
  color: var(--ui-text-dimmed);
}

/* Sélecteur de langue */
.lang-switcher {
  align-items: center;
  gap: 0.125rem;
  padding: 0.2rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg-elevated);
}

.lang-btn {
  padding: 0.25rem 0.55rem;
  border-radius: 9999px;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 500;
  color: var(--ui-text-muted);
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.lang-btn:hover {
  color: var(--ui-text-highlighted);
}

.lang-btn.is-active {
  background-color: var(--accent-primary);
  color: #ffffff;
}

/* Bouton menu mobile */
.menu-button {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  height: 2.25rem;
  padding-inline: 0.75rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ui-text-highlighted);
  cursor: pointer;
  transition: background-color 0.2s ease;

  @media (min-width: 768px) {
    display: none;
  }
}

.menu-button:hover {
  background-color: var(--ui-bg-elevated);
}

.menu-icon {
  position: relative;
  width: 1.125rem;
  height: 0.5rem;
}

.menu-icon span {
  position: absolute;
  left: 0;
  width: 100%;
  height: 1.5px;
  background: currentColor;
  transition:
    top 0.4s var(--ease-out-expo),
    rotate 0.4s var(--ease-out-expo);
}

.menu-icon span:first-child {
  top: 0;
}

.menu-icon span:last-child {
  top: calc(100% - 1.5px);
}

.is-open .menu-icon span:first-child,
.is-open .menu-icon span:last-child {
  top: calc(50% - 0.75px);
}

.is-open .menu-icon span:first-child {
  rotate: 45deg;
}

.is-open .menu-icon span:last-child {
  rotate: -45deg;
}

/* Menu mobile plein écran */
.mobile-menu {
  position: fixed;
  inset: 0;
  z-index: -1;
  height: 100svh;
  background-color: var(--ui-bg);
  clip-path: inset(0);

  @media (min-width: 768px) {
    display: none;
  }
}

.mobile-link {
  display: flex;
  align-items: baseline;
  gap: 1rem;
  padding-block: 0.25rem;
  font-size: clamp(2rem, 10vw, 3.25rem);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: var(--ui-text-muted);
  transition: color 0.2s ease;
}

.mobile-link:hover,
.mobile-link.is-active {
  color: var(--ui-text-highlighted);
}

.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 0.3s ease;
}

.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .overlay-enter-active,
  .overlay-leave-active {
    transition: clip-path 0.65s var(--ease-out-expo);
  }

  .overlay-enter-from,
  .overlay-leave-to {
    opacity: 1;
    clip-path: inset(0 0 100% 0);
  }
}

@keyframes fade-down {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
}
</style>
