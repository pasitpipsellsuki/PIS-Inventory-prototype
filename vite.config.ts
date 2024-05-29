import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) =>
            [
              'ssk-theme-provider',
              'ssk-i18n-provider',
              'ssk-toast-provider',
              'ssk-image',
              'ssk-input',
              'ssk-button',
              'ssk-icon',
              'ssk-text',
              'ssk-toast',
              'ssk-toggle',
              'ssk-modal'
            ].includes(tag)
        }
      }
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
