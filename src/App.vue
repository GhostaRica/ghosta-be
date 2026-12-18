<script setup lang="ts">
import PeekingSnek from './components/PeekingSnek.vue'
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

  <PeekingSnek />

  <SnekParty />
</template>

<style scoped>
main {
  flex: 1;
}
</style>
