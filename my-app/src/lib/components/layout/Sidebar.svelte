<script lang="ts">
  import { page } from '$app/stores';
  import { sidebarOpen } from '$lib/stores/sidebar';
  import { getDocsIndex } from '$lib/utils/docs';

  interface DocItem {
    path: string;
    title: string;
  }

  interface DocSection {
    slug: string;
    title: string;
    items: DocItem[];
  }

  interface DocsIndex {
    sections: DocSection[];
  }

  const docsIndex = getDocsIndex() as DocsIndex;
  
  $: currentPath = $page.url.pathname;
  
  let expandedSections: Record<string, boolean> = {};
  
  // Initialize all sections as expanded
  (docsIndex?.sections || []).forEach((section) => {
    expandedSections[section.slug] = true;
  });
  
  function toggleSection(slug: string): void {
    expandedSections[slug] = !expandedSections[slug];
  }
  
  function handleLinkClick(): void {
    sidebarOpen.set(false);
  }
</script>

<!-- Mobile overlay -->
{#if $sidebarOpen}
  <div class="nxp-sidebar-overlay" on:click={() => sidebarOpen.set(false)}></div>
{/if}

<aside class="nxp-sidebar" class:open={$sidebarOpen}>
  <nav class="nxp-sidebar__nav">
    {#each docsIndex.sections as section (section.slug)}
      <div class="nxp-sidebar__section">
        <button
          class="nxp-sidebar__section-title"
          on:click={() => toggleSection(section.slug)}
          aria-expanded={expandedSections[section.slug]}
        >
          <span>{section.title}</span>
          <svg
            class="nxp-sidebar__chevron"
            class:expanded={expandedSections[section.slug]}
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
          >
            <path d="M4 6l4 4 4-4" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>

        {#if expandedSections[section.slug]}
          <ul class="nxp-sidebar__items">
            {#each section.items as item (item.path)}
              <li>
                <a
                  href={item.path}
                  class="nxp-sidebar__link"
                  class:active={currentPath === item.path}
                  on:click={handleLinkClick}
                >
                  {item.title}
                </a>
              </li>
            {/each}
          </ul>
        {/if}
      </div>
    {/each}
  </nav>
</aside>

<style>
  .nxp-sidebar-overlay {
    display: none;
    position: fixed;
    inset: 0;
    top: 4rem;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 90;
  }

  .nxp-sidebar {
    position: sticky;
    top: 4rem;
    height: calc(100vh - 4rem);
    width: 280px;
    flex-shrink: 0;
    overflow-y: auto;
    background-color: var(--nxp-sidebar-bg, #ffffff);
    border-right: 1px solid var(--nxp-border, #e5e5e5);
    padding: 1.5rem 0;
  }

  .nxp-sidebar__nav {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .nxp-sidebar__section {
    display: flex;
    flex-direction: column;
  }

  .nxp-sidebar__section-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 0.625rem 1.5rem;
    background: none;
    border: none;
    text-align: left;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--nxp-text, #333);
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .nxp-sidebar__section-title:hover {
    background-color: var(--nxp-hover-bg, rgba(0, 0, 0, 0.03));
  }

  .nxp-sidebar__chevron {
    transition: transform 0.2s ease;
  }

  .nxp-sidebar__chevron.expanded {
    transform: rotate(0deg);
  }

  .nxp-sidebar__chevron:not(.expanded) {
    transform: rotate(-90deg);
  }

  .nxp-sidebar__items {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
  }

  .nxp-sidebar__link {
    display: block;
    padding: 0.625rem 1.5rem 0.625rem 2.5rem;
    color: var(--nxp-text-secondary, #666);
    text-decoration: none;
    font-size: 0.9375rem;
    transition: all 0.2s ease;
  }

  .nxp-sidebar__link:hover {
    background-color: var(--nxp-hover-bg, rgba(0, 0, 0, 0.03));
    color: var(--nxp-text, #333);
  }

  .nxp-sidebar__link.active {
    background-color: var(--nxp-primary-bg, rgba(0, 102, 204, 0.08));
    color: var(--nxp-primary, #0066cc);
    font-weight: 500;
    border-left: 3px solid var(--nxp-primary, #0066cc);
  }

  @media (max-width: 1024px) {
    .nxp-sidebar {
      position: fixed;
      top: 4rem;
      left: 0;
      z-index: 95;
      transform: translateX(-100%);
      transition: transform 0.3s ease;
      box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
    }

    .nxp-sidebar.open {
      transform: translateX(0);
    }

    .nxp-sidebar-overlay {
      display: block;
    }
  }
</style>