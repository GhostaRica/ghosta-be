<script setup lang="ts">
import BaseButton from '../components/core/BaseButton.vue'
import { computed } from 'vue'
import { sneks } from '../data/sneks'
import { useI18n } from '../i18n'
import { useSnekdex } from '../composables/useSnekdex'
import { usePageMeta } from '../composables/usePageMeta'

const { m } = useI18n()
const { caught, total, startParty } = useSnekdex()
usePageMeta(
  () => m.value.hunt.title,
  () => m.value.hunt.description,
)

const isCaught = (id: string) => caught.value.includes(id)
const complete = computed(() => caught.value.length === total)
</script>

<template>
  <section class="band band--top band--violet top">
    <div>
      <h1>{{ m.hunt.title }}</h1>

      <p class="lead">{{ complete ? m.hunt.complete : m.hunt.intro }}</p>

      <BaseButton v-if="complete" variant="secondary" @click="startParty(sneks)">{{ m.hunt.party }}</BaseButton>
    </div>

    <p class="count">
      <strong>{{ caught.length }}</strong> / {{ total }}
    </p>
  </section>

  <section class="band">
    <h2 class="visually-hidden">{{ m.hunt.title }}</h2>

    <ul class="dex">
      <li v-for="snek in sneks" :key="snek.id" :class="{ caught: isCaught(snek.id) }">
        <img :src="snek.src" :alt="isCaught(snek.id) ? snek.name : m.hunt.unknown" width="303" height="480" loading="lazy" />

        <p>{{ isCaught(snek.id) ? snek.name : '???' }}</p>
      </li>
    </ul>

    <p class="credit">{{ m.hunt.credit }} <a href="https://x.com/EN_Suey">EN_Suey</a>.</p>
  </section>
</template>

<style scoped>
.top {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 1.5rem 3rem;
}

.top .btn {
  margin-top: 1.5rem;
}

.count {
  font: 600 1.6rem var(--display);
  white-space: nowrap;
}

.count strong {
  font-size: clamp(3.5rem, 2.5rem + 4vw, 6rem);
  line-height: 1;
}

.dex {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 7.5rem), 1fr));
  gap: 2rem 1.25rem;
}

.dex li {
  text-align: center;
}

.dex img {
  width: 100%;
  max-width: 7rem;
  margin-inline: auto;
  filter: brightness(0) opacity(0.22);
}

:root[data-theme='dark'] .dex img,
.dex img {
  transition: filter 0.4s;
}

.dex .caught img {
  filter: none;
}

.dex p {
  margin: 0.75rem auto 0;
  color: var(--muted);
  font-weight: 650;
}

.dex .caught p {
  color: var(--text);
}

.credit {
  margin-top: 3rem;
  color: var(--muted);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@media (prefers-color-scheme: dark) {
  .dex li:not(.caught) img {
    filter: brightness(0) invert(1) opacity(0.15);
  }
}

:root[data-theme='light'] .dex li:not(.caught) img {
  filter: brightness(0) opacity(0.22);
}

:root[data-theme='dark'] .dex li:not(.caught) img {
  filter: brightness(0) invert(1) opacity(0.15);
}
</style>
