<script lang="ts">
  import { page } from '$app/stores';
  import { theme } from '$lib/stores/theme';
  import { toggleSidebar } from '$lib/stores/sidebar';
  // import Button from '$lib/components/ui/Button.svelte';

  interface NavLink {
    label: string;
    href: string;
  }

  const navLinks: NavLink[] = [
    { label: 'Docs', href: '/docs/introduction' },
    { label: 'Guides', href: '/docs/getting-started' },
    { label: 'API', href: '/docs/api/overview' },
    { label: 'About', href: '/#about' }
  ];

  function toggleTheme(): void {
    theme.update((t: string) => t === 'light' ? 'dark' : 'light');
  }

  $: currentPath = $page.url.pathname;
</script>

<header class="nxp-header">
  <div class="nxp-header__container">
    <div class="nxp-header__left">
      <!-- Mobile menu button -->
      <button
        class="nxp-header__menu-btn"
        on:click={toggleSidebar}
        aria-label="Toggle menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M3 12h18M3 6h18M3 18h18" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>

      <!-- Logo -->
      <a href="/" class="nxp-header__logo">
        <img src="/nxpLogo.jpg" alt="NXP Logo" class="nxp-header__logo-img" />
        <span class="nxp-header__logo-divider"></span>
        <span class="nxp-header__logo-text">Docs</span>
      </a>

      <!-- Desktop Navigation -->
      <nav class="nxp-header__nav">
        {#each navLinks as link (link.href)}
          {@const currentLink = link as NavLink}
          <a
            href={currentLink.href}
            class="nxp-header__nav-link"
            class:active={currentPath.startsWith(currentLink.href)}
          >
            {currentLink.label}
          </a>
        {/each}
      </nav>
    </div>

    <div class="nxp-header__right">
      <!-- Theme Toggle -->
      <button
        class="nxp-header__theme-btn"
        on:click={toggleTheme}
        aria-label="Toggle theme"
      >
        {#if $theme === 'light'}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke-width="2"/>
          </svg>
        {:else}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="5" stroke-width="2"/>
            <path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke-width="2"/>
          </svg>
        {/if}
      </button>
    </div>
  </div>
</header>

<style>
  .nxp-header {
    position: sticky;
    top: 0;
    z-index: 100;
    background-color: var(--nxp-header-bg, #ffffff);
    border-bottom: 1px solid var(--nxp-border, #E0E0E0);
    box-shadow: var(--nxp-shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.05));
  }

  .nxp-header__container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1440px;
    margin: 0 auto;
    padding: 0 1rem;
    height: 3.5rem;
  }

  .nxp-header__left {
    display: flex;
    align-items: center;
    gap: 2rem;
    flex: 1;
  }

  .nxp-header__menu-btn {
    display: none;
    align-items: center;
    justify-content: center;
    padding: 0.5rem;
    background: none;
    border: none;
    cursor: pointer;
    color: var(--nxp-text, #333);
    border-radius: var(--nxp-radius-sm, 4px);
  }

  .nxp-header__menu-btn:hover {
    background-color: var(--nxp-hover-bg);
  }

  .nxp-header__logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
    font-size: 1rem;
    font-weight: 700;
    color: var(--nxp-text, #333);
    font-family: 'Nunito Sans', sans-serif;
    white-space: nowrap;
  }

  .nxp-header__logo-divider {
    width: 1px;
    height: 24px;
    background-color: var(--nxp-border, #E0E0E0);
  }

  .nxp-header__logo-text {
    color: var(--nxp-text, #333);
  }

  .nxp-header__logo-img {
    height: 40px;
    width: auto;
    object-fit: contain;
    flex-shrink: 0;
  }

  .nxp-header__nav {
    display: flex;
    gap: 1.5rem;
    margin-left: auto;
  }

  .nxp-header__nav-link {
    text-decoration: none;
    color: var(--nxp-text, #333);
    font-weight: 600;
    font-size: 0.9375rem;
    padding: 0.5rem 0;
    border-bottom: 3px solid transparent;
    transition: all 0.2s ease;
    font-family: 'Nunito Sans', sans-serif;
  }

  .nxp-header__nav-link:hover {
    color: var(--nxp-primary, #FF6600);
  }

  .nxp-header__nav-link.active {
    color: var(--nxp-primary, #FF6600);
    border-bottom-color: var(--nxp-primary, #FF6600);
  }

  .nxp-header__right {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .nxp-header__theme-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.625rem;
    background: none;
    border: none;
    border-radius: var(--nxp-radius-sm, 4px);
    cursor: pointer;
    color: var(--nxp-text, #333);
    transition: all 0.2s ease;
  }

  .nxp-header__theme-btn:hover {
    background-color: var(--nxp-hover-bg, rgba(0, 0, 0, 0.05));
    color: var(--nxp-primary, #FF6600);
  }

  @media (max-width: 768px) {
    .nxp-header__menu-btn {
      display: flex;
    }

    .nxp-header__nav {
      display: none;
    }

    .nxp-header__left {
      justify-content: flex-start;
      gap: 1rem;
      flex: 1;
    }

    .nxp-header__logo {
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
    }

    .nxp-header__logo-divider {
      display: none;
    }

    .nxp-header__logo-text {
      display: none;
    }
  }
</style>