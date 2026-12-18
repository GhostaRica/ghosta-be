<script setup lang="ts">
import { RouterLink, type RouteLocationRaw } from 'vue-router'

withDefaults(
  defineProps<{
    to?: RouteLocationRaw
    href?: string
    variant?: 'primary' | 'secondary'
    type?: 'button' | 'submit' | 'reset'
  }>(),
  { variant: 'primary', type: 'button' },
)
</script>

<template>
  <RouterLink v-if="to" :to="to" class="btn" :class="`btn--${variant}`">
    <slot />
  </RouterLink>

  <a v-else-if="href" :href="href" class="btn" :class="`btn--${variant}`">
    <slot />
  </a>

  <button v-else :type="type" class="btn" :class="`btn--${variant}`">
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 3rem;
  padding: 0.75rem 1.5rem;
  border-radius: 0.75rem;
  font-weight: 650;
  text-decoration: none;
  transition: background 0.15s;
  box-shadow: 0 4px 12px rgb(0 0 0 / 0.2);
}

.btn--primary {
  background: var(--violet-500);
  color: var(--white);
}

.btn--primary:hover {
  background: var(--violet-600);
}

.btn--secondary {
  background: var(--bone-200);
  color: var(--night-950);
}

.btn--secondary:hover {
  background: var(--bone-300);
}
</style>
