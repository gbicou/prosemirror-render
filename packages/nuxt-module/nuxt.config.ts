import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  alias: {
    '@bicou/prosemirror-render-vue': fileURLToPath(new URL('../vue-plugin/src/index.ts', import.meta.url)),
    '#examples': fileURLToPath(new URL('../../examples', import.meta.url)),
  },

  modules: ['@nuxt/eslint'],
})
