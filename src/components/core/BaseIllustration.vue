<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  /** The file name in src/assets/illustrations: "server" is server.svg */
  name: string

  /** What the drawing shows, for screen readers */
  label: string
}>()

const files = import.meta.glob<string>('../../assets/illustrations/*.svg', { eager: true, import: 'default', query: '?url' })
const src = computed(() => files[`../../assets/illustrations/${props.name}.svg`])

if (import.meta.env.DEV && !src.value) console.warn(`BaseIllustration: no illustration called "${props.name}"`)
</script>

<template>
  <img :src="src" :alt="label" class="illustration" />
</template>

<style scoped>
.illustration {
  width: 100%;
}
</style>
