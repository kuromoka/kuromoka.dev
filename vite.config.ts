import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    target: 'es2022',
    cssMinify: 'lightningcss',
    rollupOptions: {
      input: {
        index: 'index.html',
        404: '404.html',
      },
    },
  },
})
