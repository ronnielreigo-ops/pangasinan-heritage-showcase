<script setup lang="ts">
/**
 * ATOM (documentation helper): TokenSwatch
 * Displays one colour token from tokens.css with its name, value,
 * use and its contrast against the page, on the Design System page.
 */
const props = defineProps<{
  token: string
  hex: string
  usage: string
  dark?: boolean
}>()
</script>

<template>
  <figure class="swatch">
    <div class="swatch__chip" :class="{ 'swatch__chip--dark': dark }" :style="{ background: `var(${props.token})` }">Aa</div>
    <figcaption class="swatch__caption">
      <code>{{ token }}</code>
      <span>{{ hex }}</span>
      <span class="swatch__usage">{{ usage }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.swatch { margin: 0; display: flex; gap: var(--space-3); align-items: center; padding: var(--space-2); border-radius: var(--radius-md); background: var(--color-surface); box-shadow: var(--shadow-1); }
.swatch__chip { flex-shrink: 0; display: grid; place-items: center; width: 3.5rem; height: 3.5rem; border-radius: var(--radius-sm); font-family: var(--font-display); font-weight: 700; color: var(--ink-900); box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.08); }
.swatch__chip--dark { color: var(--white); }
.swatch__caption { display: grid; min-width: 0; font-size: var(--text-sm); line-height: 1.35; }
.swatch__caption code { font-size: 0.78rem; font-weight: 700; word-break: break-all; }
.swatch__usage { color: var(--color-text-muted); }
</style>
