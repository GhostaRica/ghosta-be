<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { tags, useI18n } from '../i18n'

/** What the server writes to /stats.json every minute */
interface Stats {
  updated: number
  days: number
  power: number | null
  storage: { used: number; total: number }
  services: Record<'site' | 'nextcloud' | 'snatchk', { up: boolean; uptime: number }>
}

const { locale, m } = useI18n()
const stats = ref<Stats | null>(null)

async function load() {
  try {
    const response = await fetch('/stats.json', { cache: 'no-store' })

    if (!response.ok) return

    const data: Stats = await response.json()

    // Older than 10 minutes means the numbers stopped coming, so show none rather than old ones
    stats.value = Date.now() / 1000 - data.updated < 600 ? data : null
  } catch {
    // No numbers (like on the dev server): the section stays hidden
  }
}

// Only in the browser: the page is built ahead of time, and the numbers change every minute
let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  load()
  timer = setInterval(load, 60_000)
})

onUnmounted(() => clearInterval(timer))

const number = (value: number, digits = 0) =>
  new Intl.NumberFormat(tags[locale.value], { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value)

/** 468 -> "468 GB", 4001 -> "4.0 TB" */
const size = (gb: number) => (gb >= 1000 ? `${number(gb / 1000, 1)} TB` : `${number(gb)} GB`)

const services = computed(() =>
  stats.value
    ? (['site', 'nextcloud', 'snatchk'] as const).map((key) => ({
        key,
        name: m.value.server.stats.services[key],
        ...stats.value!.services[key],
      }))
    : [],
)
</script>

<template>
  <section v-if="stats" class="band">
    <h2>{{ m.server.stats.title }}</h2>

    <p class="intro">{{ m.server.stats.intro }}</p>

    <ul class="tiles">
      <li v-for="service in services" :key="service.key">
        <h3>{{ service.name }}</h3>

        <p class="value">{{ number(service.uptime, 2) }}%</p>

        <p class="state" :class="{ down: !service.up }">{{ service.up ? m.server.stats.online : m.server.stats.offline }}</p>
      </li>

      <li>
        <h3>{{ m.server.stats.storage }}</h3>

        <p class="value">{{ size(stats.storage.used) }}</p>

        <p class="note">{{ m.server.stats.storageOf(size(stats.storage.total)) }}</p>
      </li>

      <li v-if="stats.power !== null">
        <h3>{{ m.server.stats.power }}</h3>

        <p class="value">{{ number(stats.power, 1) }} W</p>

        <p class="note">{{ m.server.stats.powerNote }}</p>
      </li>
    </ul>

    <p class="window">{{ m.server.stats.window(stats.days) }}</p>
  </section>
</template>

<style scoped>
.intro {
  margin-top: 0.75rem;
  color: var(--muted);
}

.tiles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12.5rem), 1fr));
  gap: 1.25rem;
  margin-top: 2rem;
}

.tiles li {
  padding: 1.5rem;
  border: 1px solid var(--line);
  border-radius: var(--radius);
}

h3 {
  color: var(--muted);
  font: 600 1rem/1.3 var(--body);
}

.value {
  margin-top: 0.5rem;
  font: 700 clamp(1.8rem, 1.5rem + 1vw, 2.3rem) / 1.1 var(--display);
  font-variant-numeric: tabular-nums;
}

.note,
.state {
  margin-top: 0.5rem;
  color: var(--muted);
}

/* A dot before "online", red when it's down */
.state {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.state::before {
  content: '';
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 50%;
  background: light-dark(#1f9d55, #6fdc8c);
}

.state.down::before {
  background: light-dark(#d93a3a, #ff8a80);
}

.window {
  margin-top: 1.25rem;
  color: var(--muted);
  font-size: 0.95rem;
}
</style>
