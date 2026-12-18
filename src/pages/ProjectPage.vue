<script setup lang="ts">
import BaseButton from '../components/core/BaseButton.vue'
import { computed, ref } from 'vue'
import PhotoViewer from '../components/PhotoViewer.vue'
import { coverUrl, screenshotUrl } from '../data/images'
import { findProject, formatPeriod, inLocale, projects } from '../data/projects'
import { formatDate, useI18n } from '../i18n'
import { isPlainClick } from '../composables/openInViewer'
import { usePageMeta } from '../composables/usePageMeta'

const props = defineProps<{ slug: string }>()
const { locale, m, to, text } = useI18n()

// The router only opens this page for slugs that exist
const project = computed(() => findProject(props.slug)!)
const next = computed(() => projects[(projects.indexOf(project.value) + 1) % projects.length]!)

usePageMeta(
  () => m.value.project.metaTitle(inLocale(project.value.name, locale.value)),
  () => text(project.value.summary),
)

const viewing = ref<number | null>(null)
const viewerPhotos = computed(() =>
  (project.value.screenshots ?? []).map((shot) => ({ src: screenshotUrl(shot.file), alt: text(shot.caption) })),
)
const openShot = (event: MouseEvent, i: number) => {
  if (!isPlainClick(event)) return
  event.preventDefault()
  viewing.value = i
}
</script>

<template>
  <article>
    <header class="band band--top band--violet top">
      <div>
        <RouterLink :to="to('/projects')">{{ m.project.back }}</RouterLink>

        <h1>{{ inLocale(project.name, locale) }}</h1>

        <p class="lead">{{ text(project.summary) }}</p>
      </div>

      <img class="sticker" :src="coverUrl(project.cover)" :alt="text(project.coverAlt)" width="900" height="563" />
    </header>

    <div class="band body">
      <div class="story">
        <p v-for="paragraph in project.story[locale]" :key="paragraph">{{ paragraph }}</p>
      </div>

      <aside :aria-label="m.project.facts">
        <dl>
          <dt>{{ m.project.what }}</dt>

          <dd>{{ text(project.kind) }}</dd>

          <dt>{{ m.project.when }}</dt>

          <dd>{{ formatPeriod(project, m.now) }}</dd>

          <dt>{{ m.project.stack }}</dt>

          <dd>{{ project.stack.map((item) => inLocale(item, locale)).join(', ') }}</dd>
        </dl>

        <div v-if="project.links.length" class="links">
          <BaseButton v-for="link in project.links" :key="link.href" :href="link.href">{{ m.links[link.kind] }}</BaseButton>
        </div>

        <p v-if="project.codeNote" class="note">{{ text(project.codeNote) }}</p>
      </aside>

      <section v-if="project.highlights.length" class="highlights">
        <h2>{{ m.project.how }}</h2>

        <div v-for="highlight in project.highlights" :key="highlight.en[0]">
          <h3>{{ highlight[locale][0] }}</h3>

          <p>{{ highlight[locale][1] }}</p>
        </div>
      </section>
    </div>

    <section v-if="project.screenshots" class="band shots">
      <h2>{{ m.project.screenshots }}</h2>

      <div class="shot-grid">
        <figure v-for="(shot, i) in project.screenshots" :key="shot.file">
          <a :href="screenshotUrl(shot.file)" @click="openShot($event, i)">
            <img class="sticker" :src="screenshotUrl(shot.file)" :alt="text(shot.caption)" loading="lazy" />
          </a>

          <figcaption>{{ text(shot.caption) }}</figcaption>
        </figure>
      </div>

      <PhotoViewer v-model="viewing" :photos="viewerPhotos" />
    </section>

    <section v-if="project.milestones" class="band history">
      <h2>{{ m.project.history }}</h2>

      <ol>
        <li v-for="milestone in project.milestones" :key="milestone.date">
          <p class="date">{{ formatDate(milestone.date, locale) }}</p>

          <div>
            <h3>{{ milestone[locale][0] }}</h3>

            <p>{{ milestone[locale][1] }}</p>
          </div>
        </li>
      </ol>
    </section>

    <nav class="band next" :aria-label="m.project.next">
      <p>{{ m.project.next }}</p>

      <RouterLink :to="to(`/projects/${next.slug}`)">{{ inLocale(next.name, locale) }}</RouterLink>
    </nav>
  </article>
</template>

<style scoped>
.top {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: clamp(2rem, 5vw, 4.5rem);
}

h1 {
  margin-top: 0.75rem;
}

.body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 18.75rem;
  gap: 3.5rem clamp(2.5rem, 7vw, 6.5rem);
}

.story {
  font-size: 1.2rem;
}

.highlights {
  grid-column: 1;
}

.highlights > div {
  margin-top: 1.75rem;
}

.highlights h3,
.history h3 {
  margin-bottom: 0.5rem;
}

aside {
  grid-row: 1 / span 2;
  grid-column: 2;
  align-self: start;
  padding: 1.75rem;
  border-radius: var(--radius);
  background: var(--surface);
}

dl {
  margin: 0;
}

dt {
  color: var(--muted);
}

dd {
  margin: 0 0 1rem;
  font-weight: 600;
}

.links {
  display: grid;
  gap: 0.75rem;
}

.note {
  color: var(--muted);
}

.shot-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 21.25rem), 1fr));
  gap: 2.5rem 2rem;
  margin-top: 2.25rem;
}

figure {
  margin: 0;
}

figure a {
  display: block;
  border-radius: var(--radius);
}

figcaption {
  margin-top: 1rem;
  color: var(--muted);
}

.history {
  background: var(--surface);
}

/* Screenshots and history next to each other would both be grey */
.shots + .history {
  background: none;
}

.shots {
  background: var(--surface);
}

.history ol {
  margin-top: 2.25rem;
}

.history li {
  display: grid;
  grid-template-columns: 8.25rem minmax(0, 1fr);
  gap: 3.5rem;
  position: relative;
  padding-bottom: 2rem;
}

.history li:last-child {
  padding-bottom: 0;
}

/* The line and its dots */
.history li::before {
  content: '';
  position: absolute;
  top: 0.75rem;
  bottom: -0.75rem;
  left: 9.75rem;
  width: 0.25rem;
  background: var(--line);
}

.history li:last-child::before {
  display: none;
}

.history li::after {
  content: '';
  position: absolute;
  top: 0.25rem;
  left: 9.25rem;
  width: 1rem;
  height: 1rem;
  border: 4px solid var(--surface);
  border-radius: 50%;
  background: var(--accent);
}

.date {
  color: var(--muted);
}

.next a {
  font: 700 clamp(1.8rem, 1.5rem + 1.3vw, 2.5rem) / 1.2 var(--display);
}

.next p {
  color: var(--muted);
}

@media (max-width: 860px) {
  .top,
  .body {
    grid-template-columns: minmax(0, 1fr);
  }

  aside {
    grid-row: auto;
    grid-column: 1;
  }
}

@media (max-width: 600px) {
  .history li {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    padding-left: 2.25rem;
  }

  .history li::before {
    left: 0.5rem;
  }

  .history li::after {
    left: 0;
  }
}
</style>
