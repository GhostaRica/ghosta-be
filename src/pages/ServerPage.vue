<script setup lang="ts">
import miniPc from '../assets/mini-pc.webp'
import BaseIllustration from '../components/core/BaseIllustration.vue'
import ServerStats from '../components/ServerStats.vue'
import { findProject, inLocale } from '../data/projects'
import { useI18n } from '../i18n'
import { usePageMeta } from '../composables/usePageMeta'

const { locale, m, to } = useI18n()
usePageMeta(
  () => m.value.server.title,
  () => m.value.server.description,
)

const projectName = (slug: string) => {
  const project = findProject(slug)
  return project ? inLocale(project.name, locale.value) : slug
}
</script>

<template>
  <section class="band band--top band--violet columns top">
    <div>
      <h1>{{ m.server.title }}</h1>

      <p class="lead">{{ m.server.intro }}</p>
    </div>

    <BaseIllustration name="server" :label="m.server.drawing" />
  </section>

  <section class="band">
    <h2>{{ m.server.storyTitle }}</h2>

    <ol class="steps">
      <li v-for="step in m.server.story" :key="step.title">
        <h3>{{ step.title }}</h3>

        <p>{{ step.text }}</p>
      </li>
    </ol>
  </section>

  <section class="band columns runs">
    <div>
      <h2>{{ m.server.runsTitle }}</h2>

      <dl class="services">
        <div v-for="service in m.server.runs" :key="service.name">
          <dt>
            <RouterLink v-if="service.project" :to="to(`/projects/${service.project}`)">{{ service.name }}</RouterLink>

            <template v-else>{{ service.name }}</template>
          </dt>

          <dd>{{ service.text }}</dd>
        </div>
      </dl>
    </div>

    <div class="machine">
      <img :src="miniPc" :alt="m.server.photoAlt" width="1400" height="767" loading="lazy" />

      <h2>{{ m.server.specsTitle }}</h2>

      <dl>
        <div v-for="[label, value] in m.server.specs" :key="label">
          <dt>{{ label }}</dt>

          <dd>{{ value }}</dd>
        </div>
      </dl>
    </div>
  </section>

  <ServerStats />

  <section class="band band--violet">
    <blockquote>{{ m.server.quote }}</blockquote>
  </section>

  <section class="band columns">
    <h2>{{ m.server.relatedTitle }}</h2>

    <ul class="related">
      <li v-for="item in m.server.related" :key="item.project">
        <RouterLink :to="to(`/projects/${item.project}`)">{{ projectName(item.project) }}</RouterLink> {{ item.text }}
      </li>
    </ul>
  </section>
</template>

<style scoped>
.columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(2rem, 6vw, 5.5rem);
}

.top {
  align-items: center;
}

.steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14.5rem), 1fr));
  gap: 2.25rem 1.75rem;
  margin-top: 2.5rem;
  counter-reset: step;
}

.steps li {
  position: relative;
  padding-top: 2rem;
  border-top: 3px solid var(--line);
}

/* A dot on the line for each step */
.steps li::before {
  content: '';
  position: absolute;
  top: -0.75rem;
  left: 0;
  width: 1rem;
  height: 1rem;
  border: 4px solid var(--bg);
  border-radius: 50%;
  background: var(--accent);
}

.steps h3 {
  margin-bottom: 0.5rem;
}

.runs {
  background: var(--surface);
}

.services {
  margin-top: 1.75rem;
}

.services > div + div {
  margin-top: 1.5rem;
}

.services dt {
  font: 700 1.35rem/1.2 var(--display);
}

dd {
  margin: 0.25rem 0 0;
}

.machine {
  align-self: start;
  padding: clamp(1.5rem, 3vw, 2.25rem);
  border-radius: var(--radius);
  background: var(--night-950);
  color: #f3ecfa;
}

.machine img {
  width: 100%;
  margin-bottom: 1.5rem;
  border-radius: 0.75rem;
}

.machine dl {
  margin-top: 1.25rem;
}

.machine dl > div + div {
  margin-top: 1rem;
}

.machine dt {
  color: var(--violet-200);
}

.machine dd {
  font-weight: 600;
}

blockquote {
  max-width: 30ch;
  margin: 0;
  font: 700 clamp(1.6rem, 1.2rem + 1.6vw, 2.4rem) / 1.25 var(--display);
  text-wrap: balance;
}

.related {
  font-size: 1.15rem;
}

.related li + li {
  margin-top: 1.25rem;
}

@media (max-width: 760px) {
  .columns {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
