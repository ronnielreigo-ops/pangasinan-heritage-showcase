<script setup lang="ts">
/**
 * ORGANISM: HeaderNav
 * Molecules used: NavItem. Atoms used: UiButton, UiIcon.
 * The site-wide dark green header: sun logo, brand and main navigation.
 *
 * Responsive logic (mobile-first, one breakpoint at 48rem / 768px):
 *  - Mobile: logo + "Menu" button. The button opens a full-width panel of
 *    large NavItems. aria-expanded/aria-controls report its state; Escape
 *    closes it and puts focus back on the button; it closes after navigating.
 *  - 768px and up: the button is hidden and the same list shows as a bar.
 * One list serves both layouts, so screen readers never hear it twice.
 */
const props = withDefaults(defineProps<{
  links?: { to: string, label: string }[]
}>(), {
  links: () => [
    { to: '/', label: 'Explore' },
    { to: '/about', label: 'About' },
    { to: '/design-system', label: 'Design System' }
  ]
})

const open = ref(false)
const toggleRef = ref<{ $el: HTMLElement } | null>(null)
const panelId = useId()

const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    open.value = false
    toggleRef.value?.$el?.focus()
  }
}
</script>

<template>
  <header class="header" @keydown="onKeydown">
    <div class="container header__bar">
      <NuxtLink to="/" class="header__brand">
        <span class="header__logo" aria-hidden="true"><UiIcon name="sun" :size="22" /></span>
        <span class="header__name">Pangasinan <span>Heritage</span></span>
      </NuxtLink>

      <UiButton
        ref="toggleRef"
        variant="text"
        tone="light"
        class="header__toggle"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-controls="panelId"
        @click="open = !open"
      >
        <UiIcon :name="open ? 'close' : 'menu'" />
        {{ open ? 'Close' : 'Menu' }}
      </UiButton>

      <nav :id="panelId" class="header__nav" :class="{ 'header__nav--open': open }" aria-label="Main">
        <ul class="header__list">
          <NavItem v-for="link in props.links" :key="link.to" :to="link.to" :label="link.label" />
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header { position: sticky; top: 0; z-index: 50; background: var(--forest-900); color: var(--color-text-on-dark); }
.header__bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; min-height: 4.25rem; }

.header__brand { display: inline-flex; align-items: center; gap: var(--space-3); min-height: var(--tap-target); color: inherit; text-decoration: none; }
.header__logo { display: grid; place-items: center; width: 2.25rem; height: 2.25rem; border-radius: 50%; background: var(--terracotta-500); color: var(--forest-900); }
.header__name { font-family: var(--font-display); font-size: var(--text-lg); font-weight: 700; line-height: 1; }
.header__name span { color: var(--gold-400); }

/* Mobile: hidden panel */
.header__nav { display: none; flex-basis: 100%; padding: var(--space-2) 0 var(--space-4); border-top: 1px solid var(--forest-700); }
.header__nav--open { display: block; }
.header__list { display: grid; gap: var(--space-1); margin: 0; padding: 0; }

/* Tablet and desktop: inline bar */
@media (min-width: 48rem) {
  .header__toggle { display: none; }
  .header__nav { display: block; flex-basis: auto; padding: 0; border: 0; }
  .header__list { display: flex; gap: var(--space-2); }
}
</style>
