<script>
  import Header from './Header.svelte';
  import Footer from './Footer.svelte';
</script>

<div class="nxp-app-shell">
  <Header />
  
  <div class="nxp-app-shell__body">
    <slot />
  </div>
  
  <Footer />
</div>

<style>
  .nxp-app-shell {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background-color: var(--nxp-bg, #ffffff);
    color: var(--nxp-text, #333);
  }

  .nxp-app-shell__body {
    display: flex;
    flex: 1;
  }
</style>