<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'

defineProps<{ label: string }>()

function toggleTheme() {
  const root = document.documentElement
  const current = root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  const next = current === 'dark' ? 'light' : 'dark'
  root.dataset.theme = next
  
  try {
    localStorage.setItem('theme', next)
  } catch {
    // Storage is blocked: the choice lasts until the page is closed
  }
}
</script>

<template>
  <button type="button" :aria-label="label" @click="toggleTheme">
    <Moon class="moon" aria-hidden="true" />

    <Sun class="sun" aria-hidden="true" />
  </button>
</template>

<style scoped>
button {
  display: grid;
  flex: none;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
}

button:hover {
  color: var(--bone-200);
}

/* Shows the current theme: the sun in light mode, the moon in dark mode */
.moon {
  display: none;
}

@media (prefers-color-scheme: dark) {
  .sun {
    display: none;
  }

  .moon {
    display: block;
  }
}

/* A theme picked with the button wins over the system setting */
:root[data-theme='light'] .sun,
:root[data-theme='dark'] .moon {
  display: block;
}

:root[data-theme='light'] .moon,
:root[data-theme='dark'] .sun {
  display: none;
}
</style>
