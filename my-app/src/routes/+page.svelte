<script>
  import Card from '$lib/components/ui/Card.svelte';
  import Button from '$lib/components/ui/Button.svelte';
  import MainContent from '$lib/components/layout/MainContent.svelte';
</script>

<svelte:head>
  <title>Project Documentation</title>
  <meta name="description" content="Internal project documentation portal" />
</svelte:head>

<MainContent maxWidth="1200px">
  <div class="home">
    <section class="home__hero">
      <div class="home__hero-label">DOCUMENTATION</div>
      <h1 class="home__title">Welcome to Project Documentation</h1>
      <p class="home__subtitle">
        Your comprehensive guide to building, deploying, and maintaining our internal platform.
        Everything you need to know in one place.
      </p>
      <div class="home__actions">
        <Button href="/docs/getting-started" variant="primary" size="large">
          Get Started
        </Button>
        <Button href="/docs/api/overview" variant="secondary" size="large">
          API Reference
        </Button>
      </div>
    </section>

    <section class="home__features">
      <h2 class="home__section-title">
        <span class="home__section-title-highlight">Explore</span> Documentation
      </h2>
      <div class="home__grid">
        <Card
          title="Getting Started"
          description="Quick start guide to set up and run the project. Perfect for new team members."
          href="/docs/getting-started"
        />
        
        <Card
          title="Architecture"
          description="Learn about system design, components, and architectural decisions."
          href="/docs/architecture"
        />
        
        <Card
          title="API Reference"
          description="Complete API documentation with examples and best practices."
          href="/docs/api/overview"
        />
        
        <Card
          title="FAQ"
          description="Answers to frequently asked questions and common issues."
          href="/docs/faq"
        />
      </div>
    </section>

    <section class="home__about" id="about">
      <div class="home__about-content">
        <h2 class="home__section-title">About This Documentation</h2>
        <p>
          This documentation portal is designed to provide comprehensive, up-to-date information
          about our internal platform. Whether you're a developer, product manager, or stakeholder,
          you'll find the resources you need here.
        </p>
        <p>
          Our documentation is continuously updated to reflect the latest changes and improvements.
          If you notice any issues or have suggestions, please reach out to the documentation team.
        </p>
      </div>
    </section>
  </div>
</MainContent>

<style>
  .home {
    display: flex;
    flex-direction: column;
    gap: 5rem;
    padding: 3rem 0;
  }

  .home__hero {
    text-align: center;
    padding: 2rem 0;
  }

  .home__hero-label {
    display: inline-block;
    padding: 0.5rem 1rem;
    margin-bottom: 1.5rem;
    background-color: var(--nxp-primary-bg, rgba(255, 102, 0, 0.08));
    color: var(--nxp-primary, #FF6600);
    font-weight: 700;
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    border-radius: var(--nxp-radius-full, 9999px);
    font-family: 'Nunito Sans', sans-serif;
  }

  .home__title {
    margin: 0 0 1.5rem;
    font-size: 3.5rem;
    font-weight: 800;
    line-height: 1.15;
    color: var(--nxp-heading, #000);
    font-family: 'Nunito Sans', sans-serif;
  }

  .home__subtitle {
    margin: 0 auto 2.5rem;
    max-width: 700px;
    font-size: 1.25rem;
    line-height: 1.7;
    color: var(--nxp-text-secondary, #666);
  }

  .home__actions {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .home__section-title {
    margin: 0 0 3rem;
    font-size: 2.5rem;
    font-weight: 700;
    text-align: center;
    color: var(--nxp-heading, #000);
    font-family: 'Nunito Sans', sans-serif;
  }

  .home__section-title-highlight {
    color: var(--nxp-primary, #FF6600);
  }

  .home__features {
    padding: 2rem 0;
  }

  .home__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
  }

  .home__about {
    padding: 4rem 3rem;
    background-color: var(--nxp-section-bg, #F5F5F5);
    border-radius: var(--nxp-radius-lg, 12px);
  }

  .home__about-content {
    max-width: 800px;
    margin: 0 auto;
  }

  .home__about-content p {
    margin: 1.5rem 0;
    font-size: 1.125rem;
    line-height: 1.8;
    color: var(--nxp-text, #333);
  }

  @media (max-width: 768px) {
    .home {
      gap: 3rem;
    }

    .home__title {
      font-size: 2.25rem;
    }

    .home__subtitle {
      font-size: 1.125rem;
    }

    .home__section-title {
      font-size: 2rem;
    }

    .home__grid {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }

    .home__actions {
      flex-direction: column;
      width: 100%;
    }

    .home__actions :global(.nxp-button) {
      width: 100%;
    }

    .home__about {
      padding: 3rem 1.5rem;
    }
  }
</style>