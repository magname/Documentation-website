<script lang="ts">
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Company',
      links: [
        { label: 'About NXP', href: 'https://www.nxp.com/company/about-nxp' },
        { label: 'Careers', href: 'https://www.nxp.com/company/about-nxp/careers' },
        { label: 'Investor Relations', href: 'https://www.nxp.com/company/about-nxp/investor-relations' },
        { label: 'Newsroom', href: 'https://www.nxp.com/company/about-nxp/newsroom' }
      ]
    },
    {
      title: 'Documentation',
      links: [
        { label: 'Getting Started', href: '/docs/getting-started' },
        { label: 'Architecture', href: '/docs/architecture' },
        { label: 'API Reference', href: '/docs/api/overview' },
        { label: 'FAQ', href: '/docs/faq' }
      ]
    },
    {
      title: 'Support',
      links: [
        { label: 'Contact Us', href: 'https://www.nxp.com/company/about-nxp/contact-us' },
        { label: 'My NXP Account', href: 'https://www.nxp.com/support/support/my-nxp-account-benefits' },
        { label: 'Accessibility', href: 'https://www.nxp.com/company/about-nxp/accessibility' },
        { label: 'Website Feedback', href: 'https://www.nxp.com/products/website-feedback' }
      ]
    }
  ];

  const socialLinks = [
    { icon: 'facebook', href: 'https://facebook.com/NXPsemi', label: 'Facebook' },
    { icon: 'youtube', href: 'https://youtube.com/@NXPDeveloperZone', label: 'YouTube' },
    { icon: 'twitter', href: 'https://twitter.com/NXP', label: 'Twitter' },
    { icon: 'linkedin', href: 'https://linkedin.com/company/nxp-semiconductors', label: 'LinkedIn' }
  ];

  const legalLinks = [
    { label: 'Privacy', href: 'https://www.nxp.com/company/about-nxp/privacy-statement' },
    { label: 'Terms of Use', href: 'https://www.nxp.com/company/about-nxp/terms-of-use' },
    { label: 'Labor & Human Rights', href: 'https://www.nxp.com/company/about-nxp/sustainability/social-responsibility/labor-and-human-rights' },
    { label: 'Accessibility', href: 'https://www.nxp.com/company/about-nxp/accessibility' }
  ];
</script>

<footer class="nxp-footer">
  <div class="nxp-footer__container">
    <!-- Main Footer Content -->
    <div class="nxp-footer__main">
      <div class="nxp-footer__sections">
        {#each footerSections as section (section.title)}
          <div class="nxp-footer__section">
            <h3 class="nxp-footer__section-title">{section.title}</h3>
            <ul class="nxp-footer__links">
              {#each section.links as link (link.href)}
                <li>
                  <a href={link.href} target={link.href.startsWith('http') ? '_blank' : '_self'} rel={link.href.startsWith('http') ? 'noopener noreferrer' : ''}>
                    {link.label}
                  </a>
                </li>
              {/each}
            </ul>
          </div>
        {/each}
      </div>

      <!-- Social Links -->
      <div class="nxp-footer__social">
        <h3 class="nxp-footer__section-title">Follow Us</h3>
        <div class="nxp-footer__social-links">
          {#each socialLinks as social (social.icon)}
            <a href={social.href} target="_blank" rel="noopener noreferrer" class="nxp-footer__social-link" aria-label={social.label}>
              {#if social.icon === 'facebook'}
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              {:else if social.icon === 'youtube'}
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              {:else if social.icon === 'twitter'}
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 002.856-9.15-11.858 11.858 0 01-3.338 1.007 5.923 5.923 0 00-10.285 5.385A16.864 16.864 0 011.671 3.149a5.822 5.822 0 001.836 7.825 5.88 5.88 0 01-2.685-.74v.07c0 2.89 2.126 5.303 4.948 5.85a5.902 5.902 0 01-2.678.101 5.928 5.928 0 005.541 4.12 11.882 11.882 0 01-7.357 2.539 16.895 16.895 0 009.101-2.663c10.919-7.278 16.88-17.227 16.88-32.178 0-.5-.011-.999-.033-1.497z"/></svg>
              {:else if social.icon === 'linkedin'}
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>
              {/if}
            </a>
          {/each}
        </div>
      </div>
    </div>

    <!-- Legal & Copyright -->
    <div class="nxp-footer__divider"></div>
    <div class="nxp-footer__legal">
      <ul class="nxp-footer__legal-links">
        {#each legalLinks as link (link.href)}
          <li>
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          </li>
        {/each}
      </ul>
      <p class="nxp-footer__copyright">
        ©{currentYear} NXP Semiconductors. All rights reserved.
      </p>
    </div>
  </div>
</footer>

<style>
  .nxp-footer {
    margin-top: auto;
    background-color: var(--nxp-footer-bg, #f5f5f5);
    color: var(--nxp-text, #333);
    border-top: 2px solid var(--nxp-primary, #FF6600);
  }

  .nxp-footer__container {
    max-width: 1440px;
    margin: 0 auto;
    padding: 3.5rem 1.5rem 2rem;
  }

  .nxp-footer__main {
    display: grid;
    grid-template-columns: 3fr 1fr;
    gap: 3rem;
    margin-bottom: 2.5rem;
  }

  .nxp-footer__sections {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 2.5rem;
  }

  .nxp-footer__section {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .nxp-footer__section-title {
    margin: 0;
    font-size: 0.85rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--nxp-primary, #FF6600);
  }

  .nxp-footer__links {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .nxp-footer__links a {
    color: var(--nxp-text-light, #b0b0b0);
    text-decoration: none;
    font-size: 0.9375rem;
    transition: all 0.3s ease;
    position: relative;
  }

  .nxp-footer__links a:hover {
    color: var(--nxp-primary, #FF6600);
    padding-left: 0.5rem;
  }

  .nxp-footer__social {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .nxp-footer__social-links {
    display: flex;
    gap: 1.25rem;
    flex-wrap: wrap;
  }

  .nxp-footer__social-link {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--nxp-primary, #FF6600);
    color: white;
    border-radius: 50%;
    transition: all 0.3s ease;
    text-decoration: none;
  }

  .nxp-footer__social-link:hover {
    background-color: var(--nxp-primary-dark, #e55a00);
    transform: translateY(-3px);
    box-shadow: 0 4px 12px rgba(255, 102, 0, 0.3);
  }

  .nxp-footer__social-link svg {
    width: 20px;
    height: 20px;
  }

  .nxp-footer__divider {
    height: 1px;
    background: linear-gradient(to right, transparent, var(--nxp-primary, #FF6600), transparent);
    margin: 2rem 0;
  }

  .nxp-footer__legal {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1.5rem;
  }

  .nxp-footer__legal-links {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    gap: 1.5rem;
    flex-wrap: wrap;
  }

  .nxp-footer__legal-links a {
    color: var(--nxp-text-light, #b0b0b0);
    text-decoration: none;
    font-size: 0.875rem;
    transition: color 0.2s ease;
  }

  .nxp-footer__legal-links a:hover {
    color: var(--nxp-primary, #FF6600);
  }

  .nxp-footer__copyright {
    margin: 0;
    font-size: 0.875rem;
    color: var(--nxp-text-secondary, #888);
    text-align: right;
  }

  @media (max-width: 768px) {
    .nxp-footer__container {
      padding: 2.5rem 1rem 1.5rem;
    }

    .nxp-footer__main {
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    .nxp-footer__sections {
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }

    .nxp-footer__legal {
      flex-direction: column;
      align-items: flex-start;
    }

    .nxp-footer__legal-links {
      flex-direction: column;
      gap: 0.75rem;
    }

    .nxp-footer__copyright {
      text-align: left;
    }
  }
</style>