<script lang="ts">
  import { onMount } from 'svelte';

  type TocItem = { id: string; text: string; level: number };

  export let items: TocItem[] = [];

  let activeId: string = '';

  onMount(() => {
    // Set up intersection observer to highlight active section
    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            activeId = entry.target.id || '';
          }
        });
      },
      {
        rootMargin: '-80px 0px -80% 0px'
      }
    );

    // Observe all headings
    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  });

  function handleClick(id: string) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
</script>

{#if items.length > 0}
  <aside class="nxp-toc">
    <h4 class="nxp-toc__title">On this page</h4>
    <nav class="nxp-toc__nav">
      <ul class="nxp-toc__list">
        {#each items as item (item.id)}
          <li class="nxp-toc__item" data-level={item.level}>
            <a
              href={`#${item.id}`}
              class="nxp-toc__link"
              class:active={activeId === item.id}
              on:click|preventDefault={() => handleClick(item.id)}
            >
              {item.text}
            </a>
          </li>
        {/each}
      </ul>
    </nav>
  </aside>
{/if}

<style>
  .nxp-toc {
    position: sticky;
    top: 5rem;
    width: 240px;
    flex-shrink: 0;
    height: fit-content;
    max-height: calc(100vh - 6rem);
    overflow-y: auto;
    padding: 1.5rem 0;
  }

  .nxp-toc__title {
    margin: 0 0 1rem 1rem;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--nxp-text, #333);
  }

  .nxp-toc__nav {
    border-left: 2px solid var(--nxp-border, #e5e5e5);
  }

  .nxp-toc__list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .nxp-toc__item {
    position: relative;
  }

  .nxp-toc__item[data-level="2"] {
    padding-left: 0;
  }

  .nxp-toc__item[data-level="3"] {
    padding-left: 1rem;
  }

  .nxp-toc__item[data-level="4"] {
    padding-left: 2rem;
  }

  .nxp-toc__link {
    display: block;
    padding: 0.375rem 1rem;
    color: var(--nxp-text-secondary, #666);
    text-decoration: none;
    font-size: 0.875rem;
    line-height: 1.4;
    transition: all 0.2s ease;
    border-left: 2px solid transparent;
    margin-left: -2px;
  }

  .nxp-toc__link:hover {
    color: var(--nxp-text, #333);
  }

  .nxp-toc__link.active {
    color: var(--nxp-primary, #0066cc);
    border-left-color: var(--nxp-primary, #0066cc);
    font-weight: 500;
  }

  @media (max-width: 1280px) {
    .nxp-toc {
      display: none;
    }
  }
</style>