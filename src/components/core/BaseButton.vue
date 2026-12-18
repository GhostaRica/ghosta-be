<script setup lang="ts">
import { RouterLink, type RouteLocationRaw } from 'vue-router'

withDefaults(
  defineProps<{
    /** A page on this site: renders a RouterLink */
    to?: RouteLocationRaw

    /** An address elsewhere: renders a plain link */
    href?: string

    /** Primary is violet, secondary is bone (use secondary on violet sections) */
    variant?: 'primary' | 'secondary'

    /** Only for a real button, when there is no `to` or `href` */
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
  gap: 8px;
  min-height: 48px;
  padding: 10px 22px;
  border-radius: 12px;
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
