import type { Ref } from 'vue'

/**
 * Observe les éléments `[data-reveal]` à l'intérieur d'un conteneur
 * et déclenche leur animation d'apparition une seule fois au scroll.
 */
export function useScrollReveal(containerRef: Ref<HTMLElement | undefined>) {
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    const root = containerRef.value
    if (!root) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!targets.length) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !('IntersectionObserver' in window)) {
      for (const el of targets) el.classList.add('is-visible')
      return
    }

    root.classList.add('reveal-ready')

    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer?.unobserve(entry.target)
        }
      }
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' })

    for (const el of targets) observer.observe(el)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
  })
}
