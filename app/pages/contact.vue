<script setup lang="ts">
import axios from 'axios'
import { profile } from '~/data/profile'
import { useSiteInfoStore } from '~/stores/siteInfo'

const { currentMeta, t } = useI18n()
const siteInfo = useSiteInfoStore()

useSeoMeta({
  title: () => t.value.contactPage.seoTitle,
  description: () => t.value.contactPage.intro
})

const selectedTypeIndex = ref(0)
const selectedType = computed(() =>
  t.value.contactPage.projectTypes[selectedTypeIndex.value] ?? t.value.contactPage.projectTypes[0]!
)

const form = reactive({
  name: '',
  email: '',
  phone: '',
  message: ''
})

const errors = reactive({
  name: '',
  email: '',
  message: ''
})

const submitError = ref('')
const submitting = ref(false)
const submitted = ref(false)
const copied = ref(false)

/* ---------- Heure locale en direct (Lomé) ---------- */
const localTime = ref('--:--')
let clockTimer: ReturnType<typeof setInterval> | undefined

function updateClock() {
  const formatter = new Intl.DateTimeFormat(currentMeta.value.intl, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: profile.timezone
  })
  localTime.value = formatter.format(new Date())
}

async function copyEmail() {
  if (!siteInfo.email) return
  try {
    await navigator.clipboard.writeText(siteInfo.email)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2200)
  } catch {
    window.location.href = `mailto:${siteInfo.email}`
  }
}

function validate() {
  errors.name = form.name.trim().length >= 2 ? '' : t.value.contactPage.errorName
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ? ''
    : t.value.contactPage.errorEmail
  errors.message = form.message.trim().length >= 15
    ? ''
    : t.value.contactPage.errorMessage
  return !errors.name && !errors.email && !errors.message
}

async function onSubmit() {
  submitError.value = ''
  if (!validate()) return
  submitting.value = true
  try {
    await axios.post('/messages', {
      expediteur: form.name.trim(),
      email: form.email.trim(),
      telephone: form.phone.trim() || null,
      objet: selectedType.value,
      contenu: form.message.trim()
    })
    submitted.value = true
  } catch (err: unknown) {
    const apiMessage = axios.isAxiosError(err)
      ? (err.response?.data as { message?: string } | undefined)?.message
      : undefined
    submitError.value = apiMessage || t.value.contactPage.errorSubmit
  } finally {
    submitting.value = false
  }
}

function resetForm() {
  form.name = ''
  form.email = ''
  form.phone = ''
  selectedTypeIndex.value = 0
  form.message = ''
  submitError.value = ''
  submitted.value = false
}

onMounted(() => {
  siteInfo.fetchSiteInfo()
  updateClock()
  clockTimer = setInterval(updateClock, 15_000)
})

onBeforeUnmount(() => clearInterval(clockTimer))
</script>

<template>
  <div class="contact-page">
    <section class="contact-hero">
      <div
        class="contact-pattern"
        aria-hidden="true"
      />
      <UContainer class="relative">
        <p class="section-eyebrow fade-up">
          <span class="section-index">01</span>
          {{ t.contactPage.eyebrow }}
        </p>

        <h1 class="contact-title mt-5">
          <span class="mask-line">
            <span style="--delay: 0.1s">{{ t.contactPage.titleLine1 }}</span>
          </span>
          <span class="mask-line">
            <span
              class="contact-title-accent"
              style="--delay: 0.2s"
            >{{ t.contactPage.titleLine2 }}</span>
          </span>
        </h1>

        <p
          class="fade-up mt-6 max-w-2xl text-base/relaxed text-muted sm:text-lg/relaxed"
          style="--delay: 0.34s"
        >
          {{ t.contactPage.intro }}
        </p>
      </UContainer>
    </section>

    <section class="border-t border-default py-16">
      <UContainer>
        <div class="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <!-- Colonne informations directes -->
          <aside class="space-y-6 lg:col-span-5">
            <div
              v-if="siteInfo.email"
              class="contact-info-card"
            >
              <p class="font-mono text-xs tracking-wider text-dimmed uppercase">
                {{ t.contactPage.directEmail }}
              </p>
              <a
                :href="`mailto:${siteInfo.email}`"
                class="contact-email mt-2 block text-xl font-semibold tracking-tight text-highlighted"
              >
                {{ siteInfo.email }}
              </a>
              <button
                type="button"
                class="contact-copy mt-4"
                @click="copyEmail"
              >
                <UIcon
                  :name="copied ? 'i-lucide-check' : 'i-lucide-copy'"
                  class="size-3.5"
                />
                <span>{{ copied ? t.contactPage.copiedAddress : t.contactPage.copyAddress }}</span>
              </button>
            </div>

            <div class="contact-info-card space-y-5">
              <div>
                <p class="font-mono text-xs tracking-wider text-dimmed uppercase">
                  {{ t.contactPage.locationTitle }}
                </p>
                <p
                  v-if="siteInfo.address"
                  class="mt-2 text-base font-medium text-highlighted"
                >
                  {{ siteInfo.address }}
                </p>
                <p class="mt-0.5 font-mono text-xs text-muted tabular-nums">
                  {{ t.contactPage.currentTime }} : {{ localTime }} (UTC+0)
                </p>
              </div>

              <div
                v-if="siteInfo.socials.length"
                class="border-t border-default pt-5"
              >
                <p class="font-mono text-xs tracking-wider text-dimmed uppercase">
                  {{ t.contactPage.socialsTitle }}
                </p>
                <ul class="mt-3 flex flex-wrap gap-2.5">
                  <li
                    v-for="social in siteInfo.socials"
                    :key="social.label"
                  >
                    <a
                      :href="social.to"
                      target="_blank"
                      rel="noopener"
                      class="contact-social-link"
                    >
                      <span>{{ social.label }}</span>
                      <UIcon
                        name="i-lucide-arrow-up-right"
                        class="size-3.5"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </aside>

          <!-- Colonne formulaire -->
          <div class="lg:col-span-7">
            <div class="contact-form-card">
              <Transition
                name="projects-grid"
                mode="out-in"
              >
                <div
                  v-if="submitted"
                  key="success"
                  class="py-8"
                >
                  <span class="contact-success-icon">
                    <UIcon
                      name="i-lucide-check"
                      class="size-5"
                    />
                  </span>
                  <h2 class="mt-5 text-2xl font-semibold tracking-tight text-highlighted">
                    {{ t.contactPage.successTitle }} {{ form.name }}.
                  </h2>
                  <p class="mt-3 max-w-lg text-sm/relaxed text-muted">
                    {{ t.contactPage.successTextBefore }} « {{ selectedType }} » {{ t.contactPage.successTextMiddle }} <strong class="text-highlighted">{{ form.email }}</strong>.
                  </p>
                  <div class="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      class="contact-submit"
                      @click="resetForm"
                    >
                      {{ t.contactPage.sendAnother }}
                    </button>
                    <a
                      :href="`mailto:${siteInfo.email || profile.email}?subject=${encodeURIComponent(selectedType)}&body=${encodeURIComponent(form.message)}`"
                      class="contact-copy"
                    >
                      {{ t.contactPage.openMailClient }}
                    </a>
                  </div>
                </div>

                <form
                  v-else
                  key="form"
                  class="space-y-6"
                  novalidate
                  @submit.prevent="onSubmit"
                >
                  <div>
                    <p class="contact-label">
                      {{ t.contactPage.needType }}
                    </p>
                    <div class="mt-2.5 flex flex-wrap gap-2">
                      <button
                        v-for="(type, idx) in t.contactPage.projectTypes"
                        :key="type"
                        type="button"
                        class="contact-type-pill"
                        :class="{ 'is-active': selectedTypeIndex === idx }"
                        @click="selectedTypeIndex = idx"
                      >
                        {{ type }}
                      </button>
                    </div>
                  </div>

                  <div class="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        for="contact-name"
                        class="contact-label"
                      >{{ t.contactPage.fullName }}</label>
                      <input
                        id="contact-name"
                        v-model="form.name"
                        type="text"
                        autocomplete="name"
                        :placeholder="t.contactPage.namePlaceholder"
                        class="contact-input mt-2"
                        :aria-invalid="Boolean(errors.name)"
                      >
                      <p
                        v-if="errors.name"
                        class="contact-error mt-1.5"
                      >
                        {{ errors.name }}
                      </p>
                    </div>

                    <div>
                      <label
                        for="contact-email"
                        class="contact-label"
                      >{{ t.contactPage.emailLabel }}</label>
                      <input
                        id="contact-email"
                        v-model="form.email"
                        type="email"
                        autocomplete="email"
                        :placeholder="t.contactPage.emailPlaceholder"
                        class="contact-input mt-2"
                        :aria-invalid="Boolean(errors.email)"
                      >
                      <p
                        v-if="errors.email"
                        class="contact-error mt-1.5"
                      >
                        {{ errors.email }}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label
                      for="contact-phone"
                      class="contact-label"
                    >{{ t.contactPage.phoneLabel }}</label>
                    <input
                      id="contact-phone"
                      v-model="form.phone"
                      type="tel"
                      autocomplete="tel"
                      :placeholder="t.contactPage.phonePlaceholder"
                      class="contact-input mt-2"
                    >
                  </div>

                  <div>
                    <label
                      for="contact-message"
                      class="contact-label"
                    >{{ t.contactPage.messageLabel }}</label>
                    <textarea
                      id="contact-message"
                      v-model="form.message"
                      rows="5"
                      :placeholder="t.contactPage.messagePlaceholder"
                      class="contact-input mt-2 resize-y"
                      :aria-invalid="Boolean(errors.message)"
                    />
                    <p
                      v-if="errors.message"
                      class="contact-error mt-1.5"
                    >
                      {{ errors.message }}
                    </p>
                  </div>

                  <p
                    v-if="submitError"
                    role="alert"
                    class="contact-error"
                  >
                    {{ submitError }}
                  </p>

                  <div class="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p class="text-xs text-dimmed">
                      {{ t.contactPage.responseHint }}
                    </p>
                    <button
                      type="submit"
                      class="contact-submit group"
                      :disabled="submitting"
                    >
                      <span>{{ submitting ? t.contactPage.submitting : t.contactPage.submit }}</span>
                      <UIcon
                        name="i-lucide-arrow-right"
                        class="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </form>
              </Transition>
            </div>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>

<style scoped>
.contact-hero {
  position: relative;
  padding-top: 8.5rem;
  padding-bottom: 4rem;
  overflow: clip;
  isolation: isolate;
}

.contact-pattern {
  position: absolute;
  inset: -28px;
  z-index: -1;
  pointer-events: none;
  background-image: radial-gradient(
    color-mix(in oklab, var(--accent-secondary) 24%, transparent) 1.25px,
    transparent 1.25px
  );
  background-size: 28px 28px;
  mask-image: radial-gradient(ellipse 80% 75% at 50% 30%, #000 35%, transparent 88%);

  @media (prefers-reduced-motion: no-preference) {
    animation: pattern-drift 26s linear infinite;
  }
}

.contact-title {
  font-size: clamp(2.1rem, 4.2vw, 3.5rem);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.035em;
  color: var(--ui-text-highlighted);
}

.contact-title-accent {
  color: var(--accent-secondary);
}

.contact-info-card,
.contact-form-card {
  padding: 1.75rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.875rem;
  background-color: var(--ui-bg-elevated);

  @media (min-width: 640px) {
    padding: 2rem;
  }
}

.contact-email {
  transition: color 0.2s ease;
  overflow-wrap: anywhere;
}

.contact-email:hover {
  color: var(--accent-primary);
}

.contact-copy {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.9rem;
  border: 1px solid var(--ui-border-accented);
  border-radius: 9999px;
  background-color: var(--ui-bg);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--ui-text-highlighted);
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.contact-copy:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.contact-social-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.8rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--ui-text-highlighted);
  transition: border-color 0.25s ease, color 0.25s ease, transform 0.3s var(--ease-out-expo);
}

.contact-social-link:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-2px);
  }
}

/* Formulaire */
.contact-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--ui-text-muted);
}

.contact-type-pill {
  padding: 0.45rem 0.9rem;
  border: 1px solid var(--ui-border);
  border-radius: 9999px;
  background-color: var(--ui-bg);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--ui-text-muted);
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.contact-type-pill:hover {
  border-color: var(--accent-primary);
  color: var(--ui-text-highlighted);
}

.contact-type-pill.is-active {
  border-color: var(--accent-secondary);
  background-color: var(--accent-secondary);
  color: #ffffff;
}

.contact-input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid var(--ui-border-accented);
  border-radius: 0.625rem;
  background-color: var(--ui-bg);
  font-size: 0.9375rem;
  color: var(--ui-text-highlighted);
  outline: none;
  transition: border-color 0.2s ease;
}

.contact-input::placeholder {
  color: var(--ui-text-dimmed);
}

.contact-input:focus {
  border-color: var(--accent-primary);
}

.contact-error {
  font-size: 0.75rem;
  color: var(--accent-primary);
}

.contact-submit {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.8rem 1.5rem;
  border-radius: 9999px;
  background-color: var(--accent-primary);
  font-size: 0.875rem;
  font-weight: 500;
  color: #ffffff;
  cursor: pointer;
  transition: background-color 0.25s ease, transform 0.35s var(--ease-out-expo), opacity 0.2s ease;
}

.contact-submit:hover:not(:disabled) {
  background-color: var(--accent-primary-hover);

  @media (prefers-reduced-motion: no-preference) {
    transform: translateY(-2px);
  }
}

.contact-submit:disabled {
  opacity: 0.65;
  cursor: wait;
}

.contact-success-icon {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 9999px;
  background-color: var(--accent-secondary-soft);
  color: var(--accent-secondary);
}

.projects-grid-enter-active,
.projects-grid-leave-active {
  transition: opacity 0.25s ease;
}

.projects-grid-enter-from,
.projects-grid-leave-to {
  opacity: 0;
}
</style>
