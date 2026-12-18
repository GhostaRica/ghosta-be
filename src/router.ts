import type { RouteRecordRaw, RouterScrollBehavior } from 'vue-router'
import { locales, prefixes } from './i18n'
import HomePage from './pages/HomePage.vue'

// Every page exists once per language: /en/projects and /nl/projects
export const routes: RouteRecordRaw[] = [
  ...locales.map((locale): RouteRecordRaw => ({ path: prefixes[locale], component: HomePage, meta: { locale } })),
  // The script in index.html sends / to the visitor's language first; this is the fallback
  { path: '/', redirect: prefixes.en },
]

export const scrollBehavior: RouterScrollBehavior = (to, _from, saved) => {
  if (saved) return saved
  if (to.hash) return { el: to.hash }
  return { top: 0 }
}
