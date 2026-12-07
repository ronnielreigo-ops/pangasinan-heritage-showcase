<script setup lang="ts">
/**
 * ATOM: UiText (Typography)
 * `variant` sets how text looks; `as` sets what it is in the HTML.
 * A card title can look like a small heading but be an <h3>, so the
 * page keeps a correct heading outline for screen readers.
 * Display and heading styles use a serif; body text uses the system sans.
 */
type Variant = 'display' | 'h1' | 'h2' | 'h3' | 'lead' | 'body' | 'small' | 'eyebrow' | 'stat'

const props = withDefaults(defineProps<{
  variant?: Variant
  as?: string
  muted?: boolean
  onDark?: boolean   // light text for the dark green hero/header/footer
}>(), {
  variant: 'body',
  muted: false,
  onDark: false
})

const defaultTag: Record<Variant, string> = {
  display: 'h1', h1: 'h1', h2: 'h2', h3: 'h3',
  lead: 'p', body: 'p', small: 'p', eyebrow: 'p', stat: 'p'
}
const tag = computed(() => props.as ?? defaultTag[props.variant])
</script>

<template>
  <component :is="tag" class="ui-text" :class="[`ui-text--${variant}`, { 'ui-text--muted': muted, 'ui-text--on-dark': onDark }]">
    <slot />
  </component>
</template>

<style scoped>
.ui-text { margin: 0; }

.ui-text--display { font-family: var(--font-display); font-size: var(--text-3xl); line-height: var(--leading-tight); font-weight: 700; letter-spacing: -0.01em; }
.ui-text--h1 { font-family: var(--font-display); font-size: var(--text-2xl); line-height: var(--leading-tight); font-weight: 700; }
.ui-text--h2 { font-family: var(--font-display); font-size: var(--text-xl); line-height: var(--leading-snug); font-weight: 700; }
.ui-text--h3 { font-size: var(--text-lg); line-height: var(--leading-snug); font-weight: 800; }
.ui-text--lead { font-size: var(--text-lg); line-height: 1.55; max-width: 60ch; }
.ui-text--body { max-width: 68ch; }
.ui-text--small { font-size: var(--text-sm); }
.ui-text--stat { font-family: var(--font-display); font-size: var(--text-2xl); font-weight: 700; line-height: 1; }

/* Eyebrow: small uppercase label with a short line before it */
.ui-text--eyebrow {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-xs);
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-accent);
}
.ui-text--eyebrow::before { content: ''; width: 1.5rem; height: 2px; background: currentColor; }

.ui-text--muted { color: var(--color-text-muted); }
.ui-text--on-dark { color: var(--color-text-on-dark); }
.ui-text--on-dark.ui-text--eyebrow { color: var(--color-accent-on-dark); }
.ui-text--on-dark.ui-text--muted { color: #d8e2da; } /* 9.6:1 on forest-900 */
</style>
