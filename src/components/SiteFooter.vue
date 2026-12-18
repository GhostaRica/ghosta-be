<script setup lang="ts">
import { useI18n } from '../i18n'
import { useSnekdex } from '../composables/useSnekdex'

const { m, to } = useI18n()
const { caught, total } = useSnekdex()
const year = new Date().getFullYear()
</script>

<template>
  <footer>
    <div>
      <p>© {{ year }} Roland Moons</p>

      <p>{{ m.footer.art }} <a href="https://x.com/EN_Suey">EN_Suey</a>. {{ m.footer.self }}</p>
    </div>

    <div class="links">
      <RouterLink v-if="caught.length" :to="to('/sneks')">{{ m.hunt.footer(caught.length, total) }}</RouterLink>

      <a href="https://github.com/GhostaRica">GitHub</a>
    </div>
  </footer>
</template>

<style scoped>
footer {
  --accent: var(--bone-200);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2.5rem;
  padding: 2.25rem max(var(--gutter), calc((100% - 72.5rem) / 2));
  background: var(--night-950);
  color: #d8cde6;
}

.links {
  display: flex;
  gap: 1.5rem;
}

p + p {
  margin-top: 0.25rem;
}
</style>
