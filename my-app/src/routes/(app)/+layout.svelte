<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { isAuthenticated } from '$lib/stores/auth';
  import { sidebarCollapsed, toggleSidebar } from '$lib/stores/sidebar';
  import AppSidebar from '$lib/components/layout/AppSidebar.svelte';

  onMount(() => {
    if (!$isAuthenticated) {
      goto('/');
    }
  });
</script>

<svelte:head>
  <link rel="stylesheet" href="/nxp-theme.css" />
</svelte:head>

{#if $isAuthenticated}
  <div class="app-layout">
    <AppSidebar />
    
    <!-- Mobile Header -->
    <header class="mobile-header">
      <button class="hamburger-btn" on:click={toggleSidebar} aria-label="Toggle menu">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M3 12h18M3 6h18M3 18h18" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>
      <div class="mobile-brand">
        <img src="/nxpLogo.jpg" alt="NXP" class="mobile-logo" />
        <span class="mobile-title">MIFARE 2GO</span>
      </div>
    </header>

    <main class="app-content" class:collapsed={$sidebarCollapsed}>
      <slot />
    </main>
  </div>
{/if}

<style>
  .app-layout {
    display: flex;
    min-height: 100vh;
    background-color: var(--nxp-bg-alt, #FAFBFC);
  }

  .mobile-header {
    display: none;
  }

  .app-content {
    flex: 1;
    margin-left: 280px;
    padding: 2rem;
    transition: margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    min-height: 100vh;
  }

  .app-content.collapsed {
    margin-left: 85px;
  }

  @media (max-width: 1024px) {
    .mobile-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 64px;
      padding: 0 1rem;
      background: white;
      border-bottom: 1px solid var(--nxp-border, #E0E4E8);
      z-index: 80;
      box-shadow: var(--nxp-shadow-sm);
    }

    .hamburger-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      padding: 0;
      background: none;
      border: none;
      color: var(--nxp-text, #2C3E50);
      cursor: pointer;
      border-radius: var(--nxp-radius-sm);
      transition: all 0.2s ease;
    }

    .hamburger-btn:hover {
      background: var(--nxp-hover-bg);
      color: var(--nxp-primary);
    }

    .mobile-brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .mobile-logo {
      width: 36px;
      height: 36px;
    }

    .mobile-title {
      font-size: 1.125rem;
      font-weight: 800;
      background: var(--nxp-gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .app-content {
      margin-left: 0;
      margin-top: 64px;
      padding: 1.5rem 1rem;
    }

    .app-content.collapsed {
      margin-left: 0;
    }
  }
</style>