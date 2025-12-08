<script lang="ts">
  export let type: 'info' | 'warning' | 'tip' | 'error' = 'info';
</script>

<div class="nxp-callout nxp-callout--{type}">
  <div class="nxp-callout__icon">
    {#if type === 'info'}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="10" stroke-width="2"/>
        <path d="M12 16v-4M12 8h.01" stroke-width="2" stroke-linecap="round"/>
      </svg>
    {:else if type === 'warning'}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke-width="2"/>
        <path d="M12 9v4M12 17h.01" stroke-width="2" stroke-linecap="round"/>
      </svg>
    {:else if type === 'tip'}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke-width="2" stroke-linecap="round"/>
      </svg>
    {:else if type === 'error'}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="10" stroke-width="2"/>
        <path d="M15 9l-6 6M9 9l6 6" stroke-width="2" stroke-linecap="round"/>
      </svg>
    {/if}
  </div>
  <div class="nxp-callout__content">
    <slot />
  </div>
</div>

<style>
  .nxp-callout {
    display: flex;
    gap: 1rem;
    padding: 1rem 1.25rem;
    border-radius: 0.5rem;
    border-left: 4px solid;
    margin: 1.5rem 0;
  }

  .nxp-callout--info {
    background-color: var(--nxp-info-bg, #e3f2fd);
    border-color: var(--nxp-info, #2196f3);
    color: var(--nxp-info-text, #0d47a1);
  }

  .nxp-callout--warning {
    background-color: var(--nxp-warning-bg, #fff3cd);
    border-color: var(--nxp-warning, #ffc107);
    color: var(--nxp-warning-text, #856404);
  }

  .nxp-callout--tip {
    background-color: var(--nxp-success-bg, #e6f4ea);
    border-color: var(--nxp-success, #4caf50);
    color: var(--nxp-success-text, #1b5e20);
  }

  .nxp-callout--error {
    background-color: var(--nxp-error-bg, #f8d7da);
    border-color: var(--nxp-error, #f44336);
    color: var(--nxp-error-text, #721c24);
  }

  .nxp-callout__icon {
    flex-shrink: 0;
    display: flex;
    align-items: flex-start;
    padding-top: 0.125rem;
  }

  .nxp-callout__content {
    flex: 1;
    font-size: 0.9375rem;
    line-height: 1.6;
  }

  .nxp-callout__content :global(p:first-child) {
    margin-top: 0;
  }

  .nxp-callout__content :global(p:last-child) {
    margin-bottom: 0;
  }
</style>