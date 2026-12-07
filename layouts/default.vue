<template>
  <div class="layout">
    <a href="#main" class="skip-link">Skip to main content</a>
    <HeaderNav />
    <main id="main" class="layout__main" tabindex="-1">
      <slot />
    </main>
    <footer class="footer">
      <div class="container footer__inner">
        <p class="footer__brand">Pangasinan <span>Heritage</span></p>
        <p>A student project by Ronniel Riego for Urdaneta City University (CITE), Elective 4.</p>
        <p class="footer__note">Illustrations are original placeholders, to be replaced with licensed photos from the Provincial Tourism Office.</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: grid; grid-template-rows: auto 1fr auto; }
.layout__main:focus { outline: none; box-shadow: none; }
.footer { margin-top: var(--space-8); padding-block: var(--space-7); background: var(--forest-900); color: var(--color-text-on-dark); font-size: var(--text-sm); }
.footer__inner { display: grid; gap: var(--space-2); }
.footer p { margin: 0; }
.footer__brand { font-family: var(--font-display); font-size: var(--text-lg); font-weight: 700; }
.footer__brand span { color: var(--gold-400); }
.footer__note { color: #d8e2da; }
</style>
