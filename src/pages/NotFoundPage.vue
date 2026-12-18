<script setup lang="ts">
import BaseButton from '../components/core/BaseButton.vue'
import { computed, onMounted, ref } from 'vue'
import { snekById } from '../data/sneks'
import { useI18n } from '../i18n'
import { usePageMeta } from '../composables/usePageMeta'

const { m, to } = useI18n()
usePageMeta(
  () => m.value.notFound.title,
  () => m.value.notFound.description,
)

type SnekId = keyof typeof m.value.notFound.lines

// Picked after the page loads, so every visit can get a different snek.
// The pre-rendered page has none, which keeps it the same for everyone.
const id = ref<SnekId>()
onMounted(() => {
  const ids = Object.keys(m.value.notFound.lines) as SnekId[]
  id.value = ids[Math.floor(Math.random() * ids.length)]
})
const snek = computed(() => (id.value ? snekById(id.value) : undefined))
</script>

<template>
  <section class="band band--top">
    <h1>{{ m.notFound.title }}</h1>

    <p class="lead">{{ m.notFound.text }}</p>

    <figure class="snek" :class="{ shown: snek }">
      <template v-if="snek && id">
        <img :src="snek.src" :alt="snek.name" height="480" />

        <figcaption>
          <blockquote>{{ m.notFound.lines[id] }}</blockquote>

          <span>{{ snek.name }}</span>
        </figcaption>
      </template>
    </figure>

    <BaseButton :to="to('/')">{{ m.notFound.home }}</BaseButton>
  </section>
</template>

<style scoped>
.snek {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  min-height: 12.5rem;
  margin: 2rem 0;
  opacity: 0;
  transition: opacity 0.3s;
}

.snek.shown {
  opacity: 1;
}

.snek img {
  width: auto;
  height: 12.5rem;
  flex-shrink: 0;
}

figcaption {
  position: relative;
  max-width: 26.25rem;
  padding: 1.25rem 1.5rem;
  border-radius: 1.25rem;
  background: var(--surface);
  box-shadow: 0 2px 0 var(--line);
}

/* The tail of the speech bubble, pointing at the snek */
figcaption::before {
  content: '';
  position: absolute;
  top: 50%;
  left: -0.75rem;
  border: 0.75rem solid transparent;
  border-right-color: var(--surface);
  border-left: 0;
  translate: 0 -50%;
}

blockquote {
  margin: 0;
  font-size: 1.15rem;
}

figcaption span {
  display: block;
  margin-top: 0.5rem;
  color: var(--muted);
  font-size: 0.9rem;
}

@media (max-width: 520px) {
  .snek {
    flex-direction: column;
    align-items: flex-start;
  }

  .snek img {
    height: 10rem;
  }

  figcaption::before {
    top: -0.75rem;
    left: 2.5rem;
    border: 0.75rem solid transparent;
    border-bottom-color: var(--surface);
    border-top: 0;
    translate: 0;
  }
}
</style>
