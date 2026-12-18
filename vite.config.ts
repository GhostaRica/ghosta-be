import { rename, rm } from 'node:fs/promises'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import type {} from 'vite-ssg'
import { projects } from './src/data/projects.ts'

const pages = ['', '/projects', ...projects.map((p) => `/projects/${p.slug}`), '/hobbies', '/server', '/sneks']

export default defineConfig({
  plugins: [vue()],
  // DevTools then shows each rule's own file and line (BaseButton.vue:53) instead of an anonymous <style> tag
  dev: { sourcemap: { css: true } },
  ssgOptions: {
    // /projects/ripa -> projects/ripa/index.html, which any static web server can serve
    dirStyle: 'nested',
    // / itself shows the English home page until the script in index.html picks the language
    includedRoutes: () => ['/', ...pages.map((page) => `/en${page}`), ...pages.map((page) => `/nl${page}`), '/en/404'],
    async onFinished() {
      await rename('dist/en/404/index.html', 'dist/404.html')
      await rm('dist/en/404', { recursive: true })
    },
  },
})
