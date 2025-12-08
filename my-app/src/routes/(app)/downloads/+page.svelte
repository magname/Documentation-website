<script>
  // Mock download documents data
  const documents = [
    {
      id: 1,
      name: 'AN473533-AN13103 MIFARE 2GO API Specification for SP Integration(3.3)',
      type: 'PDF',
      size: '4.56 MB',
      date: '2024-12-01'
    },
    {
      id: 2,
      name: 'AN14688',
      type: 'PDF',
      size: '3.21 MB',
      date: '2024-11-28'
    },
    {
      id: 3,
      name: 'UM12360-Transit-ToS_2025-11-04_15-51',
      type: 'PDF',
      size: '1.89 MB',
      date: '2025-11-04'
    },
    {
      id: 4,
      name: 'AN12642 MIFARE 2GO Developer Guide v2.1',
      type: 'PDF',
      size: '2.77 MB',
      date: '2024-11-15'
    },
    {
      id: 5,
      name: 'AN12691-MIFARE 2GO - Managed v2.2',
      type: 'PDF',
      size: '24.88 MB',
      date: '2024-10-28'
    },
    {
      id: 6,
      name: 'AN12655 MIFARE 2GO Quick Start Guide v1.4',
      type: 'PDF',
      size: '5.41 MB',
      date: '2024-09-20'
    },
    {
      id: 7,
      name: 'MIFARE 2GO - Managed Service Description - 2023December18',
      type: 'PDF',
      size: '267.88 KB',
      date: '2023-12-18'
    },
    {
      id: 8,
      name: 'mifare2go_publickey',
      type: 'ASC',
      size: '3.03 KB',
      date: '2024-08-10'
    },
    {
      id: 9,
      name: 'managed-api-gateway-lothlorien-80.18.0',
      type: 'YAML',
      size: '271.28 KB',
      date: '2024-07-05'
    },
    {
      id: 10,
      name: 'managed-mifare-api-gateway-1.18.0',
      type: 'YAML',
      size: '222.5 KB',
      date: '2024-06-22'
    },
    {
      id: 11,
      name: 'RTP-RootCA-Prod',
      type: 'CER',
      size: '898 Byte(s)',
      date: '2024-05-15'
    },
    {
      id: 12,
      name: 'MIFARE_Claiming_Public_Key',
      type: 'PEM',
      size: '178 Byte(s)',
      date: '2024-04-30'
    }
  ];

  let sortField = 'date';
  let sortDirection = 'desc';

  function handleSort(field) {
    if (sortField === field) {
      sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      sortField = field;
      sortDirection = 'asc';
    }
  }

  function handleDownload(doc) {
    alert(`Downloading: ${doc.name}`);
  }

  $: sortedDocuments = [...documents].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];
    
    if (sortField === 'size') {
      aVal = parseSizeToBytes(a.size);
      bVal = parseSizeToBytes(b.size);
    }
    
    if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  function parseSizeToBytes(size) {
    const match = size.match(/([\d.]+)\s*(KB|MB|GB|Byte)/i);
    if (!match) return 0;
    
    const value = parseFloat(match[1]);
    const unit = match[2].toUpperCase();
    
    const multipliers = {
      'BYTE': 1,
      'KB': 1024,
      'MB': 1024 * 1024,
      'GB': 1024 * 1024 * 1024
    };
    
    return value * (multipliers[unit] || 1);
  }
</script>

<svelte:head>
  <title>Download Links - MIFARE 2GO</title>
</svelte:head>

<div class="downloads-page">
  <div class="page-header">
    <div class="header-content">
      <div class="header-badge">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <span>Resources</span>
      </div>
      <h1 class="page-title">Documentation Downloads</h1>
      <p class="page-description">Download technical documentation, guides, and resources for MIFARE 2GO</p>
    </div>
  </div>

  <div class="tabs">
    <button class="tab active">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke-width="2"/>
        <path d="M14 2v6h6" stroke-width="2"/>
      </svg>
      MIFARE 2GO - Managed
    </button>
    <button class="tab">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke-width="2" stroke-linecap="round"/>
      </svg>
      Firmware Signing
    </button>
  </div>

  <div class="downloads-container">
    <div class="table-wrapper">
      <table class="downloads-table">
        <thead>
          <tr>
            <th>
              <button class="sort-btn" on:click={() => handleSort('name')}>
                <span>File Name</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" class:rotated={sortField === 'name' && sortDirection === 'desc'}>
                  <path d="M12 5v14M5 12l7 7 7-7" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </button>
            </th>
            <th>
              <button class="sort-btn" on:click={() => handleSort('size')}>
                <span>Size</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" class:rotated={sortField === 'size' && sortDirection === 'desc'}>
                  <path d="M12 5v14M5 12l7 7 7-7" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </button>
            </th>
            <th class="actions-column">Actions</th>
          </tr>
        </thead>
        <tbody>
          {#each sortedDocuments as doc (doc.id)}
            <tr>
              <td class="file-name">
                <div class="file-info">
                  <div class="file-icon-wrapper">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="file-icon">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke-width="2"/>
                      <path d="M14 2v6h6" stroke-width="2"/>
                    </svg>
                  </div>
                  <div>
                    <div class="file-title">{doc.name}</div>
                    <div class="file-meta">
                      <span class="file-type">{doc.type}</span>
                      <span class="file-date">{doc.date}</span>
                    </div>
                  </div>
                </div>
              </td>
              <td class="file-size">{doc.size}</td>
              <td class="actions">
                <button class="download-btn" on:click={() => handleDownload(doc)} title="Download {doc.name}">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                  <span>Download</span>
                </button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>

<style>
  .downloads-page {
    max-width: 1400px;
    margin: 0 auto;
  }

  .page-header {
    margin-bottom: 2.5rem;
    padding: 2rem;
    background: linear-gradient(135deg, rgba(255, 102, 0, 0.05) 0%, rgba(0, 200, 83, 0.05) 100%);
    border-radius: var(--nxp-radius-lg);
    border-left: 4px solid var(--nxp-primary);
  }

  .header-content {
    max-width: 800px;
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

  .page-title {
    margin: 0 0 0.75rem;
    font-size: 2.75rem;
    font-weight: 800;
    color: var(--nxp-heading, #1A252F);
    line-height: 1.2;
  }

  .page-description {
    margin: 0;
    font-size: 1.125rem;
    color: var(--nxp-text-secondary, #5A6C7D);
    line-height: 1.6;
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

  .downloads-container {
    background: white;
    border-radius: var(--nxp-radius-lg);
    border: 1px solid var(--nxp-border, #E0E4E8);
    overflow: hidden;
    box-shadow: var(--nxp-shadow-md);
  }

  .table-wrapper {
    overflow-x: auto;
  }

  .downloads-table {
    width: 100%;
    border-collapse: collapse;
  }

  .downloads-table thead {
    background: linear-gradient(135deg, #F8F9FA 0%, #F0F2F5 100%);
  }

  .downloads-table th {
    padding: 1.25rem 1.5rem;
    text-align: left;
    font-weight: 700;
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--nxp-text, #2C3E50);
    border-bottom: 2px solid var(--nxp-border, #E0E4E8);
  }

  .sort-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: none;
    border: none;
    padding: 0;
    font: inherit;
    color: inherit;
    cursor: pointer;
    transition: color 0.2s ease;
  }

  .sort-btn:hover {
    color: var(--nxp-primary, #FF6600);
  }

  .sort-btn svg {
    transition: transform 0.3s ease;
  }

  .sort-btn svg.rotated {
    transform: rotate(180deg);
  }

  .actions-column {
    width: 150px;
    text-align: center;
  }

  .downloads-table tbody tr {
    border-bottom: 1px solid var(--nxp-border-light, #F0F2F5);
    transition: all 0.2s ease;
  }

  .downloads-table tbody tr:hover {
    background: linear-gradient(90deg, rgba(255, 102, 0, 0.03) 0%, rgba(0, 200, 83, 0.03) 100%);
  }

  .downloads-table tbody tr:last-child {
    border-bottom: none;
  }

  .downloads-table td {
    padding: 1.5rem 1.5rem;
  }

  .file-name {
    max-width: 600px;
  }

  .file-info {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .file-icon-wrapper {
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--nxp-gradient-primary);
    border-radius: var(--nxp-radius-md);
    color: white;
  }

  .file-icon {
    width: 24px;
    height: 24px;
  }

  .file-title {
    font-weight: 600;
    color: var(--nxp-text, #2C3E50);
    margin-bottom: 0.375rem;
    font-size: 1rem;
  }

  .file-meta {
    display: flex;
    align-items: center;
    gap: 1rem;
    font-size: 0.875rem;
  }

  .file-type {
    display: inline-flex;
    align-items: center;
    padding: 0.25rem 0.625rem;
    background: var(--nxp-blue-bg);
    color: var(--nxp-blue);
    border-radius: var(--nxp-radius-sm);
    font-weight: 600;
    font-size: 0.75rem;
    text-transform: uppercase;
  }

  .file-date {
    color: var(--nxp-text-secondary, #5A6C7D);
  }

  .file-size {
    font-size: 0.9375rem;
    color: var(--nxp-text-secondary, #5A6C7D);
    font-weight: 600;
    white-space: nowrap;
  }

  .actions {
    text-align: center;
  }

  .download-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.625rem 1.25rem;
    background: var(--nxp-gradient-primary);
    border: none;
    border-radius: var(--nxp-radius-full);
    color: white;
    font-weight: 700;
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 2px 8px rgba(255, 102, 0, 0.3);
  }

  .download-btn:hover {
    box-shadow: 0 4px 12px rgba(255, 102, 0, 0.4);
    transform: translateY(-2px);
  }

  .download-btn:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    .page-title {
      font-size: 2rem;
    }

    .page-header {
      padding: 1.5rem;
    }

    .tabs {
      overflow-x: auto;
    }

    .downloads-table th,
    .downloads-table td {
      padding: 1rem;
    }

    .file-info {
      gap: 0.75rem;
    }

    .file-icon-wrapper {
      width: 40px;
      height: 40px;
    }

    .download-btn span {
      display: none;
    }

    .download-btn {
      padding: 0.625rem;
      width: 40px;
      height: 40px;
      justify-content: center;
    }
  }
</style>