<script>
  import { writable } from 'svelte/store';

  let activeTab = 'users';

  const users = writable([
    {
      id: 1,
      email: 'demo.mifare2go@nxp.com',
      name: 'Demo User',
      role: 'Administrator',
      status: 'enabled',
      createdDate: 'May 24th, 2024'
    },
    {
      id: 2,
      email: 'john.doe@nxp.com',
      name: 'John Doe',
      role: 'Editor',
      status: 'enabled',
      createdDate: 'Jun 15th, 2024'
    },
    {
      id: 3,
      email: 'jane.smith@nxp.com',
      name: 'Jane Smith',
      role: 'Viewer',
      status: 'enabled',
      createdDate: 'Jul 8th, 2024'
    }
  ]);

  let showModal = false;
  let newUser = {
    email: '',
    name: '',
    role: 'Viewer'
  };

  const roles = ['Administrator', 'Editor', 'Viewer'];

  function openModal() {
    showModal = true;
    newUser = {
      email: '',
      name: '',
      role: 'Viewer'
    };
  }

  function closeModal() {
    showModal = false;
  }

  function handleSubmit() {
    if (!newUser.email || !newUser.name) {
      alert('Please fill in all required fields');
      return;
    }

    const newId = Math.max(...$users.map(u => u.id)) + 1;
    const today = new Date().toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });

    users.update(list => [...list, {
      id: newId,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
      status: 'enabled',
      createdDate: today
    }]);

    closeModal();
  }

  function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
      users.update(list => list.filter(u => u.id !== userId));
    }
  }
</script>

<svelte:head>
  <title>Admin Settings - MIFARE 2GO</title>
</svelte:head>

<div class="admin-page">
  <div class="page-header">
    <div class="header-content">
      <div class="header-badge">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="3" stroke-width="2"/>
          <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24" stroke-width="2"/>
        </svg>
        <span>Administration</span>
      </div>
      <h1 class="page-title">Admin Settings</h1>
    </div>
    <button class="register-btn" on:click={openModal}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round"/>
      </svg>
      Register New User
    </button>
  </div>

  <!-- <div class="tabs">
    <button 
      class="tab" 
      class:active={activeTab === 'users'}
      on:click={() => activeTab = 'users'}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke-width="2"/>
      </svg>
      Users
    </button>
    <button 
      class="tab" 
      class:active={activeTab === 'services'}
      on:click={() => activeTab = 'services'}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke-width="2" stroke-linecap="round"/>
      </svg>
      Services
    </button>
    <button 
      class="tab" 
      class:active={activeTab === 'notifications'}
      on:click={() => activeTab = 'notifications'}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" stroke-width="2" stroke-linecap="round"/>
      </svg>
      Notifications
    </button>
    <button 
      class="tab" 
      class:active={activeTab === 'api'}
      on:click={() => activeTab = 'api'}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke-width="2" stroke-linecap="round"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke-width="2" stroke-linecap="round"/>
      </svg>
      API Keys
    </button>
  </div> -->

  {#if activeTab === 'users'}
    <div class="content-section">
      <div class="users-table-wrapper">
        <table class="users-table">
          <thead>
            <tr>
              <th>Email Address</th>
              <th>Role</th>
              <th>Create Date</th>
              <th>Status</th>
              <th class="actions-column">Actions</th>
            </tr>
          </thead>
          <tbody>
            {#each $users as user (user.id)}
              <tr class:highlighted={user.id === 1}>
                <td class="email-cell">
                  <div class="user-info">
                    <div class="user-avatar">
                      {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </div>
                    <div>
                      <div class="user-email">{user.email}</div>
                      <div class="user-name">{user.name}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="role-badge role-{user.role.toLowerCase()}">{user.role}</span>
                </td>
                <td class="date-cell">{user.createdDate}</td>
                <td>
                  <span class="status-badge status-{user.status}">
                    <span class="status-dot"></span>
                    {user.status}
                  </span>
                </td>
                <td class="actions-cell">
                  <button class="icon-btn edit-btn" title="Edit user">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke-width="2"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke-width="2"/>
                    </svg>
                  </button>
                  <button class="icon-btn delete-btn" on:click={() => deleteUser(user.id)} title="Delete user">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke-width="2"/>
                    </svg>
                  </button>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  {:else}
    <div class="content-section">
      <div class="placeholder-content">
        <div class="placeholder-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10" stroke-width="2"/>
            <path d="M12 16v-4M12 8h.01" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <h3>Coming Soon</h3>
        <p>Content for {activeTab} tab is under development</p>
      </div>
    </div>
  {/if}
</div>

<!-- Add User Modal -->
{#if showModal}
  <div class="modal-overlay" on:click={closeModal}>
    <div class="modal" on:click|stopPropagation>
      <div class="modal-header">
        <div>
          <h2>Add New User</h2>
          <p>Create a new user account for MIFARE 2GO platform</p>
        </div>
        <button class="close-btn" on:click={closeModal}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M18 6L6 18M6 6l12 12" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
      
      <form class="modal-body" on:submit|preventDefault={handleSubmit}>
        <div class="form-group">
          <label for="email">Email Address *</label>
          <input
            id="email"
            type="email"
            bind:value={newUser.email}
            placeholder="user@nxp.com"
            required
          />
        </div>

        <div class="form-group">
          <label for="name">Full Name *</label>
          <input
            id="name"
            type="text"
            bind:value={newUser.name}
            placeholder="John Doe"
            required
          />
        </div>

        <div class="form-group">
          <label for="role">Role</label>
          <select id="role" bind:value={newUser.role}>
            {#each roles as role}
              <option value={role}>{role}</option>
            {/each}
          </select>
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" on:click={closeModal}>
            Cancel
          </button>
          <button type="submit" class="btn btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round"/>
            </svg>
            Add User
          </button>
        </div>
      </form>
    </div>
  </div>
{/if}

<style>
  .admin-page {
    max-width: 1400px;
    margin: 0 auto;
  }

  .page-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 2.5rem;
    gap: 2rem;
    flex-wrap: wrap;
    padding: 2rem;
    background: linear-gradient(135deg, rgba(255, 102, 0, 0.05) 0%, rgba(0, 102, 161, 0.05) 100%);
    border-radius: var(--nxp-radius-lg);
    border-left: 4px solid var(--nxp-primary);
  }

  .header-content {
    flex: 1;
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
    margin: 0;
    font-size: 2.75rem;
    font-weight: 800;
    color: var(--nxp-heading, #1A252F);
  }

  .register-btn {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    padding: 0.875rem 2rem;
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

  .register-btn:hover {
    box-shadow: 0 6px 20px rgba(255, 102, 0, 0.4);
    transform: translateY(-2px);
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
    font-size: 1rem;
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
    color: var(--nxp-primary, #FF6600);
    border-bottom-color: var(--nxp-primary, #FF6600);
    background: linear-gradient(to bottom, rgba(255, 102, 0, 0.05), transparent);
  }

  .content-section {
    background: white;
    border-radius: var(--nxp-radius-lg);
    border: 1px solid var(--nxp-border, #E0E4E8);
    overflow: hidden;
    box-shadow: var(--nxp-shadow-md);
  }

  .users-table-wrapper {
    overflow-x: auto;
  }

  .users-table {
    width: 100%;
    border-collapse: collapse;
  }

  .users-table thead {
    background: linear-gradient(135deg, #F8F9FA 0%, #F0F2F5 100%);
  }

  .users-table th {
    padding: 1.25rem 1.5rem;
    text-align: left;
    font-weight: 700;
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--nxp-text, #2C3E50);
    border-bottom: 2px solid var(--nxp-border, #E0E4E8);
  }

  .actions-column {
    width: 140px;
    text-align: center;
  }

  .users-table tbody tr {
    border-bottom: 1px solid var(--nxp-border-light, #F0F2F5);
    transition: all 0.2s ease;
  }

  .users-table tbody tr:hover {
    background: linear-gradient(90deg, rgba(255, 102, 0, 0.03) 0%, rgba(0, 102, 161, 0.03) 100%);
  }

  .users-table tbody tr.highlighted {
    background: linear-gradient(90deg, rgba(255, 102, 0, 0.08) 0%, rgba(0, 200, 83, 0.08) 100%);
    border-left: 4px solid var(--nxp-primary, #FF6600);
  }

  .users-table tbody tr:last-child {
    border-bottom: none;
  }

  .users-table td {
    padding: 1.5rem 1.5rem;
  }

  .email-cell {
    min-width: 280px;
  }

  .user-info {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .user-avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: var(--nxp-gradient-blue);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 0.875rem;
    flex-shrink: 0;
  }

  .user-email {
    font-weight: 600;
    color: var(--nxp-text, #2C3E50);
    margin-bottom: 0.25rem;
  }

  .user-name {
    font-size: 0.875rem;
    color: var(--nxp-text-secondary, #5A6C7D);
  }

  .role-badge {
    display: inline-flex;
    align-items: center;
    padding: 0.5rem 1rem;
    border-radius: var(--nxp-radius-full);
    font-size: 0.875rem;
    font-weight: 700;
  }

  .role-administrator {
    background: var(--nxp-gradient-primary);
    color: white;
  }

  .role-editor {
    background: var(--nxp-blue-bg);
    color: var(--nxp-blue);
  }

  .role-viewer {
    background: var(--nxp-green-bg);
    color: var(--nxp-green-dark);
  }

  .date-cell {
    color: var(--nxp-text-secondary, #5A6C7D);
    font-size: 0.9375rem;
  }

  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    border-radius: var(--nxp-radius-full);
    font-size: 0.875rem;
    font-weight: 700;
    text-transform: capitalize;
  }

  .status-enabled {
    background: var(--nxp-success-bg, #E8F5E9);
    color: var(--nxp-success-text, #2E7D32);
  }

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: currentColor;
  }

  .actions-cell {
    text-align: center;
  }

  .icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    padding: 0;
    background: white;
    border: 1px solid var(--nxp-border, #E0E4E8);
    border-radius: var(--nxp-radius-sm);
    color: var(--nxp-text-secondary, #5A6C7D);
    cursor: pointer;
    transition: all 0.3s ease;
    margin: 0 0.25rem;
  }

  .icon-btn:hover {
    background-color: var(--nxp-hover-bg, rgba(0, 0, 0, 0.05));
    border-color: var(--nxp-text, #2C3E50);
    transform: translateY(-2px);
    box-shadow: var(--nxp-shadow-sm);
  }

  .delete-btn:hover {
    background-color: var(--nxp-error-bg, #FFEBEE);
    border-color: var(--nxp-error, #EF5350);
    color: var(--nxp-error, #EF5350);
  }

  .placeholder-content {
    padding: 6rem 2rem;
    text-align: center;
    color: var(--nxp-text-secondary, #5A6C7D);
  }

  .placeholder-icon {
    margin: 0 auto 1.5rem;
    width: 80px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--nxp-gradient-primary);
    border-radius: 50%;
    color: white;
  }

  .placeholder-content h3 {
    margin: 0 0 0.5rem;
    font-size: 1.5rem;
    color: var(--nxp-heading);
  }

  .placeholder-content p {
    margin: 0;
    font-size: 1.0625rem;
  }

  /* Modal Styles */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 1rem;
    backdrop-filter: blur(4px);
  }

  .modal {
    background: white;
    border-radius: var(--nxp-radius-lg);
    width: 100%;
    max-width: 540px;
    box-shadow: var(--nxp-shadow-xl);
    animation: modalSlideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  @keyframes modalSlideIn {
    from {
      opacity: 0;
      transform: translateY(-20px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .modal-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 2rem;
    border-bottom: 1px solid var(--nxp-border, #E0E4E8);
    background: linear-gradient(135deg, rgba(255, 102, 0, 0.05) 0%, rgba(0, 102, 161, 0.05) 100%);
  }

  .modal-header h2 {
    margin: 0 0 0.25rem;
    font-size: 1.75rem;
    font-weight: 800;
    color: var(--nxp-heading, #1A252F);
  }

  .modal-header p {
    margin: 0;
    font-size: 0.9375rem;
    color: var(--nxp-text-secondary);
  }

  .close-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    padding: 0;
    background: white;
    border: 1px solid var(--nxp-border);
    border-radius: var(--nxp-radius-sm);
    color: var(--nxp-text-secondary, #5A6C7D);
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .close-btn:hover {
    background-color: var(--nxp-error-bg);
    border-color: var(--nxp-error);
    color: var(--nxp-error);
  }

  .modal-body {
    padding: 2rem;
  }

  .form-group {
    margin-bottom: 1.5rem;
  }

  .form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 700;
    font-size: 0.9375rem;
    color: var(--nxp-text, #2C3E50);
  }

  .form-group input,
  .form-group select {
    width: 100%;
    padding: 1rem 1.25rem;
    border: 2px solid var(--nxp-border, #E0E4E8);
    border-radius: var(--nxp-radius-md);
    font-size: 1rem;
    font-family: 'Nunito Sans', sans-serif;
    transition: all 0.3s ease;
  }

  .form-group input:focus,
  .form-group select:focus {
    outline: none;
    border-color: var(--nxp-primary, #FF6600);
    box-shadow: 0 0 0 4px var(--nxp-primary-bg);
  }

  .modal-actions {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
    margin-top: 2rem;
    padding-top: 2rem;
    border-top: 1px solid var(--nxp-border);
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 0.625rem;
    padding: 0.875rem 2rem;
    border: none;
    border-radius: var(--nxp-radius-full);
    font-weight: 700;
    font-size: 0.9375rem;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    font-family: 'Nunito Sans', sans-serif;
  }

  .btn-primary {
    background: var(--nxp-gradient-primary);
    color: white;
    box-shadow: 0 4px 12px rgba(255, 102, 0, 0.3);
  }

  .btn-primary:hover {
    box-shadow: 0 6px 20px rgba(255, 102, 0, 0.4);
    transform: translateY(-2px);
  }

  .btn-secondary {
    background-color: white;
    color: var(--nxp-text, #2C3E50);
    border: 2px solid var(--nxp-border, #E0E4E8);
  }

  .btn-secondary:hover {
    background-color: var(--nxp-hover-bg, rgba(0, 0, 0, 0.03));
    border-color: var(--nxp-text, #2C3E50);
  }

  @media (max-width: 768px) {
    .page-header {
      flex-direction: column;
      align-items: flex-start;
      padding: 1.5rem;
    }

    .page-title {
      font-size: 2rem;
    }

    .register-btn {
      width: 100%;
      justify-content: center;
    }

    .users-table th,
    .users-table td {
      padding: 1rem;
    }

    .modal {
      margin: 1rem;
    }

    .modal-header,
    .modal-body {
      padding: 1.5rem;
    }

    .modal-actions {
      flex-direction: column;
    }

    .btn {
      width: 100%;
      justify-content: center;
    }
  }
</style>