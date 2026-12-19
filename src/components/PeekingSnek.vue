<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { OWNER_SNEK, sneks, type Snek } from '../data/sneks'
import { useI18n } from '../i18n'
import { useSnekdex } from '../composables/useSnekdex'

/** How often a page visit gets a snek, while there are sneks left to find */
const CHANCE = 0.6
const VISIBLE_FOR = 9000

const route = useRoute()
const { m, to } = useI18n()
const { caught, catchSnek, total } = useSnekdex()

const snek = ref<Snek>()
const side = ref<'left' | 'right'>('right')
const top = ref(50)
const peeking = ref(false)
const justCaught = ref<Snek>()
/** A fresh button each visit, so a snek never slides across from the last one */
const visit = ref(0)
let timers: ReturnType<typeof setTimeout>[] = []
let toastTimer: ReturnType<typeof setTimeout> | undefined

function clearTimers() {
  timers.forEach(clearTimeout)
  timers = []
}

function hideIn(snekPage: boolean) {
  clearTimers()
  peeking.value = false
  snek.value = undefined
  justCaught.value = undefined
  clearTimeout(toastTimer)
  visit.value++
  if (snekPage) return

  const left = sneks.filter((s) => s.id !== OWNER_SNEK && !caught.value.includes(s.id))
  if (!left.length || Math.random() > CHANCE) return

  snek.value = left[Math.floor(Math.random() * left.length)]
  side.value = Math.random() < 0.5 ? 'left' : 'right'
  top.value = 30 + Math.random() * 45
  const delay = 2500 + Math.random() * 6000
  timers.push(setTimeout(() => (peeking.value = true), delay))
  timers.push(setTimeout(() => (peeking.value = false), delay + VISIBLE_FOR))
}

function onCatch() {
  if (!snek.value) return
  catchSnek(snek.value.id)
  justCaught.value = snek.value
  peeking.value = false
  clearTimers()
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (justCaught.value = undefined), 7000)
}

// Waits a moment after the page opens, so the saved sneks are loaded before one is picked
onMounted(() => {
  watch(
    () => route.path,
    (path) => hideIn(/\/sneks$/.test(path)),
    { immediate: true },
  )
})
onUnmounted(() => {
  clearTimers()
  clearTimeout(toastTimer)
})
</script>

<template>
  <button
    v-if="snek"
    :key="visit"
    type="button"
    class="peek"
    :class="[side, { out: peeking }]"
    :style="{ top: `${top}vh` }"
    :tabindex="peeking ? 0 : -1"
    :aria-hidden="!peeking"
    :aria-label="m.hunt.catch(snek.name)"
    @click="onCatch"
  >
    <img :src="snek.src" alt="" width="303" height="480" />
  </button>

  <div class="toast-region" role="status">
    <p v-if="justCaught" class="toast">
      <img :src="justCaught.src" alt="" width="303" height="480" />

      <span>
        {{ m.hunt.caught(justCaught.name, caught.length, total) }}
        <RouterLink :to="to('/sneks')">{{ m.hunt.see }}</RouterLink>
      </span>
    </p>
  </div>
</template>

<style scoped>
.peek {
  position: fixed;
  z-index: 15;
  width: clamp(4.5rem, 9vw, 7rem);
  padding: 0;
  border: 0;
  background: none;
  visibility: hidden;
  transition:
    translate 0.6s cubic-bezier(0.3, 1.4, 0.5, 1),
    visibility 0s 0.6s;
}

/* Hidden and unclickable once it has slid away, shown right away when it leans in */
.peek.out {
  visibility: visible;
  transition:
    translate 0.6s cubic-bezier(0.3, 1.4, 0.5, 1),
    visibility 0s;
}

.peek img {
  width: 100%;
}

/* Hidden just past the edge, then leaning in */
.right {
  right: 0;
  translate: 160% 0;
  rotate: -18deg;
}

.left {
  left: 0;
  translate: -160% 0;
  rotate: 18deg;
}

.left img {
  scale: -1 1;
}

.right.out {
  translate: 38% 0;
}

.left.out {
  translate: -38% 0;
}

.peek:hover.out {
  translate: 25% 0;
}

.left.peek:hover.out {
  translate: -25% 0;
}

.toast-region {
  position: fixed;
  bottom: 1rem;
  left: 1rem;
  z-index: 25;
  max-width: calc(100% - 2rem);
}

.toast {
  --accent: var(--violet-500);
  display: flex;
  align-items: center;
  gap: 1rem;
  max-width: 23.75rem;
  padding: 0.75rem 1.25rem 0.75rem 0.75rem;
  border-radius: var(--radius);
  background: #fff;
  color: var(--night-950);
  box-shadow: 0 10px 30px rgb(26 18 37 / 0.35);
  animation: rise 0.3s;
}

.toast img {
  width: 2.75rem;
  flex: none;
}

.toast a {
  display: block;
  font-weight: 650;
}

@keyframes rise {
  from {
    translate: 0 20px;
    opacity: 0;
  }
}
</style>
