<script>
  import Sidebar from '$lib/components/layout/Sidebar.svelte';
  import MainContent from '$lib/components/layout/MainContent.svelte';
</script>

<div class="docs-layout">
  <Sidebar />
  <MainContent maxWidth="900px">
    <slot />
  </MainContent>
</div>

<style>
  .docs-layout {
    display: flex;
    flex: 1;
  }
</style>