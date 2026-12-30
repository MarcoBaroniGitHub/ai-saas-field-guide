export default defineNuxtConfig({
  css: ['~/assets/tokens.css'],
  runtimeConfig: { appStage: 'local', dataMode: 'synthetic' },
  devtools: { enabled: false }
})
