<script>
  import { page } from '$app/stores';
  import Button from '$lib/components/ui/Button.svelte';
  import MainContent from '$lib/components/layout/MainContent.svelte';

  $: status = $page.status;
  $: message = $page.error?.message || 'An error occurred';
</script>

<svelte:head>
  <title>{status} - Error</title>
</svelte:head>

<MainContent>
  <div class="error-page">
    <div class="error-page__content">
      <h1 class="error-page__status">{status}</h1>
      <h2 class="error-page__title">
        {#if status === 404}
          Page Not Found
        {:else}
          Something Went Wrong
        {/if}
      </h2>
      <p class="error-page__message">
        {#if status === 404}
          The page you're looking for doesn't exist or has been moved.
        {:else}
          {message}
        {/if}
      </p>
      <div class="error-page__actions">
        <Button href="/" variant="primary">
          Go Home
        </Button>
        <Button href="/docs/introduction" variant="secondary">
          View Documentation
        </Button>
      </div>
    </div>
  </div>
</MainContent>

<style>
  .error-page {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 60vh;
    text-align: center;
  }

  .error-page__content {
    max-width: 600px;
  }

  .error-page__status {
    margin: 0 0 1rem;
    font-size: 6rem;
    font-weight: 700;
    line-height: 1;
    color: var(--nxp-primary, #0066cc);
  }

  .error-page__title {
    margin: 0 0 1rem;
    font-size: 2rem;
    font-weight: 600;
    color: var(--nxp-heading, #1a1a1a);
  }

  .error-page__message {
    margin: 0 0 2rem;
    font-size: 1.125rem;
    line-height: 1.6;
    color: var(--nxp-text-secondary, #666);
  }

  .error-page__actions {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    flex-wrap: wrap;
  }

  @media (max-width: 768px) {
    .error-page__status {
      font-size: 4rem;
    }

    .error-page__title {
      font-size: 1.5rem;
    }

    .error-page__actions {
      flex-direction: column;
      width: 100%;
    }

    .error-page__actions :global(.nxp-button) {
      width: 100%;
    }
  }
</style>