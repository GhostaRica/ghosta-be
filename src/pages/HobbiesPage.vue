<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import PhotoViewer, { type ViewerPhoto } from '../components/PhotoViewer.vue'
import { isPlainClick } from '../composables/openInViewer'
import yui from '../assets/sneks/yui.webp'
import { hobbies } from '../data/hobbies'
import { inLocale } from '../data/projects'
import { snekFor } from '../data/sneks'
import { useI18n } from '../i18n'
import { usePageMeta } from '../composables/usePageMeta'

const { locale, m, text } = useI18n()
usePageMeta(
  () => m.value.hobbies.metaTitle,
  () => m.value.hobbies.description,
)

const photos = import.meta.glob<string>('../assets/hobbies/*', { eager: true, import: 'default', query: '?url' })
const photoUrl = (file: string) => photos[`../assets/hobbies/${file}`]

// Which photo is shown large, per hobby
const shown = reactive<Record<string, number>>({})

// The full-size viewer shows every photo of the hobby that was clicked
const viewing = ref<number | null>(null)
const viewingHobby = ref<string>()
const viewerPhotos = computed<ViewerPhoto[]>(() =>
  (hobbies.find((hobby) => hobby.slug === viewingHobby.value)?.photos ?? []).map((photo) => ({
    src: photoUrl(photo.file)!,
    alt: text(photo.alt),
  })),
)
const openPhoto = (event: MouseEvent, slug: string) => {
  if (!isPlainClick(event)) return
  event.preventDefault()
  viewingHobby.value = slug
  viewing.value = shown[slug] ?? 0
}
</script>

<template>
  <section class="band band--top band--violet top">
    <div>
      <h1>{{ m.hobbies.title }}</h1>

      <p class="lead">{{ m.hobbies.intro }}</p>
    </div>

    <img :src="yui" :alt="m.hobbies.snekAlt" width="308" height="480" />
  </section>

  <section class="band">
    <h2 class="visually-hidden">{{ m.hobbies.title }}</h2>

    <article v-for="hobby in hobbies" :id="hobby.slug" :key="hobby.slug" class="hobby">
      <div v-if="hobby.photos.length" class="photos">
        <a
          class="main"
          :href="photoUrl(hobby.photos[shown[hobby.slug] ?? 0]!.file)"
          @click="openPhoto($event, hobby.slug)"
        >
          <img
            class="sticker"
            :src="photoUrl(hobby.photos[shown[hobby.slug] ?? 0]!.file)"
            :alt="text(hobby.photos[shown[hobby.slug] ?? 0]!.alt)"
            loading="lazy"
          />
        </a>
      </div>

      <div v-else class="soon">
        <img :src="snekFor(hobby.slug).src" alt="" height="480" loading="lazy" />

        <p>{{ m.hobbies.soon }}</p>
      </div>

      <div class="copy">
        <h3>{{ inLocale(hobby.name, locale) }}</h3>

        <p v-if="hobby.year || hobby.tags" class="facts">
          {{ [hobby.year, ...(hobby.tags ?? []).map(text)].filter(Boolean).join(' · ') }}
        </p>

        <p>{{ text(hobby.text) }}</p>

        <p v-if="hobby.model"><a :href="hobby.model">{{ m.hobbies.model }}</a></p>

        <ul v-if="hobby.photos.length > 1" class="thumbs" :aria-label="m.hobbies.photos">
          <li v-for="(photo, i) in hobby.photos" :key="photo.file">
            <button
              type="button"
              :aria-pressed="(shown[hobby.slug] ?? 0) === i"
              :aria-label="text(photo.alt)"
              @click="shown[hobby.slug] = i"
            >
              <img :src="photoUrl(photo.file)" alt="" loading="lazy" />
            </button>
          </li>
        </ul>
      </div>
    </article>

    <PhotoViewer v-model="viewing" :photos="viewerPhotos" />
  </section>
</template>

<style scoped>
.top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(6rem, 18vw, 12rem);
  align-items: end;
  gap: 2rem;
  padding-bottom: 0;
}

.top > div {
  padding-bottom: clamp(3rem, 6vw, 5rem);
}

.top img {
  margin-bottom: -1.75rem;
}

.hobby {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  align-items: center;
  gap: 2rem clamp(2rem, 5vw, 4.5rem);
}

.hobby + .hobby {
  margin-top: clamp(3.5rem, 7vw, 6rem);
}

/* Every other hobby has its photo on the right */
.hobby:nth-child(odd of .hobby) .photos,
.hobby:nth-child(odd of .hobby) .soon {
  order: 2;
}

.main {
  display: block;
  border-radius: var(--radius);
}

.main img,
.soon {
  width: 100%;
  aspect-ratio: 4 / 5;
}

.main img {
  object-fit: cover;
}

.soon {
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 1rem;
  border: 3px dashed var(--line);
  border-radius: var(--radius);
  color: var(--muted);
}

.soon img {
  width: 30%;
  rotate: -8deg;
}

h3 {
  margin-bottom: 0.5rem;
  font-size: clamp(1.6rem, 1.3rem + 1vw, 2.2rem);
}

.facts {
  margin-bottom: 0.75rem;
  color: var(--muted);
}

.thumbs {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(4.5rem, 1fr));
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.thumbs button {
  display: block;
  width: 100%;
  padding: 0;
  border: 3px solid transparent;
  border-radius: 0.75rem;
  background: none;
}

.thumbs button[aria-pressed='true'] {
  border-color: var(--accent);
}

.thumbs img {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 0.5rem;
  object-fit: cover;
}

@media (max-width: 760px) {
  .hobby {
    grid-template-columns: minmax(0, 1fr);
  }

  .hobby .photos,
  .hobby .soon {
    order: 0 !important;
  }
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
</style>
