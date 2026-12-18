import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { en } from './en'
import { nl } from './nl'

export type Locale = 'en' | 'nl'
/** A piece of text in every language */
export type Text = Record<Locale, string>

export const locales: Locale[] = ['en', 'nl']
export const messages = { en, nl }

/** Language tag per language, for lang="", hreflang="" and dates */
export const tags: Record<Locale, string> = { en: 'en-GB', nl: 'nl-BE' }

/** URL prefix per language: /en/projects and /nl/projects */
export const prefixes: Record<Locale, string> = { en: '/en', nl: '/nl' }

/** The same page in another language: /en/projects/ripa <-> /nl/projects/ripa */
export function switchLocale(path: string, to: Locale): string {
  const bare = path.replace(/^\/(en|nl)(?=\/|$)/, '')
  return (prefixes[to] + bare).replace(/\/$/, '')
}

/** "2022-08" -> "Aug 2022", "2026-12-11" -> "11 Dec 2026" */
export function formatDate(date: string, locale: Locale): string {
  const [year, month, day] = date.split('-').map(Number)
  const options: Intl.DateTimeFormatOptions = day ? { day: 'numeric', month: 'short', year: 'numeric' } : { month: 'short', year: 'numeric' }
  return new Intl.DateTimeFormat(tags[locale], { ...options, timeZone: 'UTC' }).format(Date.UTC(year!, month! - 1, day ?? 1))
}

export function useI18n() {
  const route = useRoute()
  const locale = computed<Locale>(() => (route.meta.locale as Locale | undefined) ?? 'en')
  const m = computed(() => messages[locale.value])
  /** A link to a page in the current language */
  const to = (path: string) => (prefixes[locale.value] + path).replace(/\/$/, '')
  const text = (value: Text) => value[locale.value]

  return { locale, m, to, text }
}
