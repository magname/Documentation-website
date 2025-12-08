<script lang="ts">
  export let variant: 'primary' | 'secondary' | 'ghost' | 'success' | 'info' = 'primary';
  export let size: 'small' | 'medium' | 'large' = 'medium';
  export let href: string | null = null;
  export let type: 'button' | 'submit' | 'reset' = 'button';
  export let disabled: boolean = false;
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
    gap: 0.625rem;
    padding: 0.875rem 2rem;
    border: none;
    border-radius: var(--nxp-radius-full, 9999px);
    font-weight: 700;
    font-size: 0.9375rem;
    font-family: 'Nunito Sans', sans-serif;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    letter-spacing: 0.01em;
    position: relative;
    overflow: hidden;
  }

  .nxp-button::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: translate(-50%, -50%);
    transition: width 0.6s, height 0.6s;
  }

  .nxp-button:hover::before {
    width: 300px;
    height: 300px;
  }

  .nxp-button--primary {
    background: var(--nxp-gradient-primary);
    color: white;
    box-shadow: 0 4px 12px rgba(255, 102, 0, 0.3);
  }

  .nxp-button--primary:hover:not(:disabled) {
    box-shadow: 0 6px 20px rgba(255, 102, 0, 0.4);
    transform: translateY(-2px);
  }

  .nxp-button--primary:active:not(:disabled) {
    transform: translateY(0);
  }

  .nxp-button--secondary {
    background: white;
    color: var(--nxp-text, #2C3E50);
    border: 2px solid var(--nxp-border, #E0E4E8);
    box-shadow: var(--nxp-shadow-sm);
  }

  .nxp-button--secondary:hover:not(:disabled) {
    background-color: var(--nxp-hover-bg, rgba(0, 0, 0, 0.03));
    border-color: var(--nxp-primary, #FF6600);
    color: var(--nxp-primary, #FF6600);
    box-shadow: var(--nxp-shadow-md);
    transform: translateY(-2px);
  }

  .nxp-button--ghost {
    background-color: transparent;
    color: var(--nxp-text, #2C3E50);
  }

  .nxp-button--ghost:hover:not(:disabled) {
    background-color: var(--nxp-ghost-hover, rgba(0, 0, 0, 0.05));
  }

  .nxp-button--success {
    background: var(--nxp-gradient-green);
    color: white;
    box-shadow: 0 4px 12px rgba(0, 200, 83, 0.3);
  }

  .nxp-button--success:hover:not(:disabled) {
    box-shadow: 0 6px 20px rgba(0, 200, 83, 0.4);
    transform: translateY(-2px);
  }

  .nxp-button--info {
    background: var(--nxp-gradient-blue);
    color: white;
    box-shadow: 0 4px 12px rgba(0, 102, 161, 0.3);
  }

  .nxp-button--info:hover:not(:disabled) {
    box-shadow: 0 6px 20px rgba(0, 102, 161, 0.4);
    transform: translateY(-2px);
  }

  .nxp-button--small {
    padding: 0.5rem 1.25rem;
    font-size: 0.875rem;
  }

  .nxp-button--medium {
    padding: 0.875rem 2rem;
    font-size: 0.9375rem;
  }

  .nxp-button--large {
    padding: 1.125rem 2.5rem;
    font-size: 1.0625rem;
  }

  .nxp-button:disabled,
  .nxp-button.disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
  }

  .nxp-button:disabled::before,
  .nxp-button.disabled::before {
    display: none;
  }
</style>