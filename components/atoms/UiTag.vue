<script setup lang="ts">
/**
 * ATOM: UiTag
 * A small category label (Natural, Historical, Religious). Each
 * category has its own colour AND icon, so it is never told apart by
 * colour alone (WCAG 1.4.1). All three pass 4.5:1 text contrast.
 */
import type { SiteCategory } from '~/types/site'

const props = defineProps<{ category: SiteCategory }>()

const icon = computed(() => ({ Natural: 'leaf', Historical: 'landmark', Religious: 'church' } as const)[props.category])
</script>

<template>
  <span class="ui-tag" :class="`ui-tag--${category.toLowerCase()}`">
    <UiIcon :name="icon" :size="14" />
    {{ category }}
  </span>
</template>

<style scoped>
.ui-tag { display: inline-flex; align-items: center; gap: var(--space-1); padding: 0.2rem 0.6rem; border-radius: var(--radius-pill); font-size: var(--text-xs); font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; }
.ui-tag--natural { background: var(--cat-natural-bg); color: var(--cat-natural-fg); }
.ui-tag--historical { background: var(--cat-historical-bg); color: var(--cat-historical-fg); }
.ui-tag--religious { background: var(--cat-religious-bg); color: var(--cat-religious-fg); }
</style>
