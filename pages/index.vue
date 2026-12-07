<script setup lang="ts">
// Home: dark green hero with key numbers, then the HeritageGrid gallery.
const { sites, categories, towns } = useSites()
useHead({ title: 'Explore' })

const heroSite = sites[0]
</script>

<template>
  <div>
    <section class="hero" aria-labelledby="hero-title">
      <div class="container hero__inner">
        <div class="hero__text">
          <UiText variant="eyebrow" on-dark>Province of Pangasinan</UiText>
          <UiText id="hero-title" variant="display" on-dark>Islands, lighthouses and centuries-old churches</UiText>
          <UiText variant="lead" on-dark muted>
            A light, fast guide to the heritage of Pangasinan, built to load quickly on mobile data.
          </UiText>
          <div class="hero__actions">
            <UiButton href="#sites" tone="light" size="lg">Explore the sites <UiIcon name="arrowRight" /></UiButton>
            <UiButton to="/about" variant="outline" tone="light" size="lg">About the guide</UiButton>
          </div>
          <dl class="hero__stats">
            <div><dt>Heritage sites</dt><dd>{{ sites.length }}</dd></div>
            <div><dt>Towns and cities</dt><dd>{{ towns.length }}</dd></div>
            <div><dt>Categories</dt><dd>{{ categories.length }}</dd></div>
          </dl>
        </div>
        <div class="hero__art">
          <UiImage :src="heroSite.image" alt="" radius="lg" priority />
        </div>
      </div>
    </section>

    <div id="sites" class="container page-section">
      <HeritageGrid
        :sites="sites"
        :categories="categories"
        heading="Find a place to visit"
        intro="Search by name or town, or tap a category."
        feature-first
      />
    </div>
  </div>
</template>

<style scoped>
.hero { background: var(--forest-900); padding-block: var(--space-7) var(--space-8); overflow: hidden; }
.hero__inner { display: grid; gap: var(--space-7); align-items: center; }
.hero__text { display: grid; gap: var(--space-4); justify-items: start; }
.hero__actions { display: flex; flex-wrap: wrap; gap: var(--space-3); margin-top: var(--space-2); }

.hero__stats { display: grid; grid-template-columns: repeat(3, auto); gap: var(--space-5); margin: var(--space-4) 0 0; padding-top: var(--space-5); border-top: 1px solid var(--forest-500); }
.hero__stats div { display: grid; gap: var(--space-1); }
.hero__stats dt { order: 2; font-size: var(--text-xs); color: #d8e2da; text-transform: uppercase; letter-spacing: 0.08em; }
.hero__stats dd { order: 1; margin: 0; font-family: var(--font-display); font-size: var(--text-2xl); font-weight: 700; color: var(--gold-400); line-height: 1; }

/* The illustration is decorative (alt=""), so it is hidden on small phones to save space */
.hero__art { display: none; }

@media (min-width: 56rem) {
  .hero__inner { grid-template-columns: 1.2fr 1fr; }
  .hero__art { display: block; transform: rotate(2deg); box-shadow: var(--shadow-2); border-radius: var(--radius-lg); }
}

.page-section { padding-top: var(--space-7); scroll-margin-top: 5rem; }
</style>
