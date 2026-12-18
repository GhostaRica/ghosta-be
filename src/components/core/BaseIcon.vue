<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    /** The file name in src/assets/icons: "scroll-arrows" is scroll-arrows.svg */
    name: string

    /** Width and height, in px like Lucide's size */
    size?: number
  }>(),
  { size: 24 },
)

const files = import.meta.glob<string>('../../assets/icons/*.svg', { eager: true, import: 'default', query: '?raw' })

// Keeps the viewBox and stroke width of the file's <svg> tag, and everything inside it
const icon = computed(() => {
  const raw = files[`../../assets/icons/${props.name}.svg`]
  if (!raw) return undefined

  const tag = raw.match(/<svg[^>]*>/)![0]
  return {
    viewBox: tag.match(/viewBox="([^"]*)"/)?.[1] ?? '0 0 24 24',
    strokeWidth: tag.match(/stroke-width="([^"]*)"/)?.[1] ?? '2',
    body: raw.slice(raw.indexOf(tag) + tag.length, raw.lastIndexOf('</svg>')).trim(),
  }
})

if (import.meta.env.DEV && !icon.value) console.warn(`BaseIcon: no icon called "${props.name}"`)
</script>

<!-- Same look as a Lucide icon: the text colour, round ends, 2 wide unless the file says otherwise -->
<template>
  <svg
    v-if="icon"
    xmlns="http://www.w3.org/2000/svg"
    :viewBox="icon.viewBox"
    :width="size"
    :height="size"
    fill="none"
    stroke="currentColor"
    :stroke-width="icon.strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="icon.body"
  />
</template>
