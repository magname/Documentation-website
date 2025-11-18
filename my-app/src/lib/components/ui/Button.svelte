<script>
  export let variant = 'primary'; // primary, secondary, ghost
  export let size = 'medium'; // small, medium, large
  export let href = null;
  export let type = 'button';
  export let disabled = false;
</script>

{#if href}
  <a
    {href}
    class="nxp-button nxp-button--{variant} nxp-button--{size}"
    class:disabled
    role="button"
    tabindex={disabled ? -1 : 0}
  >
    <slot />
  </a>
{:else}
  <button
    {type}
    {disabled}
    class="nxp-button nxp-button--{variant} nxp-button--{size}"
    on:click
  >
    <slot />
  </button>
{/if}

<style>
  .nxp-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem 1.75rem;
    border: none;
    border-radius: var(--nxp-radius-full, 9999px);
    font-weight: 700;
    font-size: 0.9375rem;
    font-family: 'Nunito Sans', sans-serif;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.3s ease;
    letter-spacing: 0.01em;
  }

  .nxp-button--primary {
    background-color: var(--nxp-primary, #FF6600);
    color: white;
    box-shadow: 0 2px 4px rgba(255, 102, 0, 0.2);
  }

  .nxp-button--primary:hover:not(:disabled) {
    background-color: var(--nxp-primary-hover, #E55A00);
    box-shadow: 0 4px 8px rgba(255, 102, 0, 0.3);
    transform: translateY(-1px);
  }

  .nxp-button--secondary {
    background-color: transparent;
    color: var(--nxp-text, #333);
    border: 2px solid var(--nxp-border, #E0E0E0);
  }

  .nxp-button--secondary:hover:not(:disabled) {
    background-color: var(--nxp-hover-bg, rgba(0, 0, 0, 0.03));
    border-color: var(--nxp-primary, #FF6600);
    color: var(--nxp-primary, #FF6600);
  }

  .nxp-button--ghost {
    background-color: transparent;
    color: var(--nxp-text, #333);
  }

  .nxp-button--ghost:hover:not(:disabled) {
    background-color: var(--nxp-ghost-hover, rgba(0, 0, 0, 0.05));
  }

  .nxp-button--small {
    padding: 0.5rem 1.25rem;
    font-size: 0.875rem;
  }

  .nxp-button--medium {
    padding: 0.75rem 1.75rem;
    font-size: 0.9375rem;
  }

  .nxp-button--large {
    padding: 1rem 2.5rem;
    font-size: 1.0625rem;
  }

  .nxp-button:disabled,
  .nxp-button.disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
  }

  .nxp-button:active:not(:disabled) {
    transform: translateY(0);
  }
</style>