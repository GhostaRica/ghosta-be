import { rename, rm } from 'node:fs/promises'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import type {} from 'vite-ssg'
import { projects } from './src/data/projects.ts'

const pages = ['/', '/projects', ...projects.map((p) => `/projects/${p.slug}`), '/hobbies', '/server', '/sneks']

export default defineConfig({
  plugins: [vue()],
  ssgOptions: {
    // /projects/ripa -> projects/ripa/index.html, which any static web server can serve
    dirStyle: 'nested',
    includedRoutes: () => [...pages, ...pages.map((page) => (page === '/' ? '/nl' : `/nl${page}`)), '/404'],
    async onFinished() {
      await rename('dist/404/index.html', 'dist/404.html')
      await rm('dist/404', { recursive: true })
    },
  },
})
