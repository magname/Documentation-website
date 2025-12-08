<script>
  let activeTab = 'terms';
</script>

<svelte:head>
  <title>Privacy & Terms - MIFARE 2GO</title>
</svelte:head>

<div class="privacy-page">
  <div class="page-header">
    <div class="header-badge">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-width="2"/>
      </svg>
      <span>Legal</span>
    </div>
    <h1 class="page-title">Privacy and Terms</h1>
    <p class="page-description">Legal information and privacy policies for MIFARE 2GO platform</p>
  </div>

  <div class="tabs">
    <button 
      class="tab" 
      class:active={activeTab === 'terms'}
      on:click={() => activeTab = 'terms'}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke-width="2"/>
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke-width="2"/>
      </svg>
      Terms & Conditions
    </button>
    <button 
      class="tab" 
      class:active={activeTab === 'privacy'}
      on:click={() => activeTab = 'privacy'}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-width="2"/>
      </svg>
      Privacy Policy
    </button>
    <!-- <button 
      class="tab" 
      class:active={activeTab === 'documents'}
      on:click={() => activeTab = 'documents'}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" stroke-width="2"/>
        <path d="M13 2v7h7" stroke-width="2"/>
      </svg>
      Documents
    </button>
    <button 
      class="tab" 
      class:active={activeTab === 'third-party'}
      on:click={() => activeTab = 'third-party'}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke-width="2"/>
      </svg>
      Third-Party Attributions
    </button>
    <button 
      class="tab" 
      class:active={activeTab === 'services'}
      on:click={() => activeTab = 'services'}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="10" stroke-width="2"/>
        <path d="M12 6v6l4 2" stroke-width="2" stroke-linecap="round"/>
      </svg>
      Services
    </button> -->
  </div>

  <div class="content-container">
    {#if activeTab === 'terms'}
      <div class="document-header">
        <div class="header-info">
          <h2>Terms and Conditions</h2>
          <p class="document-subtitle">for MIFARE 2GO Platform</p>
        </div>
        <button class="download-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" stroke-width="2" stroke-linecap="round"/>
          </svg>
          Download PDF
        </button>
      </div>

      <div class="document-content">
        <section class="content-section">
          <h3>Terms and Conditions for the NXP MIFARE 2GO</h3>
          
          <p>
            These Terms and Conditions for the NXP MIFARE 2GO (the "Terms and Conditions") are between you ("Customer" 
            or "You") and <strong>NXP Semiconductors Netherlands B.V.</strong>, a corporation incorporated under the laws of the Netherlands, 
            having its corporate seat at the High Tech Campus 60, 5656 AG, Eindhoven, the Netherlands ("Supplier" or "NXP"). Besides these 
            Terms and Conditions, the agreement between Customer and Supplier includes the Documentation (these Terms and 
            Conditions and the Documentation: the "Agreement").
          </p>

          <p>
            By accessing, downloading or using the MIFARE 2GO platform, Customer accepts these Terms and Conditions. If You do not agree to all of 
            the terms of this Agreement, You should not use the MIFARE 2GO or NXP's Services. NXP may amend this Agreement at any time, 
            effective upon posting such amended terms on the MIFARE 2GO platform. Your continued use of the platform, following the posting of 
            such amended terms, will constitute your acceptance of such amended terms.
          </p>
        </section>

        <section class="content-section">
          <h3>1. Definitions</h3>
          <p>
            In addition to other terms defined elsewhere in this Agreement, the following terms, when the first letter is capitalized, 
            shall have the meanings set forth below:
          </p>
          
          <div class="definition-grid">
            <div class="definition-item">
              <div class="definition-term">Account</div>
              <div class="definition-desc">means Customer's account on the MIFARE 2GO platform.</div>
            </div>

            <div class="definition-item">
              <div class="definition-term">Affiliate</div>
              <div class="definition-desc">
                means, with respect to a party, any corporation or other legal entity that now or hereafter Controls, is Controlled by or is 
                under common Control with such party.
              </div>
            </div>

            <div class="definition-item">
              <div class="definition-term">Customer Data</div>
              <div class="definition-desc">means data provided by Customer to NXP through the MIFARE 2GO platform.</div>
            </div>

            <div class="definition-item">
              <div class="definition-term">Documentation</div>
              <div class="definition-desc">
                means NXP's user manuals, handbooks and guides relating to the Services provided by NXP to Customer hereunder.
              </div>
            </div>

            <div class="definition-item">
              <div class="definition-term">MIFARE 2GO</div>
              <div class="definition-desc">
                means NXP's cloud-based platform that enables customers to manage secure elements and credentials for IoT devices.
              </div>
            </div>
          </div>
        </section>

        <section class="content-section">
          <h3>2. Services</h3>
          
          <h4>2.1 Provision of Services</h4>
          <p>
            Subject to Customer's compliance with the terms and conditions of this Agreement, NXP shall provide Customer with access to 
            and use of the MIFARE 2GO platform and related services as described in the Documentation.
          </p>

          <h4>2.2 Customer Responsibilities</h4>
          <p>Customer shall:</p>
          <ul class="styled-list">
            <li>Be responsible for all activities that occur under its Account</li>
            <li>Maintain the security of its Account credentials</li>
            <li>Promptly notify NXP of any unauthorized use of its Account</li>
            <li>Comply with all applicable laws and regulations in its use of the Services</li>
            <li>Not use the Services in any manner that could damage, disable, or impair NXP's infrastructure</li>
          </ul>
        </section>

        <section class="content-section">
          <h3>3. Data Protection and Privacy</h3>
          
          <div class="callout callout-info">
            <div class="callout-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" stroke-width="2"/>
                <path d="M12 16v-4M12 8h.01" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="callout-content">
              <h4>Data Security</h4>
              <p>
                NXP implements industry-leading security measures to protect your data. All customer data is encrypted both in transit 
                and at rest using AES-256 encryption.
              </p>
            </div>
          </div>

          <h4>3.1 Customer Data</h4>
          <p>
            As between NXP and Customer, Customer retains all rights, title, and interest in and to Customer Data. Customer grants NXP 
            a worldwide, non-exclusive license to use, process, and display Customer Data solely to the extent necessary to provide the 
            Services to Customer.
          </p>

          <h4>3.2 Privacy and Security</h4>
          <p>
            NXP will implement and maintain appropriate technical and organizational measures to protect Customer Data against 
            unauthorized or unlawful processing and against accidental loss, destruction, damage, alteration, or disclosure.
          </p>
        </section>

        <section class="content-section">
          <h3>4. Intellectual Property Rights</h3>
          
          <p>
            All intellectual property rights in and to the MIFARE 2GO platform, including but not limited to software, documentation, 
            and related materials, shall remain the exclusive property of NXP and its licensors. This Agreement does not grant Customer 
            any ownership rights in the platform or services.
          </p>
        </section>

        <section class="content-section accepted-notice">
          <div class="accepted-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke-width="2" stroke-linecap="round"/>
              <path d="M22 4L12 14.01l-3-3" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div>
            <h4>Terms Accepted</h4>
            <p>These terms have been accepted by the company Administrator on behalf of your organization.</p>
          </div>
        </section>
      </div>
    {:else if activeTab === 'privacy'}
      <div class="document-header">
        <div class="header-info">
          <h2>Privacy Policy</h2>
          <p class="document-subtitle">How we protect and handle your data</p>
        </div>
      </div>

      <div class="document-content">
        <section class="content-section">
          <h3>Information We Collect</h3>
          <p>
            NXP Semiconductors ("NXP," "we," "us," or "our") collects information that identifies, relates to, describes, or could 
            reasonably be linked with you or your household ("Personal Information"). The categories of Personal Information we collect 
            include:
          </p>

          <div class="info-cards">
            <div class="info-card">
              <div class="info-card-icon orange">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke-width="2"/>
                </svg>
              </div>
              <h4>Identifiers</h4>
              <p>Name, email address, company name, job title, and contact information</p>
            </div>

            <div class="info-card">
              <div class="info-card-icon blue">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <h4>Account Information</h4>
              <p>Username, password, account settings, and preferences</p>
            </div>

            <div class="info-card">
              <div class="info-card-icon green">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" stroke-width="2"/>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" stroke-width="2"/>
                </svg>
              </div>
              <h4>Device Information</h4>
              <p>IP address, device ID, browser type, and operating system</p>
            </div>

            <div class="info-card">
              <div class="info-card-icon teal">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M3 3v18h18" stroke-width="2"/>
                  <path d="M18 17V9M13 17v-6M8 17v-3" stroke-width="2"/>
                </svg>
              </div>
              <h4>Usage Data</h4>
              <p>Information about how you use our services and platform features</p>
            </div>
          </div>
        </section>

        <section class="content-section">
          <h3>How We Use Your Information</h3>
          <p>We use the Personal Information we collect to:</p>
          <ul class="styled-list">
            <li>Provide, maintain, and improve the MIFARE 2GO services</li>
            <li>Process transactions and send related information</li>
            <li>Send technical notices and support messages</li>
            <li>Respond to your requests and inquiries</li>
            <li>Monitor and analyze trends and usage</li>
            <li>Detect and prevent fraudulent transactions and abuse</li>
            <li>Comply with legal obligations and industry regulations</li>
          </ul>
        </section>

        <section class="content-section">
          <h3>Data Security</h3>
          
          <div class="callout callout-success">
            <div class="callout-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-width="2"/>
              </svg>
            </div>
            <div class="callout-content">
              <h4>ISO 27001 Certified</h4>
              <p>
                Our security practices meet international standards for information security management systems.
              </p>
            </div>
          </div>

          <p>
            We implement appropriate technical and organizational measures to protect your Personal Information against unauthorized 
            access, alteration, disclosure, or destruction. These measures include:
          </p>
          <ul class="styled-list">
            <li>End-to-end encryption of data in transit and at rest</li>
            <li>Regular security assessments and penetration testing</li>
            <li>Multi-factor authentication and access controls</li>
            <li>Employee training on data protection and privacy</li>
            <li>Incident response and disaster recovery procedures</li>
          </ul>
        </section>

        <section class="content-section">
          <h3>Your Rights</h3>
          <p>Depending on your location, you may have certain rights regarding your Personal Information, including:</p>
          
          <div class="rights-grid">
            <div class="right-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke-width="2"/>
                <circle cx="12" cy="12" r="3" stroke-width="2"/>
              </svg>
              <span>Right to access your Personal Information</span>
            </div>
            <div class="right-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke-width="2"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke-width="2"/>
              </svg>
              <span>Right to correct inaccurate Personal Information</span>
            </div>
            <div class="right-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke-width="2"/>
              </svg>
              <span>Right to delete your Personal Information</span>
            </div>
            <div class="right-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" stroke-width="2"/>
                <path d="M12 8v4M12 16h.01" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span>Right to object to processing of your Personal Information</span>
            </div>
            <div class="right-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span>Right to data portability</span>
            </div>
            <div class="right-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span>Right to withdraw consent at any time</span>
            </div>
          </div>
        </section>
      </div>
    {:else}
      <div class="placeholder-content">
        <div class="placeholder-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke-width="2"/>
            <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke-width="2"/>
          </svg>
        </div>
        <h3>Coming Soon</h3>
        <p>Content for {activeTab} section is under development</p>
      </div>
    {/if}
  </div>
</div>

<style>
  .privacy-page {
    max-width: 1200px;
    margin: 0 auto;
  }

  .page-header {
    margin-bottom: 2.5rem;
    padding: 2rem;
    background: linear-gradient(135deg, rgba(0, 102, 161, 0.05) 0%, rgba(0, 200, 83, 0.05) 100%);
    border-radius: var(--nxp-radius-lg);
    border-left: 4px solid var(--nxp-blue);
  }

  .header-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: var(--nxp-gradient-blue);
    color: white;
    border-radius: var(--nxp-radius-full);
    font-size: 0.875rem;
    font-weight: 700;
    margin-bottom: 1rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .page-title {
    margin: 0 0 0.75rem;
    font-size: 2.75rem;
    font-weight: 800;
    color: var(--nxp-heading, #1A252F);
  }

  .page-description {
    margin: 0;
    font-size: 1.125rem;
    color: var(--nxp-text-secondary, #5A6C7D);
  }

  .tabs {
    display: flex;
    gap: 0.75rem;
    margin-bottom: 2rem;
    padding-bottom: 1rem;
    border-bottom: 2px solid var(--nxp-border, #E0E4E8);
    overflow-x: auto;
  }

  .tab {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    padding: 0.875rem 1.75rem;
    background: none;
    border: none;
    border-bottom: 3px solid transparent;
    font-size: 0.9375rem;
    font-weight: 600;
    color: var(--nxp-text-secondary, #5A6C7D);
    cursor: pointer;
    transition: all 0.3s ease;
    font-family: 'Nunito Sans', sans-serif;
    margin-bottom: -1rem;
    white-space: nowrap;
    border-radius: var(--nxp-radius-sm) var(--nxp-radius-sm) 0 0;
  }

  .tab:hover {
    color: var(--nxp-text, #2C3E50);
    background: var(--nxp-hover-bg);
  }

  .tab.active {
    color: var(--nxp-blue, #0066A1);
    border-bottom-color: var(--nxp-blue, #0066A1);
    background: linear-gradient(to bottom, rgba(0, 102, 161, 0.05), transparent);
  }

  .content-container {
    background: white;
    border-radius: var(--nxp-radius-lg);
    border: 1px solid var(--nxp-border, #E0E4E8);
    overflow: hidden;
    box-shadow: var(--nxp-shadow-md);
  }

  .document-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 2rem;
    border-bottom: 1px solid var(--nxp-border, #E0E4E8);
    background: linear-gradient(135deg, rgba(0, 102, 161, 0.05) 0%, rgba(0, 200, 83, 0.05) 100%);
  }

  .header-info h2 {
    margin: 0 0 0.5rem;
    font-size: 2rem;
    font-weight: 800;
    color: var(--nxp-heading, #1A252F);
  }

  .document-subtitle {
    margin: 0;
    font-size: 1rem;
    color: var(--nxp-text-secondary, #5A6C7D);
  }

  .download-btn {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    padding: 0.75rem 1.75rem;
    background: var(--nxp-gradient-primary);
    color: white;
    border: none;
    border-radius: var(--nxp-radius-full);
    font-weight: 700;
    font-size: 0.9375rem;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    font-family: 'Nunito Sans', sans-serif;
    box-shadow: 0 4px 12px rgba(255, 102, 0, 0.3);
  }

  .download-btn:hover {
    box-shadow: 0 6px 20px rgba(255, 102, 0, 0.4);
    transform: translateY(-2px);
  }

  .document-content {
    padding: 2.5rem;
    max-height: 70vh;
    overflow-y: auto;
  }

  .content-section {
    margin-bottom: 3rem;
  }

  .content-section:last-child {
    margin-bottom: 0;
  }

  .content-section h3 {
    margin: 0 0 1.25rem;
    font-size: 1.875rem;
    font-weight: 800;
    color: var(--nxp-heading, #1A252F);
    padding-bottom: 0.75rem;
    border-bottom: 3px solid;
    border-image: var(--nxp-gradient-primary) 1;
  }

  .content-section h4 {
    margin: 1.5rem 0 1rem;
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--nxp-heading, #1A252F);
  }

  .content-section p {
    margin: 1rem 0;
    line-height: 1.8;
    color: var(--nxp-text, #2C3E50);
    font-size: 1rem;
  }

  .styled-list {
    margin: 1rem 0;
    padding-left: 1.5rem;
  }

  .styled-list li {
    margin: 0.75rem 0;
    line-height: 1.8;
    color: var(--nxp-text, #2C3E50);
    position: relative;
    padding-left: 0.5rem;
  }

  .styled-list li::marker {
    color: var(--nxp-primary);
  }

  .definition-grid {
    display: grid;
    gap: 1.5rem;
    margin: 1.5rem 0;
  }

  .definition-item {
    padding: 1.5rem;
    background: linear-gradient(135deg, rgba(255, 102, 0, 0.03) 0%, rgba(0, 102, 161, 0.03) 100%);
    border-radius: var(--nxp-radius-md);
    border-left: 4px solid var(--nxp-primary);
  }

  .definition-term {
    font-weight: 800;
    font-size: 1.125rem;
    color: var(--nxp-heading, #1A252F);
    margin-bottom: 0.5rem;
  }

  .definition-desc {
    color: var(--nxp-text, #2C3E50);
    line-height: 1.7;
  }

  .callout {
    display: flex;
    gap: 1.25rem;
    padding: 1.75rem;
    border-radius: var(--nxp-radius-lg);
    border-left: 4px solid;
    margin: 2rem 0;
  }

  .callout-info {
    background: linear-gradient(135deg, rgba(0, 102, 161, 0.05) 0%, rgba(41, 182, 246, 0.05) 100%);
    border-color: var(--nxp-blue);
  }

  .callout-success {
    background: linear-gradient(135deg, rgba(0, 200, 83, 0.05) 0%, rgba(0, 230, 118, 0.05) 100%);
    border-color: var(--nxp-green);
  }

  .callout-icon {
    flex-shrink: 0;
    width: 56px;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--nxp-radius-lg);
  }

  .callout-info .callout-icon {
    background: var(--nxp-gradient-blue);
    color: white;
  }

  .callout-success .callout-icon {
    background: var(--nxp-gradient-green);
    color: white;
  }

  .callout-content h4 {
    margin: 0 0 0.5rem;
    font-size: 1.25rem;
    font-weight: 800;
  }

  .callout-content p {
    margin: 0;
  }

  .info-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    margin: 2rem 0;
  }

  .info-card {
    padding: 1.75rem;
    background: white;
    border: 2px solid var(--nxp-border, #E0E4E8);
    border-radius: var(--nxp-radius-lg);
    transition: all 0.3s ease;
  }

  .info-card:hover {
    border-color: var(--nxp-primary);
    box-shadow: var(--nxp-shadow-lg);
    transform: translateY(-4px);
  }

  .info-card-icon {
    width: 56px;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--nxp-radius-lg);
    margin-bottom: 1.25rem;
    color: white;
  }

  .info-card-icon.orange {
    background: var(--nxp-gradient-primary);
  }

  .info-card-icon.blue {
    background: var(--nxp-gradient-blue);
  }

  .info-card-icon.green {
    background: var(--nxp-gradient-green);
  }

  .info-card-icon.teal {
    background: linear-gradient(135deg, var(--nxp-teal) 0%, var(--nxp-teal-dark) 100%);
  }

  .info-card h4 {
    margin: 0 0 0.75rem;
    font-size: 1.125rem;
    font-weight: 700;
    color: var(--nxp-heading);
  }

  .info-card p {
    margin: 0;
    font-size: 0.9375rem;
    color: var(--nxp-text-secondary);
  }

  .rights-grid {
    display: grid;
    gap: 1rem;
    margin: 1.5rem 0;
  }

  .right-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.25rem;
    background: linear-gradient(90deg, rgba(0, 102, 161, 0.03) 0%, transparent 100%);
    border-radius: var(--nxp-radius-md);
    border-left: 3px solid var(--nxp-blue);
  }

  .right-item svg {
    flex-shrink: 0;
    color: var(--nxp-blue);
  }

  .right-item span {
    font-weight: 600;
    color: var(--nxp-text);
  }

  .accepted-notice {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 2rem;
    background: linear-gradient(135deg, rgba(0, 200, 83, 0.08) 0%, rgba(0, 230, 118, 0.08) 100%);
    border-radius: var(--nxp-radius-lg);
    border-left: 4px solid var(--nxp-green);
    margin-top: 3rem;
  }

  .accepted-icon {
    flex-shrink: 0;
    width: 64px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--nxp-gradient-green);
    border-radius: 50%;
    color: white;
  }

  .accepted-notice h4 {
    margin: 0 0 0.5rem;
    font-size: 1.25rem;
    font-weight: 800;
    color: var(--nxp-green-dark);
  }

  .accepted-notice p {
    margin: 0;
    color: var(--nxp-text);
  }

  .placeholder-content {
    padding: 6rem 2rem;
    text-align: center;
  }

  .placeholder-icon {
    margin: 0 auto 2rem;
    width: 96px;
    height: 96px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--nxp-gradient-blue);
    border-radius: 50%;
    color: white;
  }

  .placeholder-content h3 {
    margin: 0 0 0.75rem;
    font-size: 1.75rem;
    color: var(--nxp-heading);
  }

  .placeholder-content p {
    margin: 0;
    font-size: 1.125rem;
    color: var(--nxp-text-secondary);
  }

  @media (max-width: 768px) {
    .page-title {
      font-size: 2rem;
    }

    .page-header {
      padding: 1.5rem;
    }

    .document-header {
      flex-direction: column;
      gap: 1.5rem;
    }

    .download-btn {
      width: 100%;
      justify-content: center;
    }

    .document-content {
      padding: 1.5rem;
    }

    .content-section h3 {
      font-size: 1.5rem;
    }

    .info-cards {
      grid-template-columns: 1fr;
    }
  }

  
</style>

<!-- Add these responsive styles at the end of the <style> section -->

