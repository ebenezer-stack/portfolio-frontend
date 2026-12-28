// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@pinia/nuxt'
  ],

  devtools: {
    enabled: true
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' }
  },

  css: ['~/assets/css/main.css'],

  ui: {
    eslint: {
      // Classes définies dans les blocs <style scoped> des composants
      ignore: [
        '^(site-header|header-|brand|desktop-nav|nav-|lang-|mobile-|menu-|is-)',
        '^(hero|lanyard-|loader-|cta-|text-link|portrait|footer-mail|clock-)',
        '^(home-section|section-|about-|skill-|timeline-|service-|project-|projects-|featured-|mockup-|view-|index-|filter-|detail-|blog-|post-|contact-|stack-band|marquee-)',
        '^(mask-line|fade-up)$'
      ],
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error'
      }
    }
  },

  routeRules: {
    '/': { prerender: true },
    '/a-propos': { prerender: true },
    '/projets': { prerender: true },
    '/blog': { prerender: true },
    '/contact': { prerender: true }
  },

  compatibilityDate: '2026-06-30',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
