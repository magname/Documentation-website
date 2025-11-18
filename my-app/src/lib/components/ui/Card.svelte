<script>
  export let href = null;
  export let title = '';
  export let description = '';
</script>

{#if href}
  <a {href} class="nxp-card nxp-card--link">
    <div class="nxp-card__content">
      {#if title}
        <h3 class="nxp-card__title">{title}</h3>
      {/if}
      {#if description}
        <p class="nxp-card__description">{description}</p>
      {/if}
      <slot />
    </div>
  </a>
{:else}
  <div class="nxp-card">
    <div class="nxp-card__content">
      {#if title}
        <h3 class="nxp-card__title">{title}</h3>
      {/if}
      {#if description}
        <p class="nxp-card__description">{description}</p>
      {/if}
      <slot />
    </div>
  </div>
{/if}

<style>
  .nxp-card {
    display: block;
    background-color: var(--nxp-card-bg, #ffffff);
    border: 1px solid var(--nxp-border, #E0E0E0);
    border-radius: var(--nxp-radius-md, 8px);
    padding: 2rem;
    transition: all 0.3s ease;
  }

  .nxp-card--link {
    text-decoration: none;
    color: inherit;
    cursor: pointer;
  }

  .nxp-card--link:hover {
    border-color: var(--nxp-primary, #FF6600);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
    transform: translateY(-4px);
  }

  .nxp-card__content {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .nxp-card__title {
    margin: 0;
    font-size: 1.375rem;
    font-weight: 700;
    color: var(--nxp-heading, #000);
    font-family: 'Nunito Sans', sans-serif;
  }

  .nxp-card__description {
    margin: 0;
    font-size: 1rem;
    line-height: 1.7;
    color: var(--nxp-text-secondary, #666);
  }
</style>