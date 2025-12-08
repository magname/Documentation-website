<script lang="ts">
  import { page } from '$app/stores';
  import { sidebarOpen, closeSidebar, sidebarCollapsed, toggleCollapse } from '$lib/stores/sidebar';
  import { logout } from '$lib/stores/auth';
  import { currentUser } from '$lib/stores/user';
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';

  interface NavItem {
    label: string;
    href: string;
    icon: string;
  }

  const navItems: NavItem[] = [
    {
      label: 'Documentation',
      href: '/docs/introduction',
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke-width="2"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke-width="2"/></svg>`
    },
    {
      label: 'Download Links',
      href: '/downloads',
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      label: 'Admin Settings',
      href: '/admin',
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="3" stroke-width="2"/><path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24" stroke-width="2"/></svg>`
    },
    {
      label: 'Privacy & Terms',
      href: '/privacy',
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-width="2"/></svg>`
    },
    {
      label: 'Legal Information',
      href: '/legal',
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke-width="2"/><path d="M14 2v6h6M12 18v-6M9 15h6" stroke-width="2"/></svg>`
    }
  ];

  let isMobile = false;

  $: currentPath = $page.url.pathname;
  
  onMount(() => {
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  });

  function checkMobile(): void {
    isMobile = window.innerWidth <= 1024;
  }

  function handleLogout(): void {
    logout();
    closeSidebar();
    goto('/');
  }

  function handleNavClick(): void {
    if (isMobile) {
      closeSidebar();
    }
  }

  function goToAdminPanel(): void {
    goto('/admin-panel');
    if (isMobile) {
      closeSidebar();
    }
  }
</script>

<!-- Mobile overlay -->
{#if $sidebarOpen}
  <div class="sidebar-overlay" on:click={closeSidebar} on:keydown={(e) => e.key === 'Escape' && closeSidebar()} role="button" tabindex="0"></div>
{/if}

<!-- Sidebar -->
<aside class="app-sidebar" class:open={$sidebarOpen} class:collapsed={!isMobile && $sidebarCollapsed}>
  <div class="sidebar-header">
    <div class="sidebar-brand" class:hidden={!isMobile && $sidebarCollapsed}>
      <img src="/updatedMifare.png" alt="NXP" class="brand-logo" />
      <div class="brand-text">
        <span class="brand-name">MIFARE 2GO</span>
        <span class="brand-subtitle">Documentation</span>
      </div>
    </div>
    
    <!-- Desktop collapse toggle (always visible on desktop) -->
    {#if !isMobile}
      <button class="collapse-toggle" on:click={toggleCollapse} aria-label="Toggle sidebar" title={$sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          {#if $sidebarCollapsed}
            <path d="M9 18l6-6-6-6" stroke-width="2" stroke-linecap="round"/>
          {:else}
            <path d="M15 18l-6-6 6-6" stroke-width="2" stroke-linecap="round"/>
          {/if}
        </svg>
      </button>
    {/if}
  </div>

  <nav class="sidebar-nav">
    {#each navItems as item (item.href)}
      <a
        href={item.href}
        class="nav-item"
        class:active={currentPath.startsWith(item.href)}
        class:collapsed-item={!isMobile && $sidebarCollapsed}
        on:click={handleNavClick}
        title={item.label}
      >
        <span class="nav-icon">{@html item.icon}</span>
        <span class="nav-label" class:hide-on-desktop={!isMobile && $sidebarCollapsed}>
          {item.label}
        </span>
      </a>
    {/each}
  </nav>

  <!-- Replace the sidebar-footer section with this -->
<div class="sidebar-footer">
  <div class="footer-actions" class:collapsed-footer={!isMobile && $sidebarCollapsed}>
    <!-- Logout Button (Left side) -->
    <button 
      class="footer-item logout-item" 
      class:collapsed-item={!isMobile && $sidebarCollapsed}
      on:click={handleLogout} 
      title="Logout"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <span class="logout-label" class:hide-on-desktop={!isMobile && $sidebarCollapsed}>Logout</span>
    </button>

    <!-- Separator (only visible on desktop when not collapsed) -->
    {#if !isMobile && !$sidebarCollapsed}
      <div class="footer-separator"></div>
    {/if}

    <!-- Profile Button (Right side) -->
    <button 
      class="footer-item profile-item" 
      class:collapsed-item={!isMobile && $sidebarCollapsed}
      on:click={goToAdminPanel} 
      title="Profile"
    >
      <div class="profile-avatar-small">
        {#if $currentUser.avatar}
          <img src={$currentUser.avatar} alt={$currentUser.name} />
        {:else}
          <div class="avatar-initials-small">{$currentUser.initials}</div>
        {/if}
      </div>
    </button>
  </div>
</div>
</aside>

<style>
  .sidebar-overlay {
    display: none;
  }

  .app-sidebar {
    position: fixed;
    left: 0;
    top: 0;
    height: 100vh;
    width: 280px;
    background: var(--nxp-sidebar-bg);
    color: white;
    display: flex;
    flex-direction: column;
    z-index: 95;
    transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: var(--nxp-shadow-lg);
  }

  /* Desktop collapsed state */
  @media (min-width: 1025px) {
    .app-sidebar.collapsed {
      width: 85px;
    }

    .app-sidebar.collapsed .sidebar-header {
      flex-direction: column;
      padding: 1rem 0.75rem;
      justify-content: center;
    }

    .app-sidebar.collapsed .collapse-toggle {
      width: 100%;
      margin-top: 0.5rem;
    }

    .nav-label {
      white-space: nowrap;
    }

    .collapsed-item .nav-label {
      display: none !important;
    }

    .collapsed-item {
      justify-content: center !important;
      padding: 0.875rem 0 !important;
    }

    .collapsed-footer {
      flex-direction: column !important;
      gap: 0.75rem !important;
    }

    .collapsed-footer .footer-item {
      justify-content: center;
    }
  }

  .sidebar-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.75rem 1.5rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.15);
    min-height: 88px;
  }

  .sidebar-brand {
    display: flex;
    align-items: center;
    gap: 1rem;
    flex: 1;
    min-width: 0;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .sidebar-brand.hidden {
    display: none;
  }

  .brand-logo {
    width: 48px;
    height: 48px;
    flex-shrink: 0;
    object-fit: contain;
  }

  .brand-text {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
    min-width: 0;
  }

  .brand-name {
    font-size: 1.25rem;
    font-weight: 800;
    white-space: nowrap;
    background: linear-gradient(135deg, #FFFFFF 0%, #FF6600 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .brand-subtitle {
    font-size: 0.75rem;
    opacity: 0.8;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    white-space: nowrap;
  }

  .collapse-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    padding: 0;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: var(--nxp-radius-sm);
    color: white;
    cursor: pointer;
    transition: all 0.3s ease;
    flex-shrink: 0;
  }

  .collapse-toggle:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.05);
  }

  @media (max-width: 1024px) {
    .collapse-toggle {
      display: none;
    }
  }

  .sidebar-nav {
    flex: 1;
    padding: 1.5rem 0;
    overflow-y: auto;
    overflow-x: hidden;
  }

  /* Smooth scrollbar */
  .sidebar-nav::-webkit-scrollbar {
    width: 6px;
  }

  .sidebar-nav::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
  }

  .sidebar-nav::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
  }

  .sidebar-nav::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.3);
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.875rem 1.5rem;
    color: rgba(255, 255, 255, 0.85);
    text-decoration: none;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    cursor: pointer;
    background: none;
    border: none;
    width: 100%;
    text-align: left;
    font-size: 0.9375rem;
    font-weight: 500;
    border-left: 3px solid transparent;
    position: relative;
    font-family: 'Nunito Sans', sans-serif;
  }

  .nav-item::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 0;
    height: 0;
    background: linear-gradient(90deg, var(--nxp-orange) 0%, transparent 100%);
    transition: all 0.3s ease;
    opacity: 0;
  }

  .nav-item:hover {
    background: rgba(255, 255, 255, 0.1);
    color: white;
  }

  .nav-item:hover::before {
    width: 100%;
    height: 100%;
    opacity: 0.1;
  }

  .nav-item.active {
    background: rgba(255, 102, 0, 0.2);
    color: white;
    border-left-color: var(--nxp-orange);
    font-weight: 600;
  }

  .nav-item.active::before {
    width: 100%;
    height: 100%;
    opacity: 0.15;
  }

  .nav-icon {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
  }

  .nav-icon :global(svg) {
    width: 20px;
    height: 20px;
  }

  .nav-label {
    white-space: nowrap;
    flex: 1;
  }

  .sidebar-footer {
    padding: 1.25rem 1.5rem;
    border-top: 1px solid rgba(255, 255, 255, 0.15);
  }

  .footer-actions {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
  }

  .footer-item {
    display: flex;
    align-items: center;
    justify-content: center;
    background: none;
    border: none;
    color: rgba(255, 255, 255, 0.85);
    cursor: pointer;
    transition: all 0.3s ease;
    padding: 0;
  }

  .footer-item:hover {
    color: white;
    transform: scale(1.1);
  }

  .profile-item {
    flex-shrink: 0;
  }

  .logout-item {
    flex-shrink: 0;
  }

  .logout-item:hover {
    color: var(--nxp-error);
  }

  .profile-avatar-small {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    overflow: hidden;
    background: linear-gradient(135deg, #FF6600 0%, #E55A00 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all 0.3s ease;
  }

  .profile-item:hover .profile-avatar-small {
    box-shadow: 0 0 0 3px rgba(255, 102, 0, 0.3);
  }

  .profile-avatar-small img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .avatar-initials-small {
    font-size: 0.875rem;
    font-weight: 800;
    color: white;
  }

  .footer-separator {
    width: 1px;
    height: 24px;
    background: rgba(255, 255, 255, 0.3);
    flex-shrink: 0;
  }

  /* Mobile specific styles */
  @media (max-width: 1024px) {
    .sidebar-overlay {
      display: block;
      position: fixed;
      inset: 0;
      background-color: rgba(0, 0, 0, 0.5);
      z-index: 90;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }

    .sidebar-overlay {
      opacity: 1;
      pointer-events: all;
    }

    .app-sidebar {
      transform: translateX(-100%);
      transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      width: 280px;
    }

    .app-sidebar.open {
      transform: translateX(0);
    }

    /* Always show text on mobile */
    .brand-text,
    .nav-label {
      display: flex !important;
      opacity: 1 !important;
      visibility: visible !important;
    }

    .nav-item {
      justify-content: flex-start;
      padding: 0.875rem 1.5rem;
    }

    .collapse-toggle {
      display: none;
    }

    .footer-actions {
      justify-content: center;
      gap: 2rem;
    }

    .footer-separator {
      display: block;
    }
  }

  /* Prevent text flickering */
  .brand-text,
  .nav-label {
    will-change: auto;
    backface-visibility: hidden;
    -webkit-font-smoothing: antialiased;
  }
</style>