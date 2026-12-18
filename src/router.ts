import type { RouteRecordRaw, RouterScrollBehavior } from 'vue-router'
import { locales, prefixes } from './i18n'
import HomePage from './pages/HomePage.vue'

const ProjectsPage = () => import('./pages/ProjectsPage.vue')

// Every page exists once per language: /en/projects and /nl/projects
export const routes: RouteRecordRaw[] = [
  ...locales.flatMap((locale): RouteRecordRaw[] => {
    const prefix = prefixes[locale]
    const meta = { locale }
    return [
      { path: prefix, component: HomePage, meta },
      { path: `${prefix}/projects`, component: ProjectsPage, meta },
    ]
  }),
  // The script in index.html sends / to the visitor's language first; this is the fallback
  { path: '/', redirect: prefixes.en },
]

export const scrollBehavior: RouterScrollBehavior = (to, _from, saved) => {
  if (saved) return saved
  if (to.hash) return { el: to.hash }
  return { top: 0 }
}
