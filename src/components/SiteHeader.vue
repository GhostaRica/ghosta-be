<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { switchLocale, tags, useI18n } from '../i18n'
import ThemeToggle from './ThemeToggle.vue'

const route = useRoute()
const { locale, m, to } = useI18n()
const other = computed(() => (locale.value === 'en' ? 'nl' : 'en'))

function rememberLanguage() {
  try {
    localStorage.setItem('language', other.value)
  } catch {
    // Storage is blocked: the choice isn't remembered
  }
}
</script>

<template>
  <header>
    <RouterLink class="name" :to="to('/')">Roland <span>Moons</span></RouterLink>

    <nav :aria-label="m.nav.label">
      <RouterLink :to="to('/projects')">{{ m.nav.projects }}</RouterLink>

      <RouterLink :to="to('/hobbies')">{{ m.nav.hobbies }}</RouterLink>

      <RouterLink :to="to('/server')">{{ m.nav.server }}</RouterLink>
    </nav>

    <RouterLink
      class="language"
      :to="switchLocale(route.path, other)"
      :hreflang="tags[other]"
      :aria-label="m.nav.language"
      @click="rememberLanguage"
    >
      {{ locale.toUpperCase() }}
    </RouterLink>

    <ThemeToggle :label="m.nav.theme" />
  </header>
</template>

<style scoped>
header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: clamp(0.25rem, 1.5vw, 1rem);
  padding: 0.5rem max(var(--gutter), calc((100% - 72.5rem) / 2));
  background: var(--night-950);
  color: #fff;
}

a {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: inherit;
  text-decoration: none;
}

.name {
  /* A flex container drops the space between "Roland" and "Moons" */
  column-gap: 0.28em;
  margin-right: auto;
  font: 700 1.25rem var(--display);
  white-space: nowrap;
}

nav {
  display: flex;
}

nav a {
  padding: 0 clamp(0.5rem, 1.5vw, 1rem);
}

a:hover,
nav a.router-link-active {
  color: var(--bone-200);
}

nav a.router-link-active {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.4em;
}

.language {
  justify-content: center;
  min-width: 2.75rem;
  font-weight: 700;
}

header :focus-visible {
  outline-color: var(--bone-200);
}

/* On phones the menu gets its own row under the name */
@media (max-width: 560px) {
  header {
    flex-wrap: wrap;
    padding-bottom: 0.25rem;
  }

  nav {
    order: 3;
    width: 100%;
    justify-content: space-between;
    border-top: 1px solid rgb(255 255 255 / 0.12);
  }

  nav a {
    padding: 0;
  }
}
</style>
