<script setup lang="ts">
// Living style guide: every component rendered with real props, grouped by
// Atomic Design level. Each block has an id for direct links and screenshots,
// e.g. /design-system#heritage-card
const { sites, categories } = useSites()
useHead({ title: 'Design System' })

const colors = [
  { token: '--forest-900', hex: '#142A1D', usage: 'Header, hero, footer', dark: true },
  { token: '--forest-700', hex: '#1F3D2B', usage: 'Primary actions, links', dark: true },
  { token: '--forest-500', hex: '#3D6B4F', usage: 'Hover on dark', dark: true },
  { token: '--forest-100', hex: '#E6EFE8', usage: 'Tints, selected chips' },
  { token: '--terracotta-700', hex: '#A3461F', usage: 'Eyebrows, accents', dark: true },
  { token: '--terracotta-500', hex: '#E8743B', usage: 'Sun accent (decorative)' },
  { token: '--gold-400', hex: '#E9B949', usage: 'Focus halo, on-dark accent' },
  { token: '--cream-50', hex: '#FBF8F2', usage: 'Page background' },
  { token: '--cream-100', hex: '#F4ECDD', usage: 'Panels, placeholders' },
  { token: '--ink-900', hex: '#1C1917', usage: 'Body text', dark: true },
  { token: '--ink-600', hex: '#57534E', usage: 'Muted text, field borders', dark: true },
  { token: '--ink-300', hex: '#C9C0B3', usage: 'Dividers (decorative)' }
]
const iconNames = ['search', 'menu', 'close', 'pin', 'arrowRight', 'arrowLeft', 'sun', 'clock', 'route', 'leaf', 'landmark', 'church'] as const

const demoQuery = ref('')
const demoCategory = ref('')
</script>

<template>
  <div class="container ds">
    <header class="ds__intro">
      <UiText variant="eyebrow">Atomic Design</UiText>
      <UiText variant="display">Design System</UiText>
      <UiText variant="lead" muted>Atoms make molecules; molecules make organisms. Every block below is the real component.</UiText>
    </header>

    <UiText as="h2" variant="h1" class="ds__level"><span>01</span> Atoms</UiText>

    <section id="button" class="ds__block" aria-labelledby="h-button">
      <UiText id="h-button" as="h3" variant="h2">Button</UiText>
      <div class="ds__row">
        <UiButton>Solid</UiButton>
        <UiButton variant="outline">Outline</UiButton>
        <UiButton variant="text">Text</UiButton>
        <UiButton disabled>Disabled</UiButton>
        <UiButton variant="outline" size="sm" :pressed="true">Pressed chip</UiButton>
      </div>
      <div class="ds__row">
        <UiButton size="sm">Small</UiButton>
        <UiButton>Medium</UiButton>
        <UiButton size="lg">Large <UiIcon name="arrowRight" /></UiButton>
      </div>
      <div class="ds__dark ds__row">
        <UiButton tone="light">On dark</UiButton>
        <UiButton tone="light" variant="outline">Outline on dark</UiButton>
        <UiButton tone="light" variant="text">Text on dark</UiButton>
      </div>
    </section>

    <section id="typography" class="ds__block" aria-labelledby="h-typo">
      <UiText id="h-typo" as="h3" variant="h2">Typography</UiText>
      <div class="ds__stack">
        <UiText variant="eyebrow" as="p">Eyebrow · section label</UiText>
        <UiText variant="display" as="p">Display · Hundred Islands</UiText>
        <UiText variant="h1" as="p">Heading 1 · Cape Bolinao</UiText>
        <UiText variant="h2" as="p">Heading 2 · Provincial Capitol</UiText>
        <UiText variant="h3" as="p">Heading 3 · Tondaligan Blue Beach</UiText>
        <UiText variant="lead">Lead · An opening paragraph that sets the scene.</UiText>
        <UiText>Body · Reading text at 16px with a 1.65 line height, capped at 68 characters per line.</UiText>
        <UiText variant="small" muted>Small, muted · captions and details.</UiText>
        <div class="ds__row"><UiTag v-for="c in categories" :key="c" :category="c" /></div>
      </div>
    </section>

    <section id="color-tokens" class="ds__block" aria-labelledby="h-colors">
      <UiText id="h-colors" as="h3" variant="h2">Color Tokens</UiText>
      <div class="ds__swatches"><TokenSwatch v-for="c in colors" :key="c.token" v-bind="c" /></div>
    </section>

    <section id="icon" class="ds__block" aria-labelledby="h-icon">
      <UiText id="h-icon" as="h3" variant="h2">Icon</UiText>
      <ul class="ds__icons">
        <li v-for="n in iconNames" :key="n"><UiIcon :name="n" :size="30" /><code>{{ n }}</code></li>
      </ul>
    </section>

    <section id="image" class="ds__block" aria-labelledby="h-image">
      <UiText id="h-image" as="h3" variant="h2">Image</UiText>
      <div class="ds__images">
        <figure><UiImage :src="sites[0].image" :alt="sites[0].imageAlt" radius="lg" /><figcaption>ratio 4 / 3, radius lg</figcaption></figure>
        <figure><UiImage :src="sites[1].image" :alt="sites[1].imageAlt" ratio="1 / 1" radius="md" /><figcaption>ratio 1 / 1, radius md</figcaption></figure>
        <figure><UiImage :src="sites[5].image" :alt="sites[5].imageAlt" ratio="16 / 9" /><figcaption>ratio 16 / 9, square corners</figcaption></figure>
      </div>
    </section>

    <UiText as="h2" variant="h1" class="ds__level"><span>02</span> Molecules</UiText>

    <section id="heritage-card" class="ds__block" aria-labelledby="h-card">
      <UiText id="h-card" as="h3" variant="h2">Heritage Card</UiText>
      <UiText variant="small" muted>The same component in a narrow slot (poster card) and a wide slot (row card).</UiText>
      <div class="ds__cards">
        <div class="ds__card-narrow"><HeritageCard :site="sites[0]" /></div>
        <div class="ds__card-wide"><HeritageCard :site="sites[3]" /></div>
      </div>
    </section>

    <section id="search-form" class="ds__block" aria-labelledby="h-search">
      <UiText id="h-search" as="h3" variant="h2">Search Form</UiText>
      <SearchForm v-model:query="demoQuery" v-model:category="demoCategory" :categories="categories" />
      <UiText variant="small" muted>v-model → query: “{{ demoQuery }}”, category: “{{ demoCategory || 'All' }}”</UiText>
      <div class="ds__narrow"><SearchForm :categories="categories" label="Search (narrow slot)" /></div>
    </section>

    <section id="nav-item" class="ds__block" aria-labelledby="h-nav">
      <UiText id="h-nav" as="h3" variant="h2">Navigation Item</UiText>
      <div class="ds__navs">
        <div>
          <UiText variant="small" muted>layout="bar" (desktop)</UiText>
          <nav class="ds__dark" aria-label="Bar layout example">
            <ul class="ds__nav-bar"><NavItem to="/design-system" label="Current page" layout="bar" /><NavItem to="/about" label="About" layout="bar" /></ul>
          </nav>
        </div>
        <div>
          <UiText variant="small" muted>layout="panel" with icons (mobile)</UiText>
          <nav class="ds__dark" aria-label="Panel layout example">
            <ul class="ds__nav-panel"><NavItem to="/design-system" label="Current page" icon="landmark" layout="panel" /><NavItem to="/about" label="About" icon="pin" layout="panel" /></ul>
          </nav>
        </div>
      </div>
    </section>

    <UiText as="h2" variant="h1" class="ds__level"><span>03</span> Organisms</UiText>

    <section id="header-navigation" class="ds__block" aria-labelledby="h-header">
      <UiText id="h-header" as="h3" variant="h2">Header Navigation</UiText>
      <UiText muted>The green header at the top of this page is the HeaderNav organism. Narrow the window below 768px to see the Menu button and panel.</UiText>
    </section>

    <section id="heritage-grid" class="ds__block" aria-labelledby="h-grid">
      <UiText id="h-grid" as="h3" variant="h2">Heritage Grid</UiText>
      <HeritageGrid :sites="sites.slice(0, 3)" :categories="categories" heading="Heritage Grid (3 sites)" />
    </section>
  </div>
</template>

<style scoped>
.ds { display: grid; gap: var(--space-6); padding-top: var(--space-7); }
.ds__intro { display: grid; gap: var(--space-3); justify-items: start; }
.ds__level { display: flex; align-items: baseline; gap: var(--space-3); margin-top: var(--space-6); }
.ds__level span { font-family: var(--font-sans); font-size: var(--text-sm); font-weight: 800; color: var(--color-accent); }
.ds__block { display: grid; gap: var(--space-4); padding: var(--space-5); border-radius: var(--radius-lg); background: var(--color-surface); box-shadow: var(--shadow-1); scroll-margin-top: 5.5rem; }
.ds__row { display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: center; }
.ds__dark { padding: var(--space-4); border-radius: var(--radius-md); background: var(--forest-900); }
.ds__stack { display: grid; gap: var(--space-3); }
.ds__narrow { max-width: 20rem; }
.ds__swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr)); gap: var(--space-3); }
.ds__icons { display: flex; flex-wrap: wrap; gap: var(--space-4); margin: 0; padding: 0; list-style: none; }
.ds__icons li { display: grid; justify-items: center; gap: var(--space-1); min-width: 5.5rem; color: var(--color-primary); }
.ds__icons code { font-size: 0.75rem; color: var(--color-text-muted); }
.ds__images { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 13rem), 1fr)); gap: var(--space-4); }
.ds__images figure { margin: 0; display: grid; gap: var(--space-2); font-size: var(--text-sm); color: var(--color-text-muted); }
.ds__cards { display: grid; gap: var(--space-5); }
.ds__card-narrow { max-width: 20rem; }
.ds__navs { display: grid; gap: var(--space-5); grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr)); }
.ds__nav-bar { display: flex; margin: 0; padding: 0; }
.ds__nav-panel { display: grid; gap: var(--space-1); margin: 0; padding: 0; }
</style>
