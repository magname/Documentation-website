<script>
  import { page } from '$app/stores';
  
  let docsOpen = false;
  
  const sections = [
    {
      title: 'Getting Started',
      items: [
        { title: 'Introduction', href: '/docs/introduction' },
        { title: 'Getting Started', href: '/docs/getting-started' }
      ]
    },
    {
      title: 'Core Concepts',
      items: [
        { title: 'Architecture', href: '/docs/architecture' }
      ]
    },
    {
      title: 'API Reference',
      items: [
        { title: 'API Overview', href: '/docs/api/overview' }
      ]
    },
    {
      title: 'Help',
      items: [
        { title: 'FAQ', href: '/docs/faq' }
      ]
    }
  ];

  $: currentPath = $page.url.pathname;
  
  function toggleDocs() {
    docsOpen = !docsOpen;
  }
</script>

<div class="docs-layout">
  <div class="docs-dropdown">
    <button class="dropdown-trigger" on:click={toggleDocs} class:open={docsOpen}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke-width="2"/>
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke-width="2"/>
      </svg>
      <span>Documentation Menu</span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="chevron" class:rotated={docsOpen}>
        <path d="M6 9l6 6 6-6" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </button>

    {#if docsOpen}
      <div class="dropdown-content">
        {#each sections as section}
          <div class="dropdown-section">
            <div class="section-title">{section.title}</div>
            {#each section.items as item}
              <a 
                href={item.href} 
                class="dropdown-item" 
                class:active={currentPath === item.href}
                on:click={() => docsOpen = false}
              >
                {item.title}
              </a>
            {/each}
          </div>
        {/each}
      </div>
    {/if}
  </div>

  <div class="docs-content">
    <slot />
  </div>
</div>

<style>
  .docs-layout {
    max-width: 1400px;
    margin: 0 auto;
  }

  .docs-dropdown {
    position: relative;
    margin-bottom: 2rem;
  }

  .dropdown-trigger {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
    padding: 1rem 1.5rem;
    background: white;
    border: 2px solid var(--nxp-border, #E0E4E8);
    border-radius: var(--nxp-radius-lg);
    font-size: 1rem;
    font-weight: 600;
    color: var(--nxp-text, #2C3E50);
    cursor: pointer;
    transition: all 0.3s ease;
    font-family: 'Nunito Sans', sans-serif;
    box-shadow: var(--nxp-shadow-sm);
  }

  .dropdown-trigger:hover {
    border-color: var(--nxp-primary);
    box-shadow: var(--nxp-shadow-md);
  }

  .dropdown-trigger.open {
    border-color: var(--nxp-primary);
    background: linear-gradient(135deg, rgba(255, 102, 0, 0.05) 0%, rgba(0, 102, 161, 0.05) 100%);
  }

  .dropdown-trigger span {
    flex: 1;
  }

  .chevron {
    transition: transform 0.3s ease;
  }

  .chevron.rotated {
    transform: rotate(180deg);
  }

  .dropdown-content {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    right: 0;
    background: white;
    border: 2px solid var(--nxp-border);
    border-radius: var(--nxp-radius-lg);
    box-shadow: var(--nxp-shadow-lg);
    z-index: 50;
    max-height: 70vh;
    overflow-y: auto;
    animation: slideDown 0.3s ease;
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .dropdown-section {
    padding: 1rem 0;
    border-bottom: 1px solid var(--nxp-border-light);
  }

  .dropdown-section:last-child {
    border-bottom: none;
  }

  .section-title {
    padding: 0.5rem 1.5rem;
    font-size: 0.875rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--nxp-text-secondary);
  }

  .dropdown-item {
    display: block;
    padding: 0.875rem 1.5rem;
    color: var(--nxp-text);
    text-decoration: none;
    transition: all 0.2s ease;
    font-weight: 500;
    border-left: 3px solid transparent;
  }

  .dropdown-item:hover {
    background: linear-gradient(90deg, rgba(255, 102, 0, 0.05) 0%, transparent 100%);
    border-left-color: var(--nxp-primary);
    padding-left: calc(1.5rem + 0.5rem);
  }

  .dropdown-item.active {
    background: linear-gradient(90deg, rgba(255, 102, 0, 0.08) 0%, transparent 100%);
    color: var(--nxp-primary);
    font-weight: 700;
    border-left-color: var(--nxp-primary);
  }

  .docs-content {
    background: white;
    border-radius: var(--nxp-radius-lg);
    border: 1px solid var(--nxp-border);
    padding: 3rem;
    box-shadow: var(--nxp-shadow-md);
  }

  @media (max-width: 768px) {
    .docs-content {
      padding: 2rem 1.5rem;
    }

    .dropdown-content {
      max-height: 60vh;
    }
  }
</style>