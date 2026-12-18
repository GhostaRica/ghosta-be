<script setup lang="ts">
import { computed } from 'vue'
import { useSnekdex } from '../composables/useSnekdex'

const { party } = useSnekdex()
// A big party gets smaller sneks so they all fit
const width = computed(() => `min(${Math.max(9, 90 / party.value.length)}vw, 220px)`)
</script>

<template>
  <Teleport to="body">
    <div v-if="party.length" class="party" aria-hidden="true">
      <img
        v-for="(snek, i) in party"
        :key="snek.id"
        :src="snek.src"
        alt=""
        :style="{ width, animationDelay: `${(i % 10) * 0.12}s` }"
      />
    </div>
  </Teleport>
</template>

<style scoped>
.party {
  position: fixed;
  inset: auto 0 0;
  z-index: 30;
  display: flex;
  flex-wrap: wrap-reverse;
  align-items: end;
  justify-content: space-evenly;
  overflow: hidden;
  pointer-events: none;
}

img {
  margin-bottom: -6%;
  animation: pop-up 3.6s both;
}

@keyframes pop-up {
  0%,
  100% {
    translate: 0 120%;
  }
  15%,
  30%,
  80% {
    translate: 0 0;
  }
  22% {
    translate: 0 -8%;
  }
}
</style>
