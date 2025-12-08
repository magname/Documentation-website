<script>
  import { onMount } from 'svelte';
  import { theme } from '$lib/stores/theme';
  import { browser } from '$app/environment';

  // Initialize theme on mount
  onMount(() => {
    if (browser) {
      const stored = localStorage.getItem('theme') || 'light';
      theme.set(stored);
      document.documentElement.setAttribute('data-theme', stored);
    }
  });
</script>

<svelte:head>
  <link rel="stylesheet" href="/nxp-theme.css" />
</svelte:head>

<slot />

<style global>
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    margin: 0;
    font-family: 'Nunito Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
      Ubuntu, Cantarell, 'Helvetica Neue', sans-serif;
  }
</style>