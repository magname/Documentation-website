<script>
  import AppShell from '$lib/components/layout/AppShell.svelte';
  import { theme } from '$lib/stores/theme';
  import { onMount } from 'svelte';

  // Initialize theme on mount
  onMount(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme') || 'light';
      theme.set(stored);
      document.documentElement.setAttribute('data-theme', stored);
    }
  });
</script>

<AppShell>
  <slot />
</AppShell>

<style global>
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
      Ubuntu, Cantarell, 'Helvetica Neue', sans-serif;
  }
</style>