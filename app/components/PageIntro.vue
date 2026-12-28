<script setup lang="ts">
defineProps<{
  eyebrow: string
  title: string
  description?: string
}>()
</script>

<template>
  <section class="pt-36 pb-16 md:pt-44">
    <UContainer>
      <p class="fade-up font-mono text-xs tracking-widest text-dimmed uppercase">
        {{ eyebrow }}
      </p>

      <h1 class="mt-4 text-[clamp(3rem,10vw,7.5rem)]/[0.95] font-semibold tracking-[-0.05em] text-highlighted">
        <span class="mask-line">
          <span style="--delay: 0.1s">{{ title }}</span>
        </span>
      </h1>

      <p
        v-if="description"
        class="fade-up mt-8 max-w-xl text-lg/relaxed text-muted"
        style="--delay: 0.35s"
      >
        {{ description }}
      </p>

      <div
        class="fade-up"
        style="--delay: 0.45s"
      >
        <slot />
      </div>
    </UContainer>
  </section>
</template>
