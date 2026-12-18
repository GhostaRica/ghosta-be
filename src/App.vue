<script setup lang="ts">
import SiteFooter from './components/SiteFooter.vue'
import SnekParty from './components/SnekParty.vue'
import SiteHeader from './components/SiteHeader.vue'
</script>

<template>
  <SiteHeader />

  <main id="main" tabindex="-1">
    <RouterView />
  </main>

  <SiteFooter />

  <SnekParty />
</template>

<style scoped>
main {
  flex: 1;
  outline: none;
}
</style>
