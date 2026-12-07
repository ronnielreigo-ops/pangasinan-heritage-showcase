<script setup lang="ts">
// Site detail page. Pre-rendered for every slug at build time.
const route = useRoute()
const { bySlug, sites } = useSites()

const site = bySlug(String(route.params.slug))
if (!site) {
  throw createError({ statusCode: 404, statusMessage: 'Heritage site not found', fatal: true })
}

// More from the same category, or any other site
const related = computed(() => {
  const same = sites.filter(s => s.slug !== site.slug && s.category === site.category)
  return (same.length ? same : sites.filter(s => s.slug !== site.slug)).slice(0, 2)
})

useHead({ title: site.name, meta: [{ name: 'description', content: site.summary }] })
</script>

<template>
  <article v-if="site">
    <header class="banner">
      <UiImage :src="site.image" :alt="site.imageAlt" priority fill class="banner__img" />
      <div class="banner__shade" />
      <div class="container banner__text">
        <UiButton to="/" variant="text" tone="light" size="sm" class="banner__back">
          <UiIcon name="arrowLeft" :size="18" /> All sites
        </UiButton>
        <UiTag :category="site.category" />
        <UiText variant="display" on-dark>{{ site.name }}</UiText>
        <UiText variant="lead" on-dark muted>{{ site.summary }}</UiText>
      </div>
    </header>

    <div class="container detail">
      <div class="detail__story">
        <UiText as="h2" variant="h2">About this place</UiText>
        <UiText v-for="(p, i) in site.description" :key="i">{{ p }}</UiText>
      </div>

      <aside class="facts" aria-labelledby="facts-title">
        <UiText id="facts-title" as="h2" variant="h3">Plan your visit</UiText>
        <dl class="facts__list">
          <div><dt><UiIcon name="pin" :size="18" /> Town</dt><dd>{{ site.town }}, Pangasinan</dd></div>
          <div><dt><UiIcon name="clock" :size="18" /> Best time</dt><dd>{{ site.bestTime }}</dd></div>
          <div><dt><UiIcon name="route" :size="18" /> Getting there</dt><dd>{{ site.gettingThere }}</dd></div>
        </dl>
      </aside>
    </div>

    <section class="container more" aria-labelledby="more-title">
      <UiText id="more-title" as="h2" variant="h2">Keep exploring</UiText>
      <!-- Full-width rows: each HeritageCard switches to its "row" layout by itself -->
      <ul class="more__list">
        <li v-for="r in related" :key="r.slug"><HeritageCard :site="r" /></li>
      </ul>
    </section>
  </article>
</template>

<style scoped>
.banner { position: relative; display: grid; align-items: end; min-height: 26rem; background: var(--forest-900); }
.banner__img { position: absolute; inset: 0; }
/* Strong gradient so the title stays readable on any picture */
.banner__shade { position: absolute; inset: 0; background: linear-gradient(to top, rgb(20 42 29 / 0.97) 15%, rgb(20 42 29 / 0.55) 65%, rgb(20 42 29 / 0.35)); }
.banner__text { position: relative; display: grid; gap: var(--space-3); justify-items: start; padding-block: var(--space-6) var(--space-7); }
.banner__back { margin-left: calc(-1 * var(--space-3)); }

.detail { display: grid; gap: var(--space-6); padding-top: var(--space-7); }
.detail__story { display: grid; gap: var(--space-4); align-content: start; }

.facts { align-self: start; padding: var(--space-5); border-radius: var(--radius-lg); background: var(--color-surface); box-shadow: var(--shadow-1); border-top: 6px solid var(--terracotta-500); }
.facts__list { display: grid; gap: var(--space-4); margin: var(--space-4) 0 0; }
.facts__list dt { display: flex; align-items: center; gap: var(--space-2); font-size: var(--text-xs); font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: var(--color-accent); }
.facts__list dd { margin: var(--space-1) 0 0; }

.more { display: grid; gap: var(--space-4); padding-top: var(--space-8); }
.more__list { display: grid; gap: var(--space-4); margin: 0; padding: 0; list-style: none; }

@media (min-width: 60rem) {
  .banner { min-height: 32rem; }
  .detail { grid-template-columns: 1fr 20rem; gap: var(--space-8); }
}
</style>
