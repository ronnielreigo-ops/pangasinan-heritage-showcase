<script setup lang="ts">
/**
 * MOLECULE: NavItem
 * Atoms used: UiIcon (optional), colour tokens.
 * One link in a navigation menu. NuxtLink adds aria-current="page" on
 * the current route; the styles key off that attribute, so what users
 * see and what screen readers hear always match.
 *
 * Responsive logic (`layout` prop):
 *  - 'bar'        desktop header: a gold underline marks the current page,
 *  - 'panel'      mobile menu panel: big 52px rows, gold bar on the left,
 *  - 'responsive' (default) panel below 48rem, bar from 48rem up. Pure CSS,
 *    so the pre-rendered HTML is right on every device before any JavaScript.
 * The item sits on the dark green header, so text is cream (14:1).
 */
import type { IconName } from '~/utils/icons'

withDefaults(defineProps<{
  to: string
  label: string
  icon?: IconName
  layout?: 'bar' | 'panel' | 'responsive'
}>(), { layout: 'responsive' })
</script>

<template>
  <li class="nav-item" :class="`nav-item--${layout}`">
    <NuxtLink :to="to" class="nav-item__link">
      <UiIcon v-if="icon" :name="icon" :size="20" />
      <span>{{ label }}</span>
    </NuxtLink>
  </li>
</template>

<style scoped>
.nav-item { list-style: none; }
.nav-item__link {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--color-text-on-dark);
  font-weight: 700;
  text-decoration: none;
  transition: background-color var(--duration), color var(--duration);
}

/* Panel (mobile) */
.nav-item--panel .nav-item__link,
.nav-item--responsive .nav-item__link { min-height: 52px; padding: var(--space-3) var(--space-4); border-radius: var(--radius-sm); font-size: var(--text-lg); }
.nav-item--panel .nav-item__link:hover,
.nav-item--responsive .nav-item__link:hover { background: var(--forest-700); }
.nav-item--panel .nav-item__link[aria-current='page'],
.nav-item--responsive .nav-item__link[aria-current='page'] { background: var(--forest-700); box-shadow: inset 4px 0 0 var(--gold-400); }

/* Bar (desktop) */
.nav-item--bar .nav-item__link { min-height: var(--tap-target); padding: var(--space-2) var(--space-3); font-size: var(--text-base); border-radius: 0; }
.nav-item--bar .nav-item__link:hover { color: var(--gold-400); background: none; }
.nav-item--bar .nav-item__link[aria-current='page'] { background: none; box-shadow: inset 0 -3px 0 var(--gold-400); }

@media (min-width: 48rem) {
  .nav-item--responsive .nav-item__link { min-height: var(--tap-target); padding: var(--space-2) var(--space-3); font-size: var(--text-base); border-radius: 0; }
  .nav-item--responsive .nav-item__link:hover { color: var(--gold-400); background: none; }
  .nav-item--responsive .nav-item__link[aria-current='page'] { background: none; box-shadow: inset 0 -3px 0 var(--gold-400); }
}
</style>
