<script setup lang="ts">
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
import { useI18n } from './i18n'

const { m } = useI18n()
</script>

<template>
  <a class="skip-link" href="#main">{{ m.skip }}</a>

  <SiteHeader />

  <main id="main" tabindex="-1">
    <RouterView />
  </main>

  <SiteFooter />
</template>

<style scoped>
.skip-link {
  position: fixed;
  top: 8px;
  left: 8px;
  z-index: 20;
  padding: 10px 16px;
  border-radius: 8px;
  background: var(--bone-200);
  color: var(--night-950);
  translate: 0 -200%;
}

.skip-link:focus {
  translate: none;
}

main {
  flex: 1;
  outline: none;
}
</style>
