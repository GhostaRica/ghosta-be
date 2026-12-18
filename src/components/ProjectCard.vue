<script setup lang="ts">
import { coverUrl } from '../data/images'
import { formatPeriod, inLocale, type Project } from '../data/projects'
import { useI18n } from '../i18n'

defineProps<{ project: Project }>()

const { locale, m, to, text } = useI18n()
</script>

<template>
  <article>
    <img class="sticker" :src="coverUrl(project.cover)" :alt="text(project.coverAlt)" width="900" height="563" loading="lazy" />

    <h3>
      <RouterLink :to="to(`/projects/${project.slug}`)">{{ inLocale(project.name, locale) }}</RouterLink>
    </h3>

    <p class="facts">{{ text(project.kind) }}, {{ formatPeriod(project, m.now) }}</p>

    <p>{{ text(project.summary) }}</p>
  </article>
</template>

<style scoped>
article {
  position: relative;
}

img {
  width: 100%;
  transition: rotate 0.2s, translate 0.2s;
}

article:hover img {
  rotate: -1.2deg;
  translate: 0 -4px;
}

h3 {
  margin-top: 1.25rem;
  font-size: 1.5rem;
}

a {
  color: inherit;
  text-decoration: none;
}

/* Makes the whole card clickable */
a::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--radius);
}

a:focus-visible {
  outline: none;
}

a:focus-visible::after {
  outline: 3px solid var(--accent);
  outline-offset: 6px;
}

article:hover a {
  color: var(--accent);
}

.facts {
  margin: 0.25rem 0 0.5rem;
  color: var(--muted);
}
</style>
