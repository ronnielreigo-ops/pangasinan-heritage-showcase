<script setup lang="ts">
/**
 * ATOM: UiButton
 * Every clickable action in the showcase. Renders the right element:
 *  - <NuxtLink> when `to` is set (a page inside the site),
 *  - <a> when `href` is set (an external page or an #anchor),
 *  - <button> otherwise.
 * `tone="light"` is for buttons placed on the dark green hero or header.
 * All sizes keep a 44px minimum touch target (WCAG 2.5.5).
 */
type Variant = 'solid' | 'outline' | 'text'
type Size = 'sm' | 'md' | 'lg'

const props = withDefaults(defineProps<{
  variant?: Variant
  size?: Size
  tone?: 'default' | 'light'
  to?: string
  href?: string
  type?: 'button' | 'submit' | 'reset'
  block?: boolean
  pressed?: boolean      // toggle buttons (e.g. category chips); sets aria-pressed
  disabled?: boolean
}>(), {
  variant: 'solid',
  size: 'md',
  tone: 'default',
  type: 'button',
  block: false,
  pressed: undefined,
  disabled: false
})

const tag = computed(() => {
  if (props.to) return resolveComponent('NuxtLink')
  if (props.href) return 'a'
  return 'button'
})

const bindings = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) {
    const external = /^https?:\/\//.test(props.href)
    return external ? { href: props.href, rel: 'noopener', target: '_blank' } : { href: props.href }
  }
  return { type: props.type, disabled: props.disabled, 'aria-pressed': props.pressed }
})
</script>

<template>
  <component
    :is="tag"
    v-bind="bindings"
    class="ui-btn"
    :class="[`ui-btn--${variant}`, `ui-btn--${size}`, `ui-btn--tone-${tone}`, { 'ui-btn--block': block, 'is-pressed': pressed }]"
  >
    <slot />
  </component>
</template>

<style scoped>
.ui-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: var(--tap-target);
  padding: var(--space-2) var(--space-5);
  border: 2px solid transparent;
  border-radius: var(--radius-sm);
  font: inherit;
  font-weight: 700;
  letter-spacing: 0.01em;
  line-height: 1.2;
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--duration), color var(--duration), border-color var(--duration), transform var(--duration);
}
.ui-btn:active { transform: translateY(1px); }
.ui-btn--sm { padding: var(--space-1) var(--space-3); font-size: var(--text-sm); }
.ui-btn--lg { padding: var(--space-3) var(--space-6); font-size: var(--text-lg); }
.ui-btn--block { display: flex; width: 100%; }

/* On light backgrounds */
.ui-btn--solid { background: var(--color-primary); color: var(--color-on-primary); }
.ui-btn--solid:hover { background: var(--color-primary-hover); }
.ui-btn--outline { background: transparent; color: var(--color-primary); border-color: var(--color-primary); }
.ui-btn--outline:hover, .ui-btn--outline.is-pressed { background: var(--color-tint); }
.ui-btn--text { background: transparent; color: var(--color-primary); padding-inline: var(--space-3); }
.ui-btn--text:hover { background: var(--color-tint); }

/* On the dark green hero or header */
.ui-btn--tone-light.ui-btn--solid { background: var(--gold-400); color: var(--ink-900); }
.ui-btn--tone-light.ui-btn--solid:hover { background: #f3cd73; }
.ui-btn--tone-light.ui-btn--outline { color: var(--color-text-on-dark); border-color: var(--color-text-on-dark); }
.ui-btn--tone-light.ui-btn--outline:hover { background: var(--forest-500); }
.ui-btn--tone-light.ui-btn--text { color: var(--color-text-on-dark); }
.ui-btn--tone-light.ui-btn--text:hover { background: var(--forest-500); }

/* Pressed toggle (selected chip) */
.ui-btn--outline.is-pressed { border-color: var(--color-primary); box-shadow: inset 0 0 0 1px var(--color-primary); }

.ui-btn:disabled { opacity: 0.55; cursor: not-allowed; }
</style>
