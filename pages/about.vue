<script setup lang="ts">
useHead({ title: 'About' })

const goals = [
  { icon: 'sun', title: 'Lightning fast', text: 'Pages are pre-rendered to static HTML, fonts are the phone\'s own, and images load only when scrolled to.' },
  { icon: 'search', title: 'Mobile-first', text: 'Every layout starts at 320px and adds columns as the screen grows.' },
  { icon: 'landmark', title: 'Maintainable', text: 'An Atomic Design component library, with site content in its own data file.' },
  { icon: 'leaf', title: 'Accessible', text: 'Built to WCAG 2.1 AA: landmarks, a skip link, strong contrast, visible focus and labelled controls.' },
  { icon: 'route', title: 'Deployable', text: 'npm run generate outputs a folder of static files for GitHub Pages or any CDN.' }
] as const
</script>

<template>
  <div class="container about">
    <UiText variant="eyebrow">About the guide</UiText>
    <UiText variant="display">Made for every phone in the province</UiText>
    <UiText variant="lead" muted>
      The Pangasinan Heritage Digital Showcase helps tourists and locals discover the province's natural, historical
      and religious landmarks, even on slow 3G and 4G connections.
    </UiText>

    <ul class="about__goals">
      <li v-for="g in goals" :key="g.title" class="goal">
        <span class="goal__icon"><UiIcon :name="g.icon" /></span>
        <UiText as="h2" variant="h3">{{ g.title }}</UiText>
        <UiText muted>{{ g.text }}</UiText>
      </li>
    </ul>

    <UiButton to="/design-system" variant="outline">See the design system <UiIcon name="arrowRight" /></UiButton>
  </div>
</template>

<style scoped>
.about { display: grid; gap: var(--space-4); padding-top: var(--space-7); justify-items: start; }
.about__goals { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr)); gap: var(--space-4); width: 100%; margin: var(--space-4) 0; padding: 0; list-style: none; }
.goal { display: grid; gap: var(--space-2); align-content: start; padding: var(--space-5); border-radius: var(--radius-lg); background: var(--color-surface); box-shadow: var(--shadow-1); }
.goal__icon { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: 50%; background: var(--forest-100); color: var(--forest-700); }
</style>
