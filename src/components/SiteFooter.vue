<script setup lang="ts">
import { useI18n } from '../i18n'

const { m, to } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer>
    <div>
      <p>© {{ year }} Roland Moons</p>

      <p>{{ m.footer.art }} <a href="https://x.com/EN_Suey">EN_Suey</a>. {{ m.footer.self }}</p>
    </div>

    <div class="links">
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
  gap: 16px 40px;
  padding: 36px max(var(--gutter), calc((100% - 1160px) / 2));
  background: var(--night-950);
  color: #d8cde6;
}

.links {
  display: flex;
  gap: 24px;
}

p + p {
  margin-top: 4px;
}
</style>
