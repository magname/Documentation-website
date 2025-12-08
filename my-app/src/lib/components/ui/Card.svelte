<script>
  export let href = null;
  export let title = '';
  export let description = '';
  export let variant = 'default'; // default, gradient, elevated
</script>

{#if href}
  <a {href} class="nxp-card nxp-card--link nxp-card--{variant}">
    <div class="nxp-card__content">
      {#if title}
        <h3 class="nxp-card__title">{title}</h3>
      {/if}
      {#if description}
        <p class="nxp-card__description">{description}</p>
      {/if}
      <slot />
      <div class="nxp-card__arrow">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M5 12h14M12 5l7 7-7 7" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </div>
    </div>
  </a>
{:else}
  <div class="nxp-card nxp-card--{variant}">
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
    border: 1px solid var(--nxp-border, #E0E4E8);
    border-radius: var(--nxp-radius-lg, 16px);
    padding: 2rem;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
  }

  .nxp-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: var(--nxp-gradient-primary);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .nxp-card:hover::before {
    transform: scaleX(1);
  }

  .nxp-card--link {
    text-decoration: none;
    color: inherit;
    cursor: pointer;
  }

  .nxp-card--link:hover {
    border-color: var(--nxp-primary, #FF6600);
    box-shadow: var(--nxp-shadow-lg);
    transform: translateY(-6px);
  }

  .nxp-card--gradient {
    background: linear-gradient(135deg, rgba(255, 102, 0, 0.05) 0%, rgba(0, 200, 83, 0.05) 100%);
    border-color: transparent;
  }

  .nxp-card--elevated {
    box-shadow: var(--nxp-shadow-md);
  }

  .nxp-card--elevated:hover {
    box-shadow: var(--nxp-shadow-xl);
  }

  .nxp-card__content {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    position: relative;
  }

  .nxp-card__title {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--nxp-heading, #1A252F);
    font-family: 'Nunito Sans', sans-serif;
  }

  .nxp-card__description {
    margin: 0;
    font-size: 1rem;
    line-height: 1.7;
    color: var(--nxp-text-secondary, #5A6C7D);
  }

  .nxp-card__arrow {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--nxp-primary, #FF6600);
    opacity: 0;
    transform: translateX(-10px);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .nxp-card--link:hover .nxp-card__arrow {
    opacity: 1;
    transform: translateX(0);
  }
</style>