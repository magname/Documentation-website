<script>
  export let maxWidth = '800px';
</script>

<main class="nxp-main-content" style="--max-width: {maxWidth}">
  <div class="nxp-main-content__inner">
    <slot />
  </div>
</main>

<style>
  .nxp-main-content {
    flex: 1;
    min-width: 0;
    padding: 2rem 1.5rem;
  }

  .nxp-main-content__inner {
    max-width: var(--max-width);
    margin: 0 auto;
  }

  @media (max-width: 768px) {
    .nxp-main-content {
      padding: 1.5rem 1rem;
    }
  }
</style>