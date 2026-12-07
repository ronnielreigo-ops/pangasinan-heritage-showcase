<script setup lang="ts">
/**
 * ATOM: UiImage
 * A fast, accessible image:
 *  - `alt` is required (alt="" only for decorative images),
 *  - width/height and aspect-ratio reserve its space (no layout shift),
 *  - lazy-loaded unless `priority` is set (use it for the first big image),
 *  - paths from public/ get the site's base path, so they also work on GitHub Pages.
 */
const props = withDefaults(defineProps<{
  src: string
  alt: string
  width?: number
  height?: number
  ratio?: string      // CSS aspect-ratio, e.g. '4 / 3'
  priority?: boolean
  radius?: 'none' | 'md' | 'lg'
  fill?: boolean      // fill the parent's height instead of using `ratio`
}>(), {
  width: 640,
  height: 480,
  ratio: '4 / 3',
  priority: false,
  radius: 'none',
  fill: false
})

const asset = useAssetUrl()
const resolvedSrc = computed(() => asset(props.src))
</script>

<template>
  <img
    class="ui-image"
    :class="[`ui-image--r-${radius}`, { 'ui-image--fill': fill }]"
    :src="resolvedSrc"
    :alt="alt"
    :width="width"
    :height="height"
    :loading="priority ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : 'auto'"
    decoding="async"
    :style="fill ? undefined : { aspectRatio: ratio }"
  >
</template>

<style scoped>
.ui-image { width: 100%; height: auto; object-fit: cover; background: var(--cream-100); }
.ui-image--fill { height: 100%; }
.ui-image--r-md { border-radius: var(--radius-md); }
.ui-image--r-lg { border-radius: var(--radius-lg); }
</style>
