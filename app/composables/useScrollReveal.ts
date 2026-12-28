import type { Ref } from 'vue'

/**
 * Observe les éléments `[data-reveal]` à l'intérieur d'un conteneur
 * (y compris ceux ajoutés dynamiquement après un appel API)
 * et déclenche leur animation d'apparition une seule fois au scroll.
 */
export function useScrollReveal(containerRef: Ref<HTMLElement | undefined>) {
  let intersectionObserver: IntersectionObserver | undefined
  let mutationObserver: MutationObserver | undefined

  onMounted(() => {
    const root = containerRef.value
    if (!root) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observed = new WeakSet<HTMLElement>()

    const observeTargets = () => {
      const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
      for (const el of targets) {
        if (observed.has(el)) continue
        observed.add(el)

        if (reducedMotion || !intersectionObserver) {
          el.classList.add('is-visible')
        } else {
          intersectionObserver.observe(el)
        }
      }
    }

    if (reducedMotion || !('IntersectionObserver' in window)) {
      observeTargets()
      return
    }

    root.classList.add('reveal-ready')

    intersectionObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          intersectionObserver?.unobserve(entry.target)
        }
      }
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' })

    observeTargets()

    if ('MutationObserver' in window) {
      mutationObserver = new MutationObserver(() => {
        observeTargets()
      })
      mutationObserver.observe(root, { childList: true, subtree: true })
    }
  })

  onBeforeUnmount(() => {
    intersectionObserver?.disconnect()
    mutationObserver?.disconnect()
  })
}
