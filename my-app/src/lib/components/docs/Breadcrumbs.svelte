<script>
// @ts-nocheck

  export let items = [];
</script>

{#if items.length > 0}
  <nav class="nxp-breadcrumbs" aria-label="Breadcrumb">
    <ol class="nxp-breadcrumbs__list">
      {#each items as item, index}
        <li class="nxp-breadcrumbs__item">
          {#if index < items.length - 1}
            <a href={item.href} class="nxp-breadcrumbs__link">
              {item.label}
            </a>
            <svg class="nxp-breadcrumbs__separator" width="16" height="16" viewBox="0 0 16 16">
              <path d="M6 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2"/>
            </svg>
          {:else}
            <span class="nxp-breadcrumbs__current">
              {item.label}
            </span>
          {/if}
        </li>
      {/each}
    </ol>
  </nav>
{/if}

<style>
  .nxp-breadcrumbs {
    margin-bottom: 1.5rem;
  }

  .nxp-breadcrumbs__list {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    list-style: none;
    padding: 0;
    margin: 0;
    gap: 0.5rem;
  }

  .nxp-breadcrumbs__item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .nxp-breadcrumbs__link {
    color: var(--nxp-text-secondary, #666);
    text-decoration: none;
    font-size: 0.875rem;
    transition: color 0.2s ease;
  }

  .nxp-breadcrumbs__link:hover {
    color: var(--nxp-primary, #0066cc);
  }

  .nxp-breadcrumbs__current {
    color: var(--nxp-text, #333);
    font-size: 0.875rem;
    font-weight: 500;
  }

  .nxp-breadcrumbs__separator {
    color: var(--nxp-text-secondary, #999);
    flex-shrink: 0;
  }
</style>