<script setup lang="ts">
import { ChevronLeft, ChevronRight, X } from '@lucide/vue'
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from '../i18n'

export interface ViewerPhoto {
  src: string
  alt: string
  caption?: string
}

const props = defineProps<{ photos: ViewerPhoto[] }>()
/** The photo that is open, or null when the viewer is closed */
const index = defineModel<number | null>({ required: true })

const { m } = useI18n()
const dialog = ref<HTMLDialogElement>()
const photo = computed(() => (index.value == null ? undefined : props.photos[index.value]))
const several = computed(() => props.photos.length > 1)

watch(index, async (now, before) => {
  await nextTick()
  if (now != null && before == null) {
    dialog.value?.showModal()
    // Keep the page behind it from scrolling
    document.documentElement.style.overflow = 'hidden'
  } else if (now == null) {
    if (dialog.value?.open) dialog.value.close()
    document.documentElement.style.overflow = ''
  }
})
onBeforeUnmount(() => (document.documentElement.style.overflow = ''))

const step = (by: number) => {
  if (index.value == null || !several.value) return
  index.value = (index.value + by + props.photos.length) % props.photos.length
}

const onKey = (event: KeyboardEvent) => {
  if (event.key === 'ArrowLeft') step(-1)
  if (event.key === 'ArrowRight') step(1)
}

// A click on the dark area around the photo closes the viewer
const onClick = (event: MouseEvent) => {
  if (event.target === dialog.value || (event.target as HTMLElement).classList.contains('stage')) index.value = null
}

// Swipe left or right on touch screens
let startX: number | undefined
const onPointerDown = (event: PointerEvent) => {
  if (event.pointerType !== 'mouse') startX = event.clientX
}
const onPointerUp = (event: PointerEvent) => {
  if (startX == null) return
  const moved = event.clientX - startX
  startX = undefined
  if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1)
}
</script>

<template>
  <dialog
    ref="dialog"
    :aria-label="m.viewer.label"
    @close="index = null"
    @keydown="onKey"
    @click="onClick"
    @pointerdown="onPointerDown"
    @pointerup="onPointerUp"
  >
    <template v-if="photo">
      <div class="stage">
        <img :src="photo.src" :alt="photo.alt" />
      </div>

      <div class="bar">
        <p>
          <span v-if="several" class="count">{{ index! + 1 }} / {{ photos.length }}</span>
          {{ photo.caption ?? photo.alt }}
        </p>

        <div class="buttons">
          <template v-if="several">
            <button type="button" :aria-label="m.viewer.previous" @click="step(-1)">
              <ChevronLeft aria-hidden="true" />
            </button>

            <button type="button" :aria-label="m.viewer.next" @click="step(1)">
              <ChevronRight aria-hidden="true" />
            </button>
          </template>

          <button type="button" class="close" :aria-label="m.viewer.close" autofocus @click="index = null">
            <X aria-hidden="true" />
          </button>
        </div>
      </div>
    </template>
  </dialog>
</template>

<style scoped>
dialog {
  width: 100vw;
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: #0e0916;
  color: #fff;
}

dialog[open] {
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  animation: fade 0.2s ease-out;
}

dialog::backdrop {
  background: transparent;
}

.stage {
  position: relative;
  min-height: 0;
  touch-action: pan-y;
}

/* Fills the space above the bar and scales the photo down to fit inside it */
.stage img {
  position: absolute;
  inset: clamp(0.75rem, 3vw, 2.5rem);
  width: calc(100% - 2 * clamp(0.75rem, 3vw, 2.5rem));
  height: calc(100% - 2 * clamp(0.75rem, 3vw, 2.5rem));
  object-fit: contain;
  user-select: none;
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem max(var(--gutter), calc((100% - 72.5rem) / 2)) 1.25rem;
}

.bar p {
  margin: 0;
  color: rgb(255 255 255 / 0.85);
}

.count {
  margin-right: 0.75rem;
  color: var(--bone-200);
  font-weight: 700;
  white-space: nowrap;
}

.buttons {
  display: flex;
  flex-shrink: 0;
  gap: 0.5rem;
}

button {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border: 0;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.12);
  color: #fff;
  cursor: pointer;
}

button:hover {
  background: var(--violet-500);
}

.close {
  background: rgb(255 255 255 / 0.2);
}

@keyframes fade {
  from {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  dialog[open] {
    animation: none;
  }
}
</style>
