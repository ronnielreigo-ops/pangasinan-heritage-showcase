<script setup lang="ts">
/**
 * MOLECULE: SearchForm
 * Atoms used: UiIcon, UiButton (as toggle chips).
 * A search field plus one-tap category chips. It holds no data: it
 * reports the text and the chosen category through v-model, and the
 * parent organism (HeritageGrid) does the filtering. Any page can reuse it.
 *
 * Chips are real <button>s with aria-pressed, grouped and labelled, so
 * screen readers announce "Historical, toggle button, pressed".
 *
 * Responsive logic (container query on the form):
 *  - narrow: search field on top, chips below (wrapping onto a second line if needed),
 *  - wide (>= 40rem): search field and chips on one row.
 */
const query = defineModel<string>('query', { default: '' })
const category = defineModel<string>('category', { default: '' })

withDefaults(defineProps<{
  categories?: string[]
  label?: string
  placeholder?: string
}>(), {
  categories: () => [],
  label: 'Search sites',
  placeholder: 'Try “Bolinao” or “beach”'
})

const inputId = useId()
const groupId = useId()

function choose(value: string) {
  category.value = category.value === value ? '' : value
}
</script>

<template>
  <div class="search-slot">
    <form class="search" role="search" @submit.prevent>
      <div class="search__field">
        <label :for="inputId" class="visually-hidden">{{ label }}</label>
        <UiIcon name="search" :size="20" class="search__icon" />
        <input
          :id="inputId"
          v-model="query"
          class="search__input"
          type="search"
          :placeholder="placeholder"
          autocomplete="off"
          enterkeyhint="search"
        >
      </div>

      <div v-if="categories.length" class="search__chips" role="group" :aria-labelledby="groupId">
        <span :id="groupId" class="visually-hidden">Filter by category</span>
        <UiButton variant="outline" size="sm" :pressed="category === ''" @click="category = ''">All</UiButton>
        <UiButton
          v-for="c in categories"
          :key="c"
          variant="outline"
          size="sm"
          :pressed="category === c"
          @click="choose(c)"
        >
          {{ c }}
        </UiButton>
      </div>
    </form>
  </div>
</template>

<style scoped>
.search-slot { container-type: inline-size; }
.search { display: grid; gap: var(--space-3); }

.search__field { position: relative; }
.search__icon { position: absolute; left: var(--space-4); top: 50%; transform: translateY(-50%); color: var(--color-text-muted); pointer-events: none; }
.search__input {
  width: 100%;
  min-height: 3.25rem;
  padding: var(--space-2) var(--space-4) var(--space-2) 3rem;
  border: 2px solid var(--color-field-border);  /* 7.6:1, meets WCAG 1.4.11 */
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
  font-size: max(16px, 1rem);                   /* no iOS zoom on focus */
}
.search__input:focus { border-color: var(--color-primary); }

.search__chips {
  display: flex;
  flex-wrap: wrap;            /* on small phones chips wrap to a second line, so none are hidden */
  gap: var(--space-2);
}
.search__chips :deep(.ui-btn) { flex-shrink: 0; border-radius: var(--radius-pill); }

@container (min-width: 40rem) {
  .search { grid-template-columns: minmax(16rem, 1fr) auto; align-items: center; }
}
</style>
