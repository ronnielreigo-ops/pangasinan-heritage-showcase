<script setup lang="ts">
/**
 * ATOM: UiIcon
 * Inline SVG icons from utils/icons.ts: no icon font, no extra request.
 * Decorative by default (hidden from screen readers). Give it a `label`
 * when the icon is the only thing explaining a control.
 */
import { icons, type IconName } from '~/utils/icons'

const props = withDefaults(defineProps<{
  name: IconName
  size?: number
  label?: string
}>(), { size: 22 })
</script>

<template>
  <svg
    class="ui-icon"
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    fill="currentColor"
    focusable="false"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
  >
    <path :d="icons[props.name]" />
  </svg>
</template>

<style scoped>
.ui-icon { display: inline-block; flex-shrink: 0; vertical-align: middle; }
</style>
