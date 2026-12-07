<script setup lang="ts">
/**
 * ORGANISM: HeritageGrid
 * Molecules used: SearchForm, HeritageCard. Atoms used: UiText, UiButton, UiIcon.
 * A searchable, filterable gallery of heritage sites. It receives the
 * sites as a prop (it never fetches data), filters them in the browser
 * (instant, no extra mobile data) and renders a HeritageCard for each.
 *
 * Responsive logic: an intrinsic grid with no media queries:
 *   grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr))
 * 1 column on phones, 2 on tablets, 3 on desktops. With `featureFirst`,
 * the first result spans two columns on wide screens; the HeritageCard's
 * container query then switches it to its wide "row" layout by itself.
 */
import type { HeritageSite } from '~/types/site'

const props = withDefaults(defineProps<{
  sites: HeritageSite[]
  categories?: string[]
  heading?: string
  intro?: string
  searchable?: boolean
  featureFirst?: boolean
}>(), {
  categories: () => [],
  heading: 'Heritage sites',
  searchable: true,
  featureFirst: false
})

const query = ref('')
const category = ref('')

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  return props.sites.filter((site) => {
    const text = `${site.name} ${site.town} ${site.summary} ${site.category}`.toLowerCase()
    return (!q || text.includes(q)) && (!category.value || site.category === category.value)
  })
})

const filtering = computed(() => query.value.trim() !== '' || category.value !== '')

function reset() {
  query.value = ''
  category.value = ''
}

const headingId = useId()
</script>

<template>
  <section class="gallery" :aria-labelledby="headingId">
    <div class="gallery__head">
      <UiText :id="headingId" as="h2" variant="h1">{{ heading }}</UiText>
      <UiText v-if="intro" muted>{{ intro }}</UiText>
    </div>

    <SearchForm v-if="searchable" v-model:query="query" v-model:category="category" :categories="categories" />

    <!-- Live region: the new count is read out after each filter change -->
    <p class="gallery__count" role="status" aria-live="polite">
      <strong>{{ results.length }}</strong> of {{ sites.length }} sites
      <template v-if="category"> · {{ category }}</template>
    </p>

    <ul v-if="results.length" class="gallery__grid" :class="{ 'gallery__grid--feature': featureFirst && !filtering }">
      <li v-for="(site, i) in results" :key="site.slug" class="gallery__item">
        <HeritageCard :site="site" :priority="i === 0" />
      </li>
    </ul>

    <div v-else class="gallery__empty">
      <UiIcon name="search" :size="36" />
      <UiText as="p" variant="h3">Nothing matches that search.</UiText>
      <UiText muted>Try a town name such as “Lingayen”, or show every category.</UiText>
      <UiButton variant="outline" @click="reset">Show all sites</UiButton>
    </div>
  </section>
</template>

<style scoped>
.gallery { display: grid; gap: var(--space-5); }
.gallery__head { display: grid; gap: var(--space-2); }
.gallery__count { margin: 0; font-size: var(--text-sm); color: var(--color-text-muted); }

.gallery__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
  gap: var(--space-5);
  margin: 0;
  padding: 0;
  list-style: none;
}
.gallery__item { min-width: 0; }
@media (min-width: 64rem) {
  .gallery__grid--feature .gallery__item:first-child { grid-column: span 2; }
}

.gallery__empty { display: grid; justify-items: center; gap: var(--space-3); padding: var(--space-7) var(--space-5); text-align: center; border: 2px dashed var(--color-divider); border-radius: var(--radius-lg); color: var(--color-accent); }
</style>
