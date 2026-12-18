<script setup lang="ts">
import { computed, ref } from 'vue'
import ensuey from '../assets/sneks/ensuey.webp'
import ProjectCard from '../components/ProjectCard.vue'
import { projects, type Topic } from '../data/projects'
import { useI18n } from '../i18n'
import { usePageMeta } from '../composables/usePageMeta'

const { m } = useI18n()
usePageMeta(
  () => m.value.projects.metaTitle,
  () => m.value.projects.description,
)

const topics = ['All', ...new Set(projects.flatMap((project) => project.topics))] as ('All' | Topic)[]
const selected = ref<'All' | Topic>('All')
const visible = computed(() => {
  const topic = selected.value
  return topic === 'All' ? projects : projects.filter((project) => project.topics.includes(topic))
})
</script>

<template>
  <section class="band band--top band--violet top">
    <div>
      <h1>{{ m.projects.title }}</h1>

      <p class="lead">{{ m.projects.intro }}</p>
    </div>

    <img :src="ensuey" :alt="m.projects.snekAlt" width="293" height="480" />
  </section>

  <section class="band">
    <h2 class="visually-hidden">{{ m.projects.all }}</h2>

    <div class="filters" role="group" :aria-label="m.projects.filter">
      <button v-for="topic in topics" :key="topic" type="button" :aria-pressed="selected === topic" @click="selected = topic">
        {{ m.topics[topic] }}
      </button>
    </div>

    <div class="project-grid">
      <ProjectCard v-for="project in visible" :key="project.slug" :project="project" />
    </div>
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

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 2.5rem;
}

.filters button {
  min-height: 2.75rem;
  padding: 0.5rem 1.25rem;
  border: 2px solid var(--line);
  border-radius: 0.75rem;
  background: none;
  color: inherit;
}

.filters button:hover {
  border-color: var(--accent);
}

.filters button[aria-pressed='true'] {
  border-color: var(--violet-500);
  background: var(--violet-500);
  color: #fff;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
</style>
