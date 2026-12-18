import { useHead, useSeoMeta } from '@unhead/vue'
import { toValue, type MaybeRefOrGetter } from 'vue'
import { useRoute } from 'vue-router'
import { locales, switchLocale, tags, useI18n } from '../i18n'

const SITE_URL = 'https://www.ghosta.be'

/** Sets the tab title, the page language and the tags that Discord, search engines, ... use for link previews. */
export function usePageMeta(title: MaybeRefOrGetter<string>, description: MaybeRefOrGetter<string>) {
  const route = useRoute()
  const { locale } = useI18n()
  const url = () => SITE_URL + route.path

  useHead({
    htmlAttrs: { lang: () => tags[locale.value] },
    link: [
      { rel: 'canonical', href: url },
      ...locales.map((other) => ({ rel: 'alternate' as const, hreflang: tags[other], href: () => SITE_URL + switchLocale(route.path, other) })),
    ],
  })
  useSeoMeta({
    title: () => toValue(title),
    description: () => toValue(description),
    ogTitle: () => toValue(title),
    ogDescription: () => toValue(description),
    ogUrl: url,
    ogType: 'website',
    ogSiteName: 'ghosta.be',
    ogLocale: () => tags[locale.value].replace('-', '_'),
    ogImage: `${SITE_URL}/og-image.jpg`,
    twitterCard: 'summary_large_image',
  })
}
