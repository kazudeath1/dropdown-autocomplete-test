import Aura from '@primevue/themes/aura'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@primevue/nuxt-module'],
  app: {
    baseURL: '/dropdown-autocomplete-test/',
    head: {
      title: 'PrimeVue: AutoComplete vs Select (editable) 比較',
      meta: [
        { name: 'description', content: 'PrimeVue の AutoComplete と Select (editable) の動作比較デモ' },
        { property: 'og:title', content: 'PrimeVue: AutoComplete vs Select (editable) 比較' },
        { property: 'og:description', content: 'PrimeVue の AutoComplete と Select (editable) の動作比較デモ' },
        { property: 'og:image', content: 'https://kazudeath1.github.io/dropdown-autocomplete-test/ogp.png' },
        { property: 'og:url', content: 'https://kazudeath1.github.io/dropdown-autocomplete-test/' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
    },
  },
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
  },
  primevue: {
    options: {
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: '.force-dark',
          cssLayer: {
            name: 'primevue',
            order: 'tailwind-base, primevue, tailwind-utilities',
          },
        },
      },
    },
  },
})
