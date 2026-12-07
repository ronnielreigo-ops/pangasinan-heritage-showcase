<script setup lang="ts">
/**
 * MOLECULE: HeritageCard
 * Atoms used: UiImage, UiText, UiTag, UiIcon.
 * A preview of one tourist site that links to its detail page.
 *
 * Responsive logic: a CONTAINER QUERY. The card reads the width of the
 * slot it is placed in, not the screen:
 *  - narrow slot (< 30rem): "poster" card. The image fills the card and the
 *    name sits on a dark gradient at the bottom (white text, 12:1 or more),
 *  - wide slot (>= 30rem): "row" card. Image on the left, text on a white
 *    panel on the right, with the summary visible.
 */
import type { HeritageSite } from '~/types/site'

withDefaults(defineProps<{
  site: HeritageSite
  headingLevel?: 'h2' | 'h3'
  priority?: boolean
}>(), { headingLevel: 'h3', priority: false })
</script>

<template>
  <div class="card-slot">
    <article class="card">
      <div class="card__media">
        <UiImage :src="site.image" :alt="site.imageAlt" :priority="priority" fill />
      </div>
      <div class="card__body">
        <UiTag :category="site.category" class="card__tag" />
        <UiText :as="headingLevel" variant="h3" class="card__title">
          <!-- One real link per card, stretched over the card (see ::after) -->
          <NuxtLink :to="`/sites/${site.slug}`" class="card__link">{{ site.name }}</NuxtLink>
        </UiText>
        <p class="card__town"><UiIcon name="pin" :size="16" /> {{ site.town }}</p>
        <p class="card__summary">{{ site.summary }}</p>
        <span class="card__more" aria-hidden="true">Explore <UiIcon name="arrowRight" :size="16" /></span>
      </div>
    </article>
  </div>
</template>

<style scoped>
.card-slot { container-type: inline-size; height: 100%; }

/* ---------- Narrow: poster card ---------- */
.card {
  position: relative;
  height: 100%;
  min-height: 22rem;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--forest-900);
  box-shadow: var(--shadow-1);
  transition: transform var(--duration), box-shadow var(--duration);
}
.card:hover, .card:focus-within { transform: translateY(-3px); box-shadow: var(--shadow-2); }
.card:focus-within { outline: 3px solid var(--color-focus); outline-offset: 3px; }

.card__media { position: absolute; inset: 0; }
.card__media :deep(img) { transition: transform 400ms ease; }
.card:hover .card__media :deep(img) { transform: scale(1.04); }

.card__body {
  position: absolute;
  inset: auto 0 0 0;
  display: grid;
  gap: var(--space-2);
  padding: var(--space-7) var(--space-5) var(--space-5);
  /* Dark gradient so white text stays readable on any image */
  background: linear-gradient(to top, rgb(20 42 29 / 0.97) 0%, rgb(20 42 29 / 0.92) 55%, rgb(20 42 29 / 0) 100%);
  color: var(--color-text-on-dark);
}
.card__tag { justify-self: start; }
.card__title { color: inherit; }
.card__link { color: inherit; text-decoration: none; }
.card__link::after { content: ''; position: absolute; inset: 0; }
.card__link:focus-visible { outline: none; box-shadow: none; }
.card__town { display: flex; align-items: center; gap: var(--space-1); margin: 0; font-size: var(--text-sm); color: #d8e2da; }
.card__summary { display: none; margin: 0; }
.card__more { display: inline-flex; align-items: center; gap: var(--space-1); font-size: var(--text-sm); font-weight: 800; color: var(--gold-400); }

/* ---------- Wide: row card ---------- */
@container (min-width: 30rem) {
  .card { display: grid; grid-template-columns: 42% 1fr; min-height: 0; background: var(--color-surface); }
  .card__media { position: relative; inset: auto; min-height: 14rem; }
  .card__body { position: static; align-content: center; padding: var(--space-5) var(--space-6); background: none; color: var(--color-text); }
  .card__town { color: var(--color-text-muted); }
  .card__summary { display: block; color: var(--color-text); }
  .card__more { color: var(--color-accent); }
  .card__link:hover { color: var(--color-primary); text-decoration: underline; }
}
</style>
