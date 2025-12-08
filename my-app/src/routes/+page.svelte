<script>
  import { goto } from '$app/navigation';
  import { login } from '$lib/stores/auth';

  let username = '';
  let password = '';
  let error = '';
  let loading = false;

  async function handleLogin(e) {
    e.preventDefault();
    error = '';
    loading = true;

    if (!username || !password) {
      error = 'Please enter both username and password';
      loading = false;
      return;
    }

    try {
      if (login(username, password)) {
        await goto('/docs/introduction', { replaceState: true });
      } else {
        error = 'Login failed';
      }
    } catch (err) {
      console.error('Login error:', err);
      error = 'An error occurred during login';
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>Login - MIFARE 2GO Documentation</title>
</svelte:head>

<div class="login-page">
  <div class="login-container">
    <!-- Left side: Login Form -->
    <div class="login-form-section">
      <div class="login-form-wrapper">
        <div class="login-brand">
          <img src="/nxpLogo.jpg" alt="NXP Logo" class="brand-logo" />
          <h1 class="brand-title">MIFARE 2GO</h1>
          <p class="brand-subtitle">Documentation Portal</p>
        </div>

        <div class="login-header">
          <h2>Welcome Back</h2>
          <p>Sign in to access the MIFARE 2GO platform</p>
        </div>

        <form class="login-form" on:submit={handleLogin}>
          {#if error}
            <div class="error-message">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" stroke-width="2"/>
                <path d="M15 9l-6 6M9 9l6 6" stroke-width="2" stroke-linecap="round"/>
              </svg>
              {error}
            </div>
          {/if}

          <div class="form-group">
            <label for="username">Username</label>
            <input
              id="username"
              type="text"
              bind:value={username}
              placeholder="Enter your username"
              autocomplete="username"
              disabled={loading}
            />
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              id="password"
              type="password"
              bind:value={password}
              placeholder="Enter your password"
              autocomplete="current-password"
              disabled={loading}
            />
          </div>

          <button type="submit" class="login-btn" disabled={loading}>
            {#if loading}
              Signing in...
            {:else}
              Sign In
            {/if}
          </button>
        </form>

        <div class="login-footer">
          <p class="demo-notice">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="10" stroke-width="2"/>
              <path d="M12 16v-4M12 8h.01" stroke-width="2" stroke-linecap="round"/>
            </svg>
            Demo Mode: Any credentials will work
          </p>
        </div>
      </div>
    </div>

    <!-- Right side: MIFARE 2GO Information -->
    <div class="login-info-section">
      <div class="info-content">
        <div class="info-badge">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-width="2"/>
          </svg>
          <span>Secure Cloud Platform</span>
        </div>

        <h2 class="info-title">MIFARE 2GO Platform</h2>
        <p class="info-subtitle">
          A comprehensive cloud-based IoT security service that enables remote provisioning and lifecycle 
          management of secure credentials for MIFARE products.
        </p>

        <div class="features">
          <div class="feature-item">
            <div class="feature-icon orange">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-width="2"/>
              </svg>
            </div>
            <div class="feature-content">
              <h3>Cloud-Based Security</h3>
              <p>Enterprise-grade encryption and authentication for secure credential management</p>
            </div>
          </div>

          <div class="feature-item">
            <div class="feature-icon green">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="feature-content">
              <h3>Remote Provisioning</h3>
              <p>Provision credentials remotely at any point in the product lifecycle</p>
            </div>
          </div>

          <div class="feature-item">
            <div class="feature-icon blue">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" stroke-width="2"/>
                <path d="M12 6v6l4 2" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="feature-content">
              <h3>Lifecycle Management</h3>
              <p>Complete control over credential issuance, renewal, and revocation</p>
            </div>
          </div>

          <div class="feature-item">
            <div class="feature-icon teal">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" stroke-width="2"/>
              </svg>
            </div>
            <div class="feature-content">
              <h3>MIFARE Integration</h3>
              <p>Native support for MIFARE DESFire, MIFARE Plus, and MIFARE SAM families</p>
            </div>
          </div>
        </div>

        <div class="info-footer">
          <p>© 2024 NXP Semiconductors. All rights reserved.</p>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .login-page {
    min-height: 100vh;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #F8F9FA 0%, #E8EEF2 100%);
    padding: 1.5rem;
    overflow: hidden;
  }

  .login-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    width: 100%;
    max-width: 1400px;
    height: min(750px, 90vh);
    background: white;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
  }

  .login-form-section {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2.5rem;
    background: white;
  }

  .login-form-wrapper {
    width: 100%;
    max-width: 400px;
  }

  .login-brand {
    text-align: center;
    margin-bottom: 2rem;
  }

  .brand-logo {
    width: 100px;
    height: auto;
    margin-bottom: 0.875rem;
  }

  .brand-title {
    margin: 0 0 0.375rem;
    font-size: 1.875rem;
    font-weight: 800;
    background: linear-gradient(135deg, #FF6600 0%, #E55A00 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .brand-subtitle {
    margin: 0;
    font-size: 0.875rem;
    color: #5A6C7D;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .login-header {
    text-align: center;
    margin-bottom: 1.75rem;
  }

  .login-header h2 {
    margin: 0 0 0.5rem;
    font-size: 1.75rem;
    font-weight: 700;
    color: #1A252F;
  }

  .login-header p {
    margin: 0;
    color: #5A6C7D;
    font-size: 0.9375rem;
  }

  .login-form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .error-message {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.875rem 1.125rem;
    background-color: #FFEBEE;
    color: #C62828;
    border-radius: 10px;
    font-size: 0.875rem;
    border-left: 4px solid #EF5350;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .form-group label {
    font-weight: 600;
    font-size: 0.9375rem;
    color: #2C3E50;
  }

  .form-group input {
    padding: 0.875rem 1.125rem;
    border: 2px solid #E0E4E8;
    border-radius: 10px;
    font-size: 0.9375rem;
    font-family: 'Nunito Sans', sans-serif;
    transition: all 0.3s ease;
    background: white;
    color: #2C3E50;
  }

  .form-group input::placeholder {
    color: #A0AEC0;
  }

  .form-group input:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .form-group input:focus {
    outline: none;
    border-color: #FF6600;
    box-shadow: 0 0 0 4px rgba(255, 102, 0, 0.08);
  }

  .login-btn {
    padding: 1rem 2.5rem;
    background: linear-gradient(135deg, #FF6600 0%, #E55A00 100%);
    color: white;
    border: none;
    border-radius: 9999px;
    font-weight: 700;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    font-family: 'Nunito Sans', sans-serif;
    box-shadow: 0 4px 12px rgba(255, 102, 0, 0.3);
    margin-top: 0.5rem;
  }

  .login-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .login-btn:not(:disabled):hover {
    box-shadow: 0 6px 20px rgba(255, 102, 0, 0.4);
    transform: translateY(-2px);
  }

  .login-btn:not(:disabled):active {
    transform: translateY(0);
  }

  .login-footer {
    margin-top: 1.5rem;
  }

  .demo-notice {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.625rem;
    margin: 0;
    padding: 0.875rem 1rem;
    background: linear-gradient(135deg, #E1F5FE 0%, rgba(225, 245, 254, 0.5) 100%);
    color: #01579B;
    border-radius: 10px;
    font-size: 0.8125rem;
    font-weight: 600;
    border: 1px solid #29B6F6;
  }

  .login-info-section {
    background: linear-gradient(135deg, #0066A1 0%, #004D7A 50%, #003D5C 100%);
    color: white;
    padding: 2.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }

  .login-info-section::before {
    content: '';
    position: absolute;
    top: -30%;
    right: -15%;
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(255, 102, 0, 0.12) 0%, transparent 70%);
    border-radius: 50%;
  }

  .login-info-section::after {
    content: '';
    position: absolute;
    bottom: -25%;
    left: -10%;
    width: 350px;
    height: 350px;
    background: radial-gradient(circle, rgba(0, 200, 83, 0.12) 0%, transparent 70%);
    border-radius: 50%;
  }

  .info-content {
    max-width: 520px;
    position: relative;
    z-index: 1;
  }

  .info-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 9999px;
    font-size: 0.8125rem;
    font-weight: 700;
    margin-bottom: 1.25rem;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.3);
    color: white;
  }

  .info-title {
    margin: 0 0 0.875rem;
    font-size: 2.5rem;
    font-weight: 800;
    line-height: 1.2;
    color: white;
  }

  .info-subtitle {
    margin: 0 0 2.25rem;
    font-size: 1.0625rem;
    line-height: 1.65;
    color: rgba(255, 255, 255, 0.95);
  }

  .features {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    margin-bottom: 2rem;
  }

  .feature-item {
    display: flex;
    gap: 1rem;
    align-items: flex-start;
  }

  .feature-icon {
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.25);
  }

  .feature-icon.orange {
    background: linear-gradient(135deg, rgba(255, 102, 0, 0.25) 0%, rgba(255, 102, 0, 0.15) 100%);
  }

  .feature-icon.green {
    background: linear-gradient(135deg, rgba(0, 200, 83, 0.25) 0%, rgba(0, 200, 83, 0.15) 100%);
  }

  .feature-icon.blue {
    background: linear-gradient(135deg, rgba(0, 184, 212, 0.25) 0%, rgba(0, 184, 212, 0.15) 100%);
  }

  .feature-icon.teal {
    background: linear-gradient(135deg, rgba(41, 182, 246, 0.25) 0%, rgba(41, 182, 246, 0.15) 100%);
  }

  .feature-content h3 {
    margin: 0 0 0.375rem;
    font-size: 1.125rem;
    font-weight: 700;
    color: white;
  }

  .feature-content p {
    margin: 0;
    font-size: 0.875rem;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.9);
  }

  .info-footer {
    padding-top: 2rem;
    border-top: 1px solid rgba(255, 255, 255, 0.15);
  }

  .info-footer p {
    margin: 0;
    font-size: 0.8125rem;
    color: rgba(255, 255, 255, 0.7);
    text-align: center;
  }

  @media (max-width: 1024px) {
    .login-container {
      grid-template-columns: 1fr;
      max-width: 500px;
      height: auto;
      max-height: 90vh;
    }

    .login-info-section {
      display: none;
    }

    .login-form-section {
      padding: 2rem 1.5rem;
    }
  }

  @media (max-width: 640px) {
    .login-page {
      padding: 1rem;
    }

    .login-form-section {
      padding: 1.5rem 1.25rem;
    }

    .login-header h2 {
      font-size: 1.5rem;
    }

    .brand-title {
      font-size: 1.625rem;
    }

    .brand-logo {
      width: 80px;
    }

    .info-title {
      font-size: 2rem;
    }
  }

  @media (max-height: 750px) {
    .login-container {
      height: auto;
      max-height: 95vh;
    }

    .login-form-section {
      padding: 2rem 2.5rem;
    }

    .login-brand {
      margin-bottom: 1.5rem;
    }

    .brand-logo {
      width: 80px;
      margin-bottom: 0.625rem;
    }

    .login-header {
      margin-bottom: 1.5rem;
    }

    .login-form {
      gap: 1rem;
    }

    .login-footer {
      margin-top: 1.25rem;
    }
  }
</style>