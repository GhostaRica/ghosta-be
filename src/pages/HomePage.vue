<script setup lang="ts">
import { ExternalLink } from '@lucide/vue'
import BaseButton from '../components/core/BaseButton.vue'
import BaseIcon from '../components/core/BaseIcon.vue'
import BaseIllustration from '../components/core/BaseIllustration.vue'
import heroWide from '../assets/hero-wide.webp'
import heroSmall from '../assets/hero-small.webp'
import hero from '../assets/hero.webp'
import roland from '../assets/roland.webp'
import lammy from '../assets/sneks/lammy.webp'
import PokeableSnek from '../components/PokeableSnek.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { projects } from '../data/projects'
import { useI18n } from '../i18n'
import { usePageMeta } from '../composables/usePageMeta'

const { m, to } = useI18n()
usePageMeta(
  () => m.value.home.title,
  () => m.value.home.description,
)

const featured = projects.filter((project) => project.featured)
</script>

<template>
  <section class="hero">
    <picture>
      <!-- Wide screens get a wider shot, so the photo isn't zoomed in and cut off -->
      <source media="(min-aspect-ratio: 16/9) and (min-width: 1200px)" :srcset="heroWide" />

      <source media="(max-width: 600px)" :srcset="heroSmall" />

      <img class="photo" :src="hero" :alt="m.home.photoAlt" width="2000" height="1500" fetchpriority="high" />
    </picture>

    <div class="intro">
      <PokeableSnek class="mascot" />

      <div>
        <p class="hey">{{ m.home.hey }}</p>

        <h1>
          {{ m.home.im }} <span class="name">Roland Moons</span>,
        </h1>

        <p class="lead">{{ m.home.intro }}</p>

        <BaseButton :to="to('/projects')">{{ m.home.cta }}</BaseButton>
      </div>
    </div>

    <a class="arrows" href="#work" :aria-label="m.home.scroll">
      <BaseIcon name="scroll-arrows" :size="58" />
    </a>

    <p class="credit">{{ m.home.photoCredit }}</p>
  </section>

  <section id="work" class="band">
    <div class="heading">
      <h2>{{ m.home.building }}</h2>

      <RouterLink :to="to('/projects')">{{ m.home.all(projects.length) }}</RouterLink>
    </div>

    <div class="project-grid">
      <ProjectCard v-for="project in featured" :key="project.slug" :project="project" />
    </div>
  </section>

  <section class="band band--violet split">
    <div>
      <h2>{{ m.home.serverTitle }}</h2>

      <p class="lead">{{ m.home.serverText }}</p>

      <BaseButton :to="to('/server')" variant="secondary">{{ m.home.serverCta }}</BaseButton>
    </div>

    <BaseIllustration name="server" :label="m.server.drawing" />
  </section>

  <section id="about" class="band split split--photo">
    <img class="sticker portrait" :src="roland" :alt="m.home.aboutPhotoAlt" width="701" height="700" loading="lazy" />

    <div>
      <h2>{{ m.home.aboutTitle }}</h2>

      <p class="lead">{{ m.home.about[0] }}</p>

      <p>{{ m.home.about[1] }}</p>

      <BaseButton :to="to('/hobbies')">{{ m.home.hobbiesCta }}</BaseButton>
    </div>
  </section>

  <section class="band study">
    <div>
      <h2>{{ m.home.studyTitle }}</h2>

      <p class="lead">{{ m.home.study }}</p>

      <BaseButton href="https://thomasmore.be/nl/opleidingen/professionele-bachelor/elektronica-ict/application-development/sint-katelijne-waver/basistraject">
        <ExternalLink :size="18" aria-hidden="true" />
        
        {{ m.home.studyLink }}
      </BaseButton>
    </div>

    <img :src="lammy" :alt="m.home.studySnekAlt" width="317" height="480" loading="lazy" />
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 100svh;
  padding: 6rem max(var(--gutter), calc((100% - 72.5rem) / 2)) 7.5rem;
  overflow: hidden;
  background: var(--night-950);
  color: #fff;
}

.photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* Crop from the bottom first, so the head stays in view */
  object-position: 50% 30%;
}

/* Dark veil over the photo, as on the first version of the site */
.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgb(14 9 22 / 0.62);
}

.intro {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
  align-items: center;
  gap: clamp(1.75rem, 4vw, 4rem);
  max-width: 65rem;
}

.mascot {
  max-width: 13.25rem;
  justify-self: center;
}

.hey {
  font: 700 clamp(1.9rem, 1.5rem + 1.4vw, 2.6rem) / 1.1 var(--display);
}

h1 {
  margin-top: 0.5rem;
}

.name {
  color: var(--violet-200);
}

.lead {
  max-width: 58ch;
}

.btn {
  margin-top: 1.75rem;
}

.arrows {
  position: absolute;
  bottom: 2.25rem;
  left: 50%;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 4rem;
  height: 4.5rem;
  border-radius: 0.75rem;
  color: #fff;
  translate: -50%;
}

.arrows :deep(path) {
  animation: arrow 2s infinite;
}

.arrows :deep(path:nth-child(1)) {
  animation-delay: -1s;
}

.arrows :deep(path:nth-child(2)) {
  animation-delay: -0.5s;
}

@keyframes arrow {
  0%,
  80%,
  100% {
    opacity: 0;
  }
  40% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .arrows :deep(path) {
    opacity: 0.8;
  }
}

.credit {
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: 1;
  padding: 0.5rem 1rem;
  border-top-left-radius: 0.75rem;
  background: rgb(26 18 37 / 0.75);
  font-size: 0.9rem;
}

.heading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 2rem;
  margin-bottom: 2.25rem;
}

.split {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: clamp(2.25rem, 6vw, 5.5rem);
}

.split--photo {
  grid-template-columns: minmax(0, 4fr) minmax(0, 6fr);
}

.portrait {
  rotate: -2deg;
}

.lead + p {
  margin-top: 1em;
}

.study {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 12rem;
  align-items: center;
  gap: 3rem;
  background: var(--surface);
}

@media (max-width: 560px) {
  .hero {
    padding-top: 7.75rem;
  }
}

@media (max-width: 760px) {
  .intro {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.5rem;
  }

  .mascot {
    width: 6rem;
    justify-self: start;
    margin-left: 0.75rem;
  }
}

@media (max-width: 760px) {
  .split,
  .split--photo {
    grid-template-columns: minmax(0, 1fr);
  }

  .portrait {
    width: min(94%, 21.25rem);
    margin-inline: auto;
  }

  .study {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.75rem;
  }

  .study img {
    width: 8.25rem;
  }
}
</style>
