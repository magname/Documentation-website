<script>
// @ts-nocheck

  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import Breadcrumbs from './Breadcrumbs.svelte';
  import TableOfContents from './TableOfContents.svelte';
  import VersionSelector from './VersionSelector.svelte';
  import { getBreadcrumbs } from '$lib/utils/docs';
  import { generateTOCFromElement } from '$lib/utils/toc';

  export let title = '';
  export let description = '';

  let contentElement;
  let tocItems = [];
  
  $: breadcrumbs = getBreadcrumbs($page.url.pathname);

  onMount(() => {
    if (contentElement) {
      tocItems = generateTOCFromElement(contentElement);
    }
  });
</script>

<div class="nxp-doc-page">
  <div class="nxp-doc-page__header">
    <Breadcrumbs items={breadcrumbs} />
    <div class="nxp-doc-page__title-row">
      <h1 class="nxp-doc-page__title">{title}</h1>
      <VersionSelector />
    </div>
    {#if description}
      <p class="nxp-doc-page__description">{description}</p>
    {/if}
  </div>

  <div class="nxp-doc-page__body">
    <div class="nxp-doc-page__content" bind:this={contentElement}>
      <slot />
    </div>

    <TableOfContents items={tocItems} />
  </div>
</div>

<style>
  .nxp-doc-page {
    width: 100%;
  }

  .nxp-doc-page__header {
    margin-bottom: 2rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--nxp-border, #e5e5e5);
  }

  .nxp-doc-page__title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    flex-wrap: wrap;
  }

  .nxp-doc-page__title {
    margin: 0;
    font-size: 2.5rem;
    font-weight: 700;
    line-height: 1.2;
    color: var(--nxp-heading, #1a1a1a);
  }

  .nxp-doc-page__description {
    margin: 1rem 0 0;
    font-size: 1.125rem;
    line-height: 1.7;
    color: var(--nxp-text-secondary, #666);
  }

  .nxp-doc-page__body {
    display: flex;
    gap: 3rem;
  }

  .nxp-doc-page__content {
    flex: 1;
    min-width: 0;
  }

  /* Global content styles */
  .nxp-doc-page__content :global(h2) {
    margin: 2.5rem 0 1rem;
    font-size: 1.875rem;
    font-weight: 600;
    line-height: 1.3;
    color: var(--nxp-heading, #1a1a1a);
    scroll-margin-top: 5rem;
  }

  .nxp-doc-page__content :global(h3) {
    margin: 2rem 0 1rem;
    font-size: 1.5rem;
    font-weight: 600;
    line-height: 1.4;
    color: var(--nxp-heading, #1a1a1a);
    scroll-margin-top: 5rem;
  }

  .nxp-doc-page__content :global(h4) {
    margin: 1.5rem 0 0.75rem;
    font-size: 1.25rem;
    font-weight: 600;
    line-height: 1.4;
    color: var(--nxp-heading, #1a1a1a);
    scroll-margin-top: 5rem;
  }

  .nxp-doc-page__content :global(p) {
    margin: 1rem 0;
    font-size: 1rem;
    line-height: 1.7;
    color: var(--nxp-text, #333);
  }

  .nxp-doc-page__content :global(ul),
  .nxp-doc-page__content :global(ol) {
    margin: 1rem 0;
    padding-left: 1.5rem;
  }

  .nxp-doc-page__content :global(li) {
    margin: 0.5rem 0;
    line-height: 1.7;
  }

  .nxp-doc-page__content :global(code) {
    padding: 0.125rem 0.375rem;
    background-color: var(--nxp-code-bg, #f5f5f5);
    border-radius: 0.25rem;
    font-size: 0.875em;
    font-family: 'Courier New', monospace;
  }

  .nxp-doc-page__content :global(pre) {
    margin: 1.5rem 0;
    padding: 1.25rem;
    background-color: var(--nxp-pre-bg, #1e1e1e);
    border-radius: 0.5rem;
    overflow-x: auto;
  }

  .nxp-doc-page__content :global(pre code) {
    padding: 0;
    background: none;
    color: #d4d4d4;
    font-size: 0.875rem;
  }

  .nxp-doc-page__content :global(a) {
    color: var(--nxp-primary, #0066cc);
    text-decoration: none;
  }

  .nxp-doc-page__content :global(a:hover) {
    text-decoration: underline;
  }

  .nxp-doc-page__content :global(blockquote) {
    margin: 1.5rem 0;
    padding-left: 1.5rem;
    border-left: 4px solid var(--nxp-border, #e5e5e5);
    color: var(--nxp-text-secondary, #666);
    font-style: italic;
  }

  .nxp-doc-page__content :global(table) {
    width: 100%;
    margin: 1.5rem 0;
    border-collapse: collapse;
    font-size: 0.9375rem;
  }

  .nxp-doc-page__content :global(th),
  .nxp-doc-page__content :global(td) {
    padding: 0.75rem;
    text-align: left;
    border: 1px solid var(--nxp-border, #e5e5e5);
  }

  .nxp-doc-page__content :global(th) {
    background-color: var(--nxp-table-header-bg, #f8f9fa);
    font-weight: 600;
  }

  @media (max-width: 768px) {
    .nxp-doc-page__title {
      font-size: 2rem;
    }

    .nxp-doc-page__title-row {
      flex-direction: column;
      align-items: flex-start;
    }

    .nxp-doc-page__body {
      flex-direction: column;
      gap: 2rem;
    }
  }
</style>