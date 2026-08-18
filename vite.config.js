import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/fjell/',
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        missions: resolve(__dirname, 'missions.html'),
        volunteer: resolve(__dirname, 'volunteer.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
