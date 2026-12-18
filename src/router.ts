import type { RouteRecordRaw, RouterScrollBehavior } from 'vue-router'
import { findProject } from './data/projects'
import { locales, prefixes } from './i18n'
import HomePage from './pages/HomePage.vue'

const ProjectsPage = () => import('./pages/ProjectsPage.vue')
const ProjectPage = () => import('./pages/ProjectPage.vue')
const ServerPage = () => import('./pages/ServerPage.vue')
const HobbiesPage = () => import('./pages/HobbiesPage.vue')
const SnekdexPage = () => import('./pages/SnekdexPage.vue')
const NotFoundPage = () => import('./pages/NotFoundPage.vue')

// Every page exists once per language: /en/projects and /nl/projects
export const routes: RouteRecordRaw[] = [
  ...locales.flatMap((locale): RouteRecordRaw[] => {
    const prefix = prefixes[locale]
    const meta = { locale }
    return [
      { path: prefix, component: HomePage, meta },
      { path: `${prefix}/projects`, component: ProjectsPage, meta },
      {
        path: `${prefix}/projects/:slug`,
        component: ProjectPage,
        props: true,
        meta,
        beforeEnter: (to) => {
          if (!findProject(String(to.params.slug))) return { path: `${prefix}/404`, replace: true }
        },
      },
      { path: `${prefix}/hobbies`, component: HobbiesPage, meta },
      { path: `${prefix}/server`, component: ServerPage, meta },
      { path: `${prefix}/sneks`, component: SnekdexPage, meta },
      { path: `${prefix}/:path(.*)*`, component: NotFoundPage, meta },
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
