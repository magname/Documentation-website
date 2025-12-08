<script>
  import { currentUser, updatePassword } from '$lib/stores/user';
  
  let activeTab = 'profile';
  let passwordForm = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };
  let passwordMessage = '';
  let passwordError = '';
  let isChangingPassword = false;

  async function handlePasswordChange() {
    passwordError = '';
    passwordMessage = '';

    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      passwordError = 'Please fill in all password fields';
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      passwordError = 'New passwords do not match';
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      passwordError = 'Password must be at least 8 characters long';
      return;
    }

    isChangingPassword = true;

    try {
      const result = await updatePassword(passwordForm.currentPassword, passwordForm.newPassword);
      if (result.success) {
        passwordMessage = result.message;
        passwordForm = { currentPassword: '', newPassword: '', confirmPassword: '' };
      }
    } catch (error) {
      passwordError = 'Failed to update password';
    } finally {
      isChangingPassword = false;
    }
  }
</script>

<svelte:head>
  <title>Admin Panel - MIFARE 2GO</title>
</svelte:head>

<div class="admin-panel">
  <div class="panel-header">
    <div class="header-content">
      <div class="header-badge">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 2L2 7l10 5 10-5-10-5z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>Admin</span>
      </div>
      <h1 class="panel-title">Admin Panel</h1>
      <p class="panel-description">Manage your account settings and preferences</p>
    </div>
  </div>

  <div class="panel-layout">
    <!-- Sidebar Navigation -->
    <nav class="panel-nav">
      <button 
        class="nav-button" 
        class:active={activeTab === 'profile'}
        on:click={() => activeTab = 'profile'}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke-width="2"/>
        </svg>
        <span>Profile</span>
      </button>

      <button 
        class="nav-button" 
        class:active={activeTab === 'security'}
        on:click={() => activeTab = 'security'}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-width="2"/>
        </svg>
        <span>Security</span>
      </button>

      <button 
        class="nav-button" 
        class:active={activeTab === 'preferences'}
        on:click={() => activeTab = 'preferences'}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="3" stroke-width="2"/>
          <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24" stroke-width="2"/>
        </svg>
        <span>Preferences</span>
      </button>
    </nav>

    <!-- Main Content -->
    <div class="panel-content">
      {#if activeTab === 'profile'}
        <div class="content-section">
          <h2>Profile Settings</h2>
          <p class="section-description">Manage your personal information and account details.</p>

          <div class="profile-form">
            <div class="form-group">
              <label>Full Name</label>
              <input type="text" value={$currentUser.name} disabled />
            </div>

            <div class="form-group">
              <label>Email Address</label>
              <input type="email" value={$currentUser.email} disabled />
            </div>

            <div class="form-group">
              <label>Role</label>
              <input type="text" value={$currentUser.role} disabled />
            </div>

            <div class="info-notice">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" stroke-width="2"/>
                <path d="M12 16v-4M12 8h.01" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <p>Profile editing is currently disabled in demo mode. Contact your administrator to update profile information.</p>
            </div>
          </div>
        </div>

      {:else if activeTab === 'security'}
        <div class="content-section">
          <h2>Security Settings</h2>
          <p class="section-description">Update your password and manage security preferences.</p>

          <div class="security-section">
            <h3>Change Password</h3>
            
            {#if passwordError}
              <div class="message error-message">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="10" stroke-width="2"/>
                  <path d="M15 9l-6 6M9 9l6 6" stroke-width="2" stroke-linecap="round"/>
                </svg>
                {passwordError}
              </div>
            {/if}

            {#if passwordMessage}
              <div class="message success-message">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke-width="2" stroke-linecap="round"/>
                  <path d="M22 4L12 14.01l-3-3" stroke-width="2" stroke-linecap="round"/>
                </svg>
                {passwordMessage}
              </div>
            {/if}

            <form class="password-form" on:submit|preventDefault={handlePasswordChange}>
              <div class="form-group">
                <label for="current-password">Current Password</label>
                <input 
                  id="current-password"
                  type="password" 
                  bind:value={passwordForm.currentPassword}
                  placeholder="Enter current password"
                  disabled={isChangingPassword}
                />
              </div>

              <div class="form-group">
                <label for="new-password">New Password</label>
                <input 
                  id="new-password"
                  type="password" 
                  bind:value={passwordForm.newPassword}
                  placeholder="Enter new password"
                  disabled={isChangingPassword}
                />
              </div>

              <div class="form-group">
                <label for="confirm-password">Confirm New Password</label>
                <input 
                  id="confirm-password"
                  type="password" 
                  bind:value={passwordForm.confirmPassword}
                  placeholder="Confirm new password"
                  disabled={isChangingPassword}
                />
              </div>

              <button type="submit" class="submit-btn" disabled={isChangingPassword}>
                {#if isChangingPassword}
                  Updating Password...
                {:else}
                  Update Password
                {/if}
              </button>
            </form>
          </div>
        </div>

      {:else if activeTab === 'preferences'}
        <div class="content-section">
          <h2>Preferences</h2>
          <p class="section-description">Customize your application experience.</p>

          <div class="preferences-list">
            <div class="preference-item">
              <div class="preference-info">
                <h4>Email Notifications</h4>
                <p>Receive email updates about important changes</p>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" checked />
                <span class="toggle-slider"></span>
              </label>
            </div>

            <div class="preference-item">
              <div class="preference-info">
                <h4>Dark Mode</h4>
                <p>Use dark theme across the application</p>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" />
                <span class="toggle-slider"></span>
              </label>
            </div>

            <div class="preference-item">
              <div class="preference-info">
                <h4>Auto-save</h4>
                <p>Automatically save your work</p>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" checked />
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>
      {/if}
    </div>
  </div>
</div>

<style>
  .admin-panel {
    max-width: 1600px;
    margin: 0 auto;
  }

  .panel-header {
    margin-bottom: 2.5rem;
    padding: 2rem;
    background: linear-gradient(135deg, rgba(255, 102, 0, 0.05) 0%, rgba(0, 102, 161, 0.05) 50%, rgba(0, 200, 83, 0.05) 100%);
    border-radius: var(--nxp-radius-lg);
    border-left: 4px solid var(--nxp-primary);
  }

  .header-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: var(--nxp-gradient-primary);
    color: white;
    border-radius: var(--nxp-radius-full);
    font-size: 0.875rem;
    font-weight: 700;
    margin-bottom: 1rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .panel-title {
    margin: 0 0 0.75rem;
    font-size: 2.75rem;
    font-weight: 800;
    color: var(--nxp-heading, #1A252F);
  }

  .panel-description {
    margin: 0;
    font-size: 1.125rem;
    color: var(--nxp-text-secondary, #5A6C7D);
  }

  .panel-layout {
    display: grid;
    grid-template-columns: 280px 1fr;
    gap: 2rem;
  }

  .panel-nav {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    background: white;
    border-radius: var(--nxp-radius-lg);
    border: 1px solid var(--nxp-border, #E0E4E8);
    padding: 1rem;
    height: fit-content;
    box-shadow: var(--nxp-shadow-sm);
  }

  .nav-button {
    display: flex;
    align-items: center;
    gap: 0.875rem;
    padding: 0.875rem 1rem;
    background: none;
    border: none;
    border-radius: var(--nxp-radius-md);
    font-size: 0.9375rem;
    font-weight: 600;
    color: var(--nxp-text, #2C3E50);
    cursor: pointer;
    transition: all 0.3s ease;
    font-family: 'Nunito Sans', sans-serif;
    text-align: left;
  }

  .nav-button:hover {
    background: linear-gradient(90deg, rgba(255, 102, 0, 0.08) 0%, transparent 100%);
    color: var(--nxp-primary);
  }

  .nav-button.active {
    background: var(--nxp-gradient-primary);
    color: white;
  }

  .nav-button svg {
    flex-shrink: 0;
  }

  .panel-content {
    background: white;
    border-radius: var(--nxp-radius-lg);
    border: 1px solid var(--nxp-border, #E0E4E8);
    padding: 2.5rem;
    box-shadow: var(--nxp-shadow-md);
    min-height: 600px;
  }

  .content-section h2 {
    margin: 0 0 0.75rem;
    font-size: 2rem;
    font-weight: 800;
    color: var(--nxp-heading);
  }

  .section-description {
    margin: 0 0 2rem;
    font-size: 1rem;
    color: var(--nxp-text-secondary);
  }

  .profile-form,
  .password-form {
    max-width: 600px;
  }

  .form-group {
    margin-bottom: 1.5rem;
  }

  .form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 700;
    font-size: 0.9375rem;
    color: var(--nxp-text);
  }

  .form-group input {
    width: 100%;
    padding: 1rem 1.25rem;
    border: 2px solid var(--nxp-border);
    border-radius: var(--nxp-radius-md);
    font-size: 1rem;
    font-family: 'Nunito Sans', sans-serif;
    transition: all 0.3s ease;
  }

  .form-group input:disabled {
    background-color: var(--nxp-section-bg);
    cursor: not-allowed;
    opacity: 0.7;
  }

  .form-group input:not(:disabled):focus {
    outline: none;
    border-color: var(--nxp-primary);
    box-shadow: 0 0 0 4px var(--nxp-primary-bg);
  }

  .info-notice {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    padding: 1.25rem;
    background: var(--nxp-info-bg);
    border-radius: var(--nxp-radius-md);
    border-left: 4px solid var(--nxp-info);
  }

  .info-notice svg {
    flex-shrink: 0;
    color: var(--nxp-info);
  }

  .info-notice p {
    margin: 0;
    color: var(--nxp-info-text);
    font-size: 0.9375rem;
    line-height: 1.6;
  }

  .security-section {
    max-width: 600px;
  }

  .security-section h3 {
    margin: 0 0 1.5rem;
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--nxp-heading);
  }

  .message {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 1rem 1.25rem;
    border-radius: var(--nxp-radius-md);
    font-size: 0.9375rem;
    margin-bottom: 1.5rem;
  }

  .error-message {
    background-color: var(--nxp-error-bg);
    color: var(--nxp-error-text);
    border-left: 4px solid var(--nxp-error);
  }

  .success-message {
    background-color: var(--nxp-success-bg);
    color: var(--nxp-success-text);
    border-left: 4px solid var(--nxp-success);
  }

  .submit-btn {
    padding: 1rem 2.5rem;
    background: var(--nxp-gradient-primary);
    color: white;
    border: none;
    border-radius: var(--nxp-radius-full);
    font-weight: 700;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    font-family: 'Nunito Sans', sans-serif;
    box-shadow: 0 4px 12px rgba(255, 102, 0, 0.3);
  }

  .submit-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .submit-btn:not(:disabled):hover {
    box-shadow: 0 6px 20px rgba(255, 102, 0, 0.4);
    transform: translateY(-2px);
  }

  .preferences-list {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .preference-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.5rem;
    background: var(--nxp-section-bg);
    border-radius: var(--nxp-radius-lg);
    border: 1px solid var(--nxp-border);
  }

  .preference-info h4 {
    margin: 0 0 0.375rem;
    font-size: 1.125rem;
    font-weight: 700;
    color: var(--nxp-heading);
  }

  .preference-info p {
    margin: 0;
    font-size: 0.875rem;
    color: var(--nxp-text-secondary);
  }

  .toggle-switch {
    position: relative;
    display: inline-block;
    width: 56px;
    height: 28px;
  }

  .toggle-switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  .toggle-slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    transition: 0.4s;
    border-radius: 28px;
  }

  .toggle-slider:before {
    position: absolute;
    content: "";
    height: 20px;
    width: 20px;
    left: 4px;
    bottom: 4px;
    background-color: white;
    transition: 0.4s;
    border-radius: 50%;
  }

  input:checked + .toggle-slider {
    background: var(--nxp-gradient-primary);
  }

  input:checked + .toggle-slider:before {
    transform: translateX(28px);
  }

  @media (max-width: 1024px) {
    .panel-layout {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }

    .panel-nav {
      order: 2;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 0.75rem;
    }

    .panel-content {
      order: 1;
      padding: 2rem 1.5rem;
    }

    .panel-title {
      font-size: 2rem;
    }

    .panel-header {
      padding: 1.5rem;
      margin-bottom: 2rem;
    }
  }

  @media (max-width: 768px) {
    .admin-panel {
      padding: 0;
    }

    .panel-header {
      padding: 1.25rem;
      border-radius: 0;
    }

    .panel-content {
      padding: 1.5rem 1.25rem;
      border-radius: 0;
    }

    .panel-nav {
      border-radius: 0;
      grid-template-columns: repeat(2, 1fr);
    }

    .content-section h2 {
      font-size: 1.5rem;
    }
  }

  @media (max-width: 640px) {
    .panel-title {
      font-size: 1.75rem;
    }

    .panel-description {
      font-size: 0.9375rem;
    }

    .panel-content {
      padding: 1.25rem 1rem;
      min-height: auto;
    }

    .panel-nav {
      padding: 0.75rem;
      grid-template-columns: 1fr;
    }

    .nav-button {
      padding: 1rem;
      font-size: 1rem;
    }

    .content-section h2 {
      font-size: 1.375rem;
    }

    .section-description {
      font-size: 0.9375rem;
    }

    .preferences-list {
      gap: 1.25rem;
    }

    .preference-item {
      padding: 1.25rem;
      flex-direction: column;
      align-items: flex-start;
      gap: 1rem;
    }

    .toggle-switch {
      align-self: flex-end;
    }

    .form-group input {
      padding: 0.875rem 1rem;
    }

    .submit-btn {
      width: 100%;
      justify-content: center;
    }
  }
</style>