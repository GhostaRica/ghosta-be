<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { snekById } from '../data/sneks'
import { useI18n } from '../i18n'
import { useSnekdex } from '../composables/useSnekdex'

const POKES_FOR_PARTY = 5

const { m } = useI18n()
const { catchSnek, startParty, randomSneks, OWNER_SNEK } = useSnekdex()
const ghosta = snekById(OWNER_SNEK)!

const pokes = ref(0)
const line = ref('')
let hideLine: ReturnType<typeof setTimeout> | undefined

function poke() {
  pokes.value += 1
  const step = pokes.value % POKES_FOR_PARTY
  line.value = step === 0 ? m.value.snek.party : m.value.snek.lines[step - 1]!

  clearTimeout(hideLine)
  hideLine = setTimeout(() => (line.value = ''), 4000)

  if (step === 0) {
    catchSnek(OWNER_SNEK)
    startParty(randomSneks(6))
  }
}

onUnmounted(() => clearTimeout(hideLine))
</script>

<template>
  <div class="snek">
    <div role="status">
      <p v-if="line" class="bubble">{{ line }}</p>
    </div>

    <button type="button" :aria-label="m.snek.label" @click="poke">
      <img :key="pokes" :class="{ poked: pokes > 0 }" :src="ghosta.src" alt="" width="303" height="480" />
    </button>
  </div>
</template>

<style scoped>
.snek {
  position: relative;
}

button {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  border-radius: var(--radius);
  background: none;
}

button img {
  width: 100%;
  rotate: -12deg;
  scale: -1 1;
  transition: scale 0.2s;
}

button:hover img {
  scale: -1.05 1.05;
}

.poked {
  animation: wobble 0.45s;
}

.bubble {
  position: absolute;
  bottom: calc(100% + 0.75rem);
  left: 50%;
  z-index: 2;
  width: max-content;
  max-width: 13.25rem;
  padding: 0.75rem 1rem;
  border-radius: 1rem;
  background: #fff;
  color: var(--night-950);
  font-size: 1rem;
  line-height: 1.35;
  translate: -50%;
}

@keyframes wobble {
  25% {
    rotate: 0deg;
  }
  60% {
    rotate: -20deg;
  }
}
</style>
